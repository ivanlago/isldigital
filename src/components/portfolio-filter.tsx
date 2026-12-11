"use client";

import { useState, type ReactNode } from "react";

export function PortfolioFilter({ items }: { items: { name: string; type: string; card: ReactNode }[] }) {
  const [filter, setFilter] = useState("");
  const categories = [...new Set(items.map(({ type }) => type))];

  return <>
    <div className="flt" role="group" aria-label="Filtrar projetos por categoria">
      <button type="button" aria-pressed={!filter} onClick={() => setFilter("")}>Todos</button>
      {categories.map((category) => <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <div className="grid" aria-live="polite">
      {items.filter(({ type }) => !filter || type === filter).map(({ name, card }) => <div key={name} className="grid-item">{card}</div>)}
    </div>
  </>;
}
