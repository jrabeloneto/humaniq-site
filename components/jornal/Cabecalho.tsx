import { site } from "@/lib/site";
import Navegacao from "./Navegacao";

/** Navegação + nome do jornal + faixa entre fios (só na home). */
export default function Cabecalho() {
  return (
    <>
      <Navegacao atual="/" />

      <header className="pt-5 text-center">
        <h1 className="entrada entrada-1 m-0 text-[clamp(72px,15.5vw,232px)] font-black leading-[0.82] tracking-[-0.06em] text-azul">
          {site.nome}
        </h1>
        <span aria-hidden="true" className="fio-desenha mt-[18px] block h-[3px] bg-tinta" />
        <div className="entrada entrada-2 flex flex-wrap justify-center gap-x-6 gap-y-1 border-b border-tinta py-2.5 text-center text-[12px] font-semibold uppercase tracking-[0.08em] sm:text-[14px] xl:justify-between">
          {site.faixa.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </header>
    </>
  );
}
