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

type EmailMessage = {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
};

async function sendEmail(apiKey: string, message: EmailMessage) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: message.from,
      to: [message.to],
      reply_to: message.replyTo,
      subject: message.subject,
      text: message.text,
      html: message.html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Resend recusou o envio (HTTP ${response.status}): ${detail}`);
  }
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

  try {
    await sendEmail(apiKey, {
      from,
      to,
      replyTo: email,
      subject: `Orçamento ISL Digital — ${solution}`,
      text,
      html,
    });
  } catch (error) {
    console.error("Falha ao enviar o orçamento pelo Resend.", error);
    return Response.json(
      { error: "Não foi possível enviar agora. Tente novamente em instantes." },
      { status: 502 },
    );
  }

  // Cópia de confirmação para quem preencheu. Se ela falhar, o pedido já
  // chegou à ISL Digital, então o visitante não deve ver um erro.
  const confirmationText = [
    `Olá, ${name}.`,
    "",
    "Recebemos o seu pedido de orçamento pelo site isl.digital. Obrigado pelo contato!",
    "",
    `Solução: ${solution}`,
    "",
    "O que você nos contou:",
    description,
    "",
    "Responderemos para este e-mail. Se quiser complementar alguma informação, é só responder esta mensagem.",
    "",
    "ISL Digital",
  ].join("\n");
  const confirmationHtml = [
    `<p>Olá, ${escapeHtml(name)}.</p>`,
    "<p>Recebemos o seu pedido de orçamento pelo site <strong>isl.digital</strong>. Obrigado pelo contato!</p>",
    `<p><strong>Solução:</strong> ${escapeHtml(solution)}</p>`,
    "<p><strong>O que você nos contou:</strong></p>",
    `<p>${escapeHtml(description).replaceAll("\n", "<br>")}</p>`,
    "<p>Responderemos para este e-mail. Se quiser complementar alguma informação, é só responder esta mensagem.</p>",
    "<p>ISL Digital</p>",
  ].join("\n");

  try {
    await sendEmail(apiKey, {
      from,
      to: email,
      replyTo: to,
      subject: "Recebemos seu pedido de orçamento — ISL Digital",
      text: confirmationText,
      html: confirmationHtml,
    });
  } catch (error) {
    console.error("Pedido recebido, mas a confirmação ao visitante falhou.", error);
  }

  return Response.json({ ok: true });
}
