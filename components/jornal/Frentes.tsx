"use client";

import { useState, useSyncExternalStore } from "react";
import { contato, frentes } from "@/lib/site";
import { botaoAzul, CabecalhoSecao, Rotulo, Secao } from "./ui";

const EVENTO = "humaniq:frente";

function assinar(aviso: () => void) {
  window.addEventListener("hashchange", aviso);
  window.addEventListener(EVENTO, aviso);
  return () => {
    window.removeEventListener("hashchange", aviso);
    window.removeEventListener(EVENTO, aviso);
  };
}

const lerHash = () => window.location.hash;
const hashNoServidor = () => "";

/** Índice da frente pedida no hash (#frente-03), ou -1. */
function indiceDoHash(hash: string) {
  const m = hash.match(/^#frente-(\d{2})$/);
  return m ? frentes.findIndex((f) => f.n === m[1]) : -1;
}

export default function Frentes() {
  const hash = useSyncExternalStore(assinar, lerHash, hashNoServidor);
  const [escolhida, setEscolhida] = useState(0);
  const doHash = indiceDoHash(hash);
  const atual = doHash >= 0 ? doHash : escolhida;
  const sel = frentes[atual];

  function escolher(i: number) {
    setEscolhida(i);
    // replaceState não rola a página; o evento avisa o store do hash.
    window.history.replaceState(null, "", `#frente-${frentes[i].n}`);
    window.dispatchEvent(new Event(EVENTO));
  }

  return (
    <Secao id="frentes">
      <CabecalhoSecao titulo="9 frentes de atuação" rotulo="Escolha uma para ler" />

      <div className="mt-6 grid grid-cols-1 gap-px border border-tinta bg-tinta sm:grid-cols-2 lg:grid-cols-3">
        {frentes.map((f, i) => {
          const on = i === atual;
          return (
            <button
              key={f.n}
              id={`frente-${f.n}`}
              type="button"
              aria-pressed={on}
              aria-controls="frente-detalhe"
              onClick={() => escolher(i)}
              className={`flex min-h-[76px] w-full scroll-mt-6 items-baseline gap-3.5 px-[18px] py-4 text-left focus-visible:relative focus-visible:z-10 ${
                on ? "bg-azul text-papel" : "bg-papel text-tinta hover:bg-[#e3dfd3]"
              }`}
            >
              <span className={`text-[15px] font-black ${on ? "" : "text-azul"}`}>{f.n}</span>
              <span className="text-xl font-bold leading-[1.2]">{f.nome}</span>
            </button>
          );
        })}
      </div>

      <article
        key={sel.n}
        id="frente-detalhe"
        aria-live="polite"
        className="surgir mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2"
      >
        <div>
          <Rotulo className="text-azul">Frente {sel.n}</Rotulo>
          <h3 className="mb-0 mt-2 text-[clamp(28px,3vw,36px)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            {sel.nome}
          </h3>
          {sel.intro ? (
            <p className="mb-0 mt-3.5 text-[17px] leading-[1.55]">{sel.intro}</p>
          ) : null}
          {sel.diferencial ? (
            <p className="mb-0 mt-[18px] border-t border-tinta pt-3.5 text-base leading-[1.55]">
              <strong>Nosso diferencial.</strong> {sel.diferencial}
            </p>
          ) : null}
          {sel.metodologia ? (
            <p className="mb-0 mt-3.5 text-[15px] italic leading-[1.55] text-cinza">
              Nossa metodologia: {sel.metodologia}
            </p>
          ) : null}
          {sel.fecho ? (
            <p className="mb-0 mt-[18px] text-[19px] font-bold leading-[1.4] text-azul">
              {sel.fecho}
            </p>
          ) : null}
          <a
            href={`mailto:${contato.emailProposta}`}
            className={`${botaoAzul} mt-[22px] min-h-[50px] px-[22px]`}
          >
            Solicite uma proposta
          </a>
        </div>

        <div>
          {sel.blocos.map((b) => (
            <div key={b.titulo} className="mb-6">
              <Rotulo>{b.titulo}</Rotulo>
              <ol className="m-0 mt-2.5 list-none border-t border-tinta p-0">
                {b.itens.map((item, k) => (
                  <li
                    key={item}
                    className="grid grid-cols-[32px_minmax(0,1fr)] border-b border-fio py-2 text-[15px] leading-[1.45]"
                  >
                    <span aria-hidden="true" className="font-bold text-azul">
                      {String(k + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </article>
    </Secao>
  );
}
