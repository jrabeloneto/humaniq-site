import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FrenteDetalhe from "@/components/jornal/FrenteDetalhe";
import PaginaInterna from "@/components/jornal/PaginaInterna";
import { Rotulo } from "@/components/jornal/ui";
import { frentes, resumoFrente } from "@/lib/site";

export function generateStaticParams() {
  return frentes.map((f) => ({ slug: f.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = frentes.find((x) => x.slug === slug);
  if (!f) return {};
  return {
    title: f.nome,
    description: resumoFrente(f),
    alternates: { canonical: `/frentes/${f.slug}` },
  };
}

export default async function FrentePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const i = frentes.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const f = frentes[i];
  const anterior = frentes[(i - 1 + frentes.length) % frentes.length];
  const proxima = frentes[(i + 1) % frentes.length];

  return (
    <PaginaInterna
      atual="/frentes"
      trilha={[{ label: "Frentes de atuação", href: "/frentes" }, { label: f.nome }]}
      tituloLeve={`Frente ${f.n}`}
      tituloForte={f.nome}
      intro={f.intro ? <p className="m-0">{f.intro}</p> : undefined}
      compacto
    >
      <FrenteDetalhe frente={f} />

      <nav
        aria-label="Outras frentes"
        className="mt-14 grid grid-cols-1 border-t-[3px] border-tinta sm:grid-cols-2"
      >
        <Link
          href={`/frentes/${anterior.slug}`}
          className="block border-b border-fio py-5 text-tinta no-underline hover:text-azul sm:border-b-0 sm:border-r sm:pr-6"
        >
          <Rotulo className="text-cinza">Frente anterior</Rotulo>
          <span className="mt-1 block text-xl font-extrabold leading-tight">
            {anterior.n} · {anterior.nome}
          </span>
        </Link>
        <Link
          href={`/frentes/${proxima.slug}`}
          className="block py-5 text-tinta no-underline hover:text-azul sm:pl-6 sm:text-right"
        >
          <Rotulo className="text-cinza">Próxima frente</Rotulo>
          <span className="mt-1 block text-xl font-extrabold leading-tight">
            {proxima.n} · {proxima.nome}
          </span>
        </Link>
      </nav>
    </PaginaInterna>
  );
}
