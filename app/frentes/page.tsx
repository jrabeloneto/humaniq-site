import type { Metadata } from "next";
import Link from "next/link";
import PaginaInterna from "@/components/jornal/PaginaInterna";
import { botaoContorno } from "@/components/jornal/ui";
import { banners, contato, frentes, frentesIntro, resumoFrente } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frentes de atuação",
  description:
    "As 9 frentes de atuação da Humaniq: NR-1, recrutamento, terceirização, temporários, desenvolvimento, consultoria, clima, palestras e apoio psicológico.",
  alternates: { canonical: "/frentes" },
};

/* Lista no padrão "área por área": nome à esquerda, resumo e chamadas à direita. */
export default function FrentesPage() {
  return (
    <PaginaInterna
      atual="/frentes"
      trilha={[{ label: "Frentes de atuação" }]}
      tituloLeve="Nossas"
      tituloForte="frentes"
      intro={<p className="m-0">{frentesIntro}</p>}
      banner={banners.frentes}
    >
      <ol className="m-0 list-none p-0">
        {frentes.map((f) => (
          <li
            key={f.slug}
            id={f.slug}
            className="grid scroll-mt-6 grid-cols-1 gap-4 border-b border-fio py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12"
          >
            <h2 className="m-0 lg:text-right">
              <span className="block text-[15px] font-black text-azul">{f.n}</span>
              <Link
                href={`/frentes/${f.slug}`}
                className="mt-1 block text-[clamp(26px,2.6vw,34px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-tinta no-underline hover:text-azul"
              >
                {f.nome}
              </Link>
            </h2>
            <div>
              <p className="m-0 max-w-[62ch] text-[17px] leading-[1.6]">{resumoFrente(f)}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link href={`/frentes/${f.slug}`} className={botaoContorno}>
                  Ver a frente completa
                </Link>
                <a
                  href={`mailto:${contato.emailProposta}?subject=${encodeURIComponent(f.nome)}`}
                  className="text-[15px] font-bold"
                >
                  Solicite uma proposta
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </PaginaInterna>
  );
}
