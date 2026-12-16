import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Navegacao from "./Navegacao";
import Rodape from "./Rodape";
import { Container } from "./ui";

/*
  Moldura das páginas internas, no padrão de página por assunto:
  navegação, faixa de foto, trilha (Início / Página), título em dois pesos
  da mesma família e a abertura ao lado.
*/
export default function PaginaInterna({
  atual,
  trilha,
  tituloLeve,
  tituloForte,
  intro,
  banner,
  compacto = false,
  children,
}: {
  atual: string;
  trilha: { label: string; href?: string }[];
  tituloLeve: string;
  tituloForte: string;
  intro?: ReactNode;
  banner?: { src: string; posicao: string };
  /** Títulos longos (nome de frente) usam um corpo menor. */
  compacto?: boolean;
  children: ReactNode;
}) {
  return (
    <Container>
      <Navegacao atual={atual} />

      {banner ? (
        <div className="entrada entrada-1 relative mt-6 aspect-[16/7] w-full sm:aspect-[21/6]">
          <Image
            src={banner.src}
            alt=""
            fill
            priority
            sizes="(min-width: 1320px) 1208px, 100vw"
            className="object-cover"
            style={{ objectPosition: banner.posicao }}
          />
        </div>
      ) : null}

      <nav aria-label="Trilha" className="entrada entrada-2 mt-4 text-[13px]">
        <Link href="/" className="text-tinta">
          Início
        </Link>
        {trilha.map((t) => (
          <span key={t.label}>
            <span className="px-2 text-cinza">/</span>
            {t.href ? (
              <Link href={t.href} className="text-tinta">
                {t.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-bold text-azul">
                {t.label}
              </span>
            )}
          </span>
        ))}
      </nav>

      <header className="entrada entrada-2 mt-8 grid grid-cols-1 items-start gap-6 border-b border-tinta pb-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <h1
          className={`m-0 leading-[0.95] tracking-[-0.045em] ${
            compacto ? "text-[clamp(36px,4.4vw,60px)]" : "text-[clamp(44px,6.4vw,88px)]"
          }`}
        >
          <span className="font-normal">{tituloLeve}</span>{" "}
          <span className="font-black text-azul">{tituloForte}</span>
        </h1>
        {intro ? (
          <div className="text-[clamp(18px,1.6vw,21px)] leading-[1.5] lg:pt-3">{intro}</div>
        ) : null}
      </header>

      <main>{children}</main>

      <Rodape />
    </Container>
  );
}
