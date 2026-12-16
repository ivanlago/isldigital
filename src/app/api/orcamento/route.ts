import { getContactEmail } from "../../../content/contact";
import { services } from "../../../content/site";

const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i;

// Limite simples por IP para conter spam. Em ambientes serverless a memória
// é por instância, então isto é uma proteção básica, não uma garantia global.
const attempts = new Map<string, number[]>();
const maxAttempts = 5;
const windowMs = 10 * 60 * 1000;

function isRateLimited(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconhecido";
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= maxAttempts) {
    attempts.set(ip, recent);
    return true;
  }
  recent.push(now);
  attempts.set(ip, recent);
  return false;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function field(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Dados inválidos." }, { status: 400 });
  }

  // Campo isca (honeypot): humanos não o veem; robôs costumam preenchê-lo.
  if (field(body.website, 200)) {
    return Response.json({ ok: true });
  }

  const name = field(body.name, 120);
  const email = field(body.email, 254);
  const solutionSlug = field(body.solution, 80);
  const description = field(body.description, 1200);
  const solution =
    solutionSlug === "outro"
      ? "Outra solução"
      : services.find((service) => service.slug === solutionSlug)?.name;

  if (!name || !emailPattern.test(email) || !solution || description.length < 10) {
    return Response.json(
      { error: "Confira nome, e-mail, solução e a descrição do projeto." },
      { status: 400 },
    );
  }

  if (isRateLimited(request)) {
    return Response.json(
      { error: "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("RESEND_API_KEY não configurada; orçamento não enviado.");
    return Response.json(
      { error: "O envio por e-mail não está configurado no momento." },
      { status: 503 },
    );
  }

  const from = process.env.RESEND_FROM_EMAIL?.trim() || "ISL Digital <contato@isl.digital>";
  const to = getContactEmail();
  const text = [
    "Novo pedido de orçamento pelo site isl.digital.",
    "",
    `Nome: ${name}`,
    `E-mail: ${email}`,
    `Solução: ${solution}`,
    "",
    "Projeto:",
    description,
  ].join("\n");
  const html = [
    "<p>Novo pedido de orçamento pelo site <strong>isl.digital</strong>.</p>",
    `<p><strong>Nome:</strong> ${escapeHtml(name)}<br>`,
    `<strong>E-mail:</strong> ${escapeHtml(email)}<br>`,
    `<strong>Solução:</strong> ${escapeHtml(solution)}</p>`,
    "<p><strong>Projeto:</strong></p>",
    `<p>${escapeHtml(description).replaceAll("\n", "<br>")}</p>`,
  ].join("\n");

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Orçamento ISL Digital — ${solution}`,
        text,
        html,
      }),
    });
  } catch (error) {
    console.error("Falha de rede ao chamar o Resend.", error);
    return Response.json(
      { error: "Não foi possível enviar agora. Tente novamente em instantes." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error(`Resend recusou o envio (HTTP ${response.status}): ${detail}`);
    return Response.json(
      { error: "Não foi possível enviar agora. Tente novamente em instantes." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
