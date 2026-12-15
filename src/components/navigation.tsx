"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Menu, ChevronDown } from "lucide-react";

export function Navigation({ children, solutions }: { children: React.ReactNode; solutions: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const mega = useRef<HTMLDetailsElement>(null);

  function close() {
    setOpen(false);
    if (mega.current) mega.current.open = false;
  }

  return (
    <div className="nav-shell" onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (mega.current?.open) {
        if (mega.current.contains(document.activeElement)) mega.current.querySelector("summary")?.focus();
        mega.current.open = false;
      } else if (open) {
        trigger.current?.focus();
        close();
      }
    }}>
      <button className="mobile-menu" type="button" ref={trigger} aria-expanded={open} aria-controls="main-nav" onClick={() => open ? close() : setOpen(true)}><Menu size={20} /> Menu</button>
      <nav id="main-nav" className="main-nav" data-open={open} aria-label="Navegação principal" onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) close();
      }}>
        <Link href="/#inicio">Início</Link>
        <details className="mega" ref={mega}>
          <summary>Soluções <ChevronDown size={14} /></summary>
          <div className="mega-panel">{solutions}</div>
        </details>
        {children}
        <Link className="button primary nav-cta" href="/#orcamento">Solicitar orçamento</Link>
      </nav>
    </div>
  );
}
