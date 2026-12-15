"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Download } from "lucide-react";

type Option = { slug: string; name: string };

export function Quote({ number, email, options, selected }: { number?: string; email?: string; options: Option[]; selected?: string }) {
  const [draft, setDraft] = useState("");
  const searchParams = useSearchParams();
  const selectedSolution = selected ?? searchParams.get("solucao") ?? undefined;
  const emailTo = email ?? "contato@isl.digital";

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const solution = options.find((option) => option.slug === data.get("solution"))?.name ?? "Outra solução";
    const text = `Olá, ISL Digital! Gostaria de solicitar um orçamento.\n\nNome: ${data.get("name")}\nE-mail: ${data.get("email")}\nSolução: ${solution}\n\nProjeto:\n${data.get("description")}`;
    setDraft(text);
    window.location.href = `mailto:${emailTo}?subject=Or%C3%A7amento%20ISL%20Digital&body=${encodeURIComponent(text)}`;
  }

  return (
    <form className="quote" onSubmit={prepare} onChange={() => setDraft("")}>
      <label>Solução<select name="solution" required defaultValue={options.some((option) => option.slug === selectedSolution) ? selectedSolution : ""}>
        <option value="" disabled>Selecione uma solução</option>
        {options.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
        <option value="outro">Outra solução</option>
      </select></label>
      <div className="form-row"><label>Nome<input name="name" autoComplete="name" required maxLength={120} /></label><label>E-mail<input type="email" name="email" autoComplete="email" required maxLength={254} /></label></div>
      <label>Sobre o projeto<textarea name="description" required minLength={10} maxLength={1200} rows={4} placeholder="Conte o que você quer desenvolver e quais são seus objetivos." /></label>
      <button type="submit" className="button primary">Enviar orçamento por e-mail <ArrowUpRight size={17} /></button>
      <div aria-live="polite">{draft && <div className="quote-result">
        <p>Resumo pronto. Se o seu aplicativo de e-mail não abriu, use o botão abaixo.</p>
        <a className="button secondary" href={`mailto:${emailTo}?subject=Or%C3%A7amento%20ISL%20Digital&body=${encodeURIComponent(draft)}`}>Abrir e-mail para {emailTo}</a>
        {number && <a className="button secondary" href={`https://wa.me/${number}?text=${encodeURIComponent(draft)}`}>Abrir no WhatsApp</a>}
        <a className="button secondary" href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`} download="orcamento-isl-digital.txt"><Download size={16} /> Baixar resumo</a>
      </div>}</div>
    </form>
  );
}
