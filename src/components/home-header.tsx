"use client";

import Link from "next/link";
import { Menu, SunMoon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navigation = [
  ["#solucoes", "Soluções"],
  ["#portfolio", "Portfólio"],
  ["#como-funciona", "Como funciona"],
  ["#precos", "Produtos"],
  ["#orcamento", "Orçamento"],
  ["#contato", "Contato"],
];

export function HomeHeader() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const home = document.getElementById("nova-home");
    try {
      const theme = localStorage.getItem("isl-theme");
      if (home && (theme === "light" || theme === "dark")) home.dataset.theme = theme;
    } catch {}
  }, []);

  function changeTheme() {
    const home = document.getElementById("nova-home");
    if (!home) return;
    const theme = getComputedStyle(home).colorScheme === "light" ? "dark" : "light";
    home.dataset.theme = theme;
    try { localStorage.setItem("isl-theme", theme); } catch {}
  }

  return <header onKeyDown={(event) => {
    if (event.key === "Escape" && open) { setOpen(false); menu.current?.focus(); }
  }}>
    <div className="wrap nav">
      <a className="logo" href="#inicio"><span className="mk" aria-hidden="true">ISL</span>ISL Digital</a>
      <nav id="home-nav" className={open ? "open" : undefined} aria-label="Principal">
        {navigation.map(([href, label]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <Link className="btn p sm cta-h" href="/orcamento">Pedir orçamento</Link>
      <button className="ib" type="button" onClick={changeTheme} aria-label="Alternar tema claro ou escuro"><SunMoon size={18} /></button>
      <button className="ib menu-toggle" type="button" ref={menu} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="home-nav" onClick={() => setOpen(!open)}><Menu size={20} /></button>
    </div>
  </header>;
}
