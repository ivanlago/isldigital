"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, FileCheck2, ShieldCheck } from "lucide-react";
import { useState } from "react";

type Offer = {
  title: string;
  image?: string;
  mobile?: boolean;
  href: string;
  action: string;
};

export function OfferCarousel({ offers }: { offers: Offer[] }) {
  const [index, setIndex] = useState(0);
  const offer = offers[index];

  function move(offset: number) {
    setIndex((current) => (current + offset + offers.length) % offers.length);
  }

  return (
    <section className="offer-carousel" aria-label="Ofertas da ISL Digital" aria-roledescription="carrossel" onKeyDown={(event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }}>
      <div className="offer-frame">
        {offer.image ? (
          <picture key={offer.image}>
            {offer.mobile && <source media="(max-width: 600px)" srcSet={`/ofertas/${offer.image}-mobile.webp`} width={768} height={1152} />}
            {/* Already optimized as responsive WebP files, with art direction via picture. */}
            <img src={`/ofertas/${offer.image}-desktop.webp`} width={1200} height={800} alt="" fetchPriority={index === 0 ? "high" : "auto"} />
          </picture>
        ) : (
          <div className="docguard-slide" aria-hidden="true">
            <ShieldCheck size={40} />
            <strong>DocGuard</strong>
            <p>Documentos e vencimentos em um só lugar</p>
            <div className="docguard-preview"><FileCheck2 size={22} /> Gestão documental</div>
          </div>
        )}
      </div>
      <div className="offer-bar">
        <div aria-live="polite" className="offer-caption"><strong>{offer.title}</strong><span>{index + 1} de {offers.length}</span></div>
        <div className="offer-controls">
          <button type="button" className="ib" onClick={() => move(-1)} aria-label="Oferta anterior"><ChevronLeft size={20} /></button>
          <button type="button" className="ib" onClick={() => move(1)} aria-label="Próxima oferta"><ChevronRight size={20} /></button>
        </div>
      </div>
      <Link className="btn p sm offer-action" href={offer.href}>{offer.action}</Link>
    </section>
  );
}
