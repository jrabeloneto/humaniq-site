"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { missao, mvv, valores, visao } from "@/lib/site";
import { CabecalhoSecao, Secao } from "./ui";

const abas = [
  { id: "missao", label: "Missão" },
  { id: "visao", label: "Visão" },
  { id: "valores", label: "Valores" },
] as const;

type AbaId = (typeof abas)[number]["id"];

export default function MissaoVisaoValores() {
  const [ativa, setAtiva] = useState<AbaId>("missao");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  // Setas esquerda/direita, Home e End, como no padrão ARIA de abas.
  function teclado(e: KeyboardEvent<HTMLDivElement>) {
    const i = abas.findIndex((a) => a.id === ativa);
    let prox = -1;
    if (e.key === "ArrowRight") prox = (i + 1) % abas.length;
    else if (e.key === "ArrowLeft") prox = (i - 1 + abas.length) % abas.length;
    else if (e.key === "Home") prox = 0;
    else if (e.key === "End") prox = abas.length - 1;
    if (prox < 0) return;
    e.preventDefault();
    setAtiva(abas[prox].id);
    refs.current[prox]?.focus();
  }

  const frase =
    "mt-7 mb-0 text-[clamp(26px,2.8vw,34px)] font-bold leading-[1.2] tracking-[-0.025em]";

  return (
    <Secao>
      <CabecalhoSecao titulo="Missão, visão e valores" rotulo={mvv.rotulo} />

      <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        <div>
          <div
            role="tablist"
            aria-label="Missão, visão e valores"
            onKeyDown={teclado}
            className="flex flex-wrap"
          >
            {abas.map((a, i) => {
              const sel = a.id === ativa;
              return (
                <button
                  key={a.id}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`aba-${a.id}`}
                  aria-selected={sel}
                  aria-controls={`painel-${a.id}`}
                  tabIndex={sel ? 0 : -1}
                  onClick={() => setAtiva(a.id)}
                  className={`-ml-0.5 inline-flex min-h-12 items-center border-2 border-tinta px-[22px] text-base font-bold first:ml-0 ${
                    sel ? "bg-tinta text-papel" : "bg-transparent text-tinta hover:bg-[#e3dfd3]"
                  }`}
                >
                  {a.label}
                </button>
              );
            })}
          </div>

          {abas.map((a) => (
            <div
              key={a.id}
              role="tabpanel"
              id={`painel-${a.id}`}
              aria-labelledby={`aba-${a.id}`}
              hidden={a.id !== ativa}
              tabIndex={0}
              className="surgir"
            >
              {a.id === "missao" ? <p className={frase}>{missao}</p> : null}
              {a.id === "visao" ? <p className={frase}>{visao}</p> : null}
              {a.id === "valores" ? (
                <ul className="m-0 mt-5 list-none border-t border-tinta p-0">
                  {valores.map((v, i) => {
                    const ultimo = i === valores.length - 1;
                    return (
                      <li
                        key={v}
                        className={`py-2.5 text-[clamp(26px,2.8vw,34px)] font-extrabold tracking-[-0.025em] ${
                          ultimo ? "text-azul" : "border-b border-fio"
                        }`}
                      >
                        {v}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          ))}
        </div>

        <figure className="m-0">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src={mvv.foto.src}
              alt={mvv.foto.alt}
              fill
              sizes="(min-width: 1320px) 584px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-[13px] italic">{mvv.foto.legenda}</figcaption>
        </figure>
      </div>
    </Secao>
  );
}
