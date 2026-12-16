"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Download } from "lucide-react";

type Option = { slug: string; name: string };
type Status = "idle" | "sending" | "sent" | "error";

export function Quote({ number, email, options, selected }: { number?: string; email?: string; options: Option[]; selected?: string }) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const searchParams = useSearchParams();
  const selectedSolution = selected ?? searchParams.get("solucao") ?? undefined;
  const emailTo = email ?? "contato@isl.digital";

  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const solutionSlug = String(data.get("solution") ?? "");
    const solution = options.find((option) => option.slug === solutionSlug)?.name ?? "Outra solução";
    const text = `Olá, ISL Digital! Gostaria de solicitar um orçamento.\n\nNome: ${data.get("name")}\nE-mail: ${data.get("email")}\nSolução: ${solution}\n\nProjeto:\n${data.get("description")}`;
    setDraft(text);
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/orcamento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          solution: solutionSlug,
          description: data.get("description"),
          website: data.get("website"),
        }),
      });
      const result = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        throw new Error(result?.error || "Não foi possível enviar agora.");
      }
      setStatus("sent");
      form.reset();
    } catch (sendError) {
      setStatus("error");
      setError(sendError instanceof Error ? sendError.message : "Não foi possível enviar agora.");
    }
  }

  return (
    <form className="quote" onSubmit={prepare} onChange={() => { if (status !== "sending") { setDraft(""); setStatus("idle"); setError(""); } }}>
      <label>Solução<select name="solution" required defaultValue={options.some((option) => option.slug === selectedSolution) ? selectedSolution : ""}>
        <option value="" disabled>Selecione uma solução</option>
        {options.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
        <option value="outro">Outra solução</option>
      </select></label>
      <div className="form-row"><label>Nome<input name="name" autoComplete="name" required maxLength={120} /></label><label>E-mail<input type="email" name="email" autoComplete="email" required maxLength={254} /></label></div>
      <label>Sobre o projeto<textarea name="description" required minLength={10} maxLength={1200} rows={4} placeholder="Conte o que você quer desenvolver e quais são seus objetivos." /></label>
      {/* Campo isca contra robôs: invisível para pessoas, não deve ser preenchido. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <button type="submit" className="button primary" disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : "Enviar orçamento"} <ArrowUpRight size={17} />
      </button>
      <div aria-live="polite">
        {status === "sent" && <div className="quote-result">
          <p>Pedido enviado! Recebemos sua mensagem em {emailTo} e enviamos uma confirmação para o e-mail informado.</p>
          {number && draft && <a className="button secondary" href={`https://wa.me/${number}?text=${encodeURIComponent(draft)}`}>Também enviar pelo WhatsApp</a>}
        </div>}
        {status === "error" && <div className="quote-result">
          <p>{error} Se preferir, use uma das opções abaixo.</p>
          {number && draft && <a className="button secondary" href={`https://wa.me/${number}?text=${encodeURIComponent(draft)}`}>Abrir no WhatsApp</a>}
          {draft && <a className="button secondary" href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`} download="orcamento-isl-digital.txt"><Download size={16} /> Baixar resumo</a>}
        </div>}
      </div>
    </form>
  );
}
