import { nav, site } from "@/lib/site";

/** Barra superior + nome do jornal + faixa entre fios. */
export default function Cabecalho() {
  return (
    <>
      <div className="entrada flex flex-wrap justify-between gap-x-4 gap-y-2 border-b border-tinta py-3.5 text-[13px]">
        <span>
          {site.local} · {site.dominio}
        </span>
        <nav aria-label="Seções" className="flex flex-wrap gap-x-[22px] gap-y-1">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-tinta hover:text-azul">
              {item.label}
            </a>
          ))}
        </nav>
      </div>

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
