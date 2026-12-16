import type { CSSProperties } from "react";
import Image from "next/image";
import { carreiras, clientes, clientesRotulo, contato } from "@/lib/site";
import Revelar from "./Revelar";
import { Rotulo } from "./ui";

/*
  Tamanho óptico: todo logo ocupa a mesma ÁREA, não a mesma largura nem a
  mesma altura. Assim um logo largo (Sakura) e um quadrado (Melo) pesam igual.
*/
const AREA = 2300;
const LARGURA_MAX = 132;
const ALTURA_MAX = 54;

function caixa(proporcao: number) {
  const w = Math.min(Math.sqrt(AREA * proporcao), LARGURA_MAX);
  const h = Math.min(Math.sqrt(AREA / proporcao), ALTURA_MAX);
  return { width: Math.round(w), height: Math.round(h) };
}

const some = "group-hover:opacity-0 group-focus:opacity-0 group-active:opacity-0";
const aparece = "opacity-0 group-hover:opacity-100 group-focus:opacity-100 group-active:opacity-100";

export default function CarreirasClientes() {
  return (
    <Revelar
      id="carreiras"
      fio={false}
      className="mt-[72px] scroll-mt-6"
      conteudoClassName="grid grid-cols-1 items-start gap-10 lg:grid-cols-2"
    >
      {/* Classificado */}
      <div className="border-[3px] border-tinta p-6 sm:p-8">
        <Rotulo>{carreiras.rotulo}</Rotulo>
        <h2 className="mb-0 mt-3 text-[clamp(30px,3.4vw,40px)] font-extrabold leading-none tracking-[-0.035em]">
          {carreiras.titulo}
        </h2>
        {carreiras.paragrafos.map((p, i) => (
          <p key={i} className={`mb-0 text-base leading-[1.55] ${i === 0 ? "mt-3.5" : "mt-3"}`}>
            {p}
          </p>
        ))}
        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${contato.emailRecrutamento}`}
            className="inline-flex min-h-[50px] items-center bg-tinta px-5 font-bold text-papel no-underline hover:bg-azul hover:text-papel"
          >
            {carreiras.ctaCurriculo}
          </a>
          <a
            href={contato.vagasUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center border-2 border-tinta px-5 font-bold text-tinta no-underline hover:border-azul hover:text-azul"
          >
            {carreiras.ctaVagas}
          </a>
        </div>
        <p className="mb-0 mt-4 text-sm">
          E-mail de recrutamento:{" "}
          <a href={`mailto:${contato.emailRecrutamento}`}>{contato.emailRecrutamento}</a>
        </p>
      </div>

      {/* Clientes: preto por padrão, cor no hover e no foco/toque */}
      <div>
        <Rotulo>{clientesRotulo}</Rotulo>
        <div className="mt-3 grid grid-cols-2 border-l border-t border-l-fio border-t-tinta min-[480px]:grid-cols-3 sm:grid-cols-4">
          {clientes.map((c) => {
            const tam = caixa(c.proporcao);
            const estiloFundo = c.fundo
              ? ({ "--fundo": c.fundo } as CSSProperties)
              : undefined;
            return (
              <button
                key={c.slug}
                type="button"
                aria-label={c.nome}
                style={estiloFundo}
                className={`group relative flex h-24 items-center justify-center overflow-hidden border-b border-r border-fio bg-transparent focus-visible:z-10 ${
                  c.fundo ? "hover:bg-(--fundo) focus:bg-(--fundo) active:bg-(--fundo)" : ""
                }`}
              >
                {/* Versão em preto */}
                <span
                  className={`logo-camada relative block max-w-[82%] ${some}`}
                  style={tam}
                >
                  <Image
                    src={`/clientes/mono/${c.slug}.png`}
                    alt=""
                    fill
                    sizes="140px"
                    className="object-contain opacity-80 brightness-0"
                  />
                </span>

                {/* Versão colorida */}
                {c.fundo ? (
                  <span
                    className={`logo-camada absolute ${
                      c.cobrir
                        ? "inset-0"
                        : "inset-y-0 left-1/2 aspect-square -translate-x-1/2"
                    } ${aparece}`}
                  >
                    <Image
                      src={`/clientes/cor/${c.slug}.png`}
                      alt=""
                      fill
                      sizes="200px"
                      className={c.cobrir ? "object-cover" : "object-contain"}
                    />
                  </span>
                ) : (
                  <span
                    className={`logo-camada absolute left-1/2 top-1/2 block max-w-[82%] -translate-x-1/2 -translate-y-1/2 ${aparece}`}
                    style={tam}
                  >
                    <Image
                      src={`/clientes/cor/${c.slug}.png`}
                      alt=""
                      fill
                      sizes="140px"
                      className="object-contain"
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </Revelar>
  );
}
