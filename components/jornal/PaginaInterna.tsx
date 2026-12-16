import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { LinhaFinal } from "./Rodape";
import { Container } from "./ui";

/** Moldura das páginas internas: voltar, título enorme e faixa entre fios. */
export default function PaginaInterna({
  rotulo,
  titulo,
  faixa,
  children,
}: {
  rotulo: string;
  titulo: string;
  faixa: [string, string];
  children: ReactNode;
}) {
  return (
    <Container className="pb-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-tinta py-3.5 text-sm">
        <Link href="/" className="font-bold text-tinta hover:text-azul">
          Voltar ao início
        </Link>
        <span>
          {site.local} · {site.dominio}
        </span>
      </div>

      <header className="pt-7">
        <p className="m-0 text-[13px] font-bold uppercase tracking-[0.08em] text-azul">
          {rotulo}
        </p>
        <h1 className="mb-0 mt-2 text-[clamp(52px,9vw,136px)] font-black leading-[0.85] tracking-[-0.055em]">
          {titulo}
        </h1>
        <div className="mt-[18px] flex flex-wrap justify-between gap-4 border-b border-t-[3px] border-tinta py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] sm:text-sm">
          <span>{faixa[0]}</span>
          <span>{faixa[1]}</span>
        </div>
      </header>

      <main>{children}</main>

      <LinhaFinal className="mt-6 border-t-[3px] border-tinta pt-3" />
    </Container>
  );
}
