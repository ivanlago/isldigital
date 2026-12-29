"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, FileCheck2, ShieldCheck } from "lucide-react";
import { useState } from "react";

type Offer = {
  title: string;
  description?: string;
  image?: string;
  mobile?: boolean;
  imageExt?: "webp" | "png" | "jpg" | "jpeg";
  href: string;
  action: string;
  productLink?: { href: string; label: string };
};

export function OfferCarousel({ offers }: { offers: Offer[] }) {
  const [index, setIndex] = useState(0);
  const offer = offers[index];
  const externalOffer = /^https?:\/\//i.test(offer.href);

  function move(offset: number) {
    setIndex((current) => (current + offset + offers.length) % offers.length);
  }

  return (
    <section id="produtos" className="offer-carousel" aria-label="Ofertas da ISL Digital" aria-roledescription="carrossel" onKeyDown={(event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }}>
      <div className="offer-frame">
        {offer.image ? (
          <picture key={offer.image}>
            {offer.mobile && <source media="(max-width: 600px)" srcSet={`/ofertas/${offer.image}-mobile.${offer.imageExt ?? "webp"}`} width={768} height={1152} />}
            {/* Optimized offer images, with art direction via picture when a mobile variant exists. */}
            <img src={`/ofertas/${offer.image}-desktop.${offer.imageExt ?? "webp"}`} width={1200} height={800} alt="" fetchPriority={index === 0 ? "high" : "auto"} />
          </picture>
        ) : (
          <div className="offer-product-slide" aria-hidden="true">
            <ShieldCheck size={40} />
            <strong>{offer.title}</strong>
            <p>{offer.description ?? "Produto SaaS da ISL Digital"}</p>
            <div className="offer-product-preview"><FileCheck2 size={22} /> Conheça o produto</div>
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
      <div className="row">
        <Link
          className="btn p sm offer-action"
          href={offer.href}
          target={externalOffer ? "_blank" : undefined}
          rel={externalOffer ? "noopener noreferrer" : undefined}
          aria-label={externalOffer ? `${offer.action} (abre em nova aba)` : undefined}
        >
          {offer.action}
        </Link>
        {offer.productLink && (
          <a
            className="btn sm offer-action"
            href={offer.productLink.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${offer.productLink.label} (abre em nova aba)`}
          >
            {offer.productLink.label}
          </a>
        )}
      </div>
    </section>
  );
}
