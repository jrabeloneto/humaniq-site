import Image from "next/image";
import Link from "next/link";
import { diferenciais, diferenciaisIntro, frentes, lideranca, quemSomos } from "@/lib/site";
import { botaoContorno, CabecalhoSecao, Secao } from "./ui";

/*
  Chamadas da home: cada bloco resume um assunto em poucas linhas e leva
  para a página dele. O texto longo mora nas páginas internas.
*/

export function ChamadaSobre() {
  return (
    <Secao>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <CabecalhoSecao titulo="Conheça a Humaniq" tamanho="medio" />
          <p className="mb-0 mt-4 text-[clamp(19px,1.8vw,22px)] leading-[1.45]">
            {quemSomos.citacao}
          </p>
          <Link href="/sobre" className={`${botaoContorno} mt-6`}>
            Conheça nossa história
          </Link>
        </div>
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={quemSomos.foto.src}
            alt={quemSomos.foto.alt}
            fill
            sizes="(min-width: 1320px) 580px, (min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </Secao>
  );
}

export function ChamadaFrentes() {
  return (
    <Secao>
      <CabecalhoSecao
        titulo="9 frentes de atuação"
        rotulo={
          <Link href="/frentes" className="text-base font-bold normal-case tracking-normal">
            Ver todas as frentes
          </Link>
        }
      />
      <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-px border border-tinta bg-tinta p-0 sm:grid-cols-2 lg:grid-cols-3">
        {frentes.map((f) => (
          <li key={f.slug} className="bg-papel">
            <Link
              href={`/frentes/${f.slug}`}
              className="flex h-full min-h-[76px] items-baseline gap-3.5 px-[18px] py-4 text-tinta no-underline hover:bg-azul hover:text-papel"
            >
              <span className="text-[15px] font-black">{f.n}</span>
              <span className="text-xl font-bold leading-[1.2]">{f.nome}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Secao>
  );
}

export function ChamadaDiferenciais() {
  return (
    <Secao>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <CabecalhoSecao titulo="Por que a Humaniq?" tamanho="medio" />
          <p className="mb-0 mt-4 text-lg leading-[1.5]">{diferenciaisIntro}</p>
          <Link href="/sobre#diferenciais" className={`${botaoContorno} mt-6`}>
            Saiba mais
          </Link>
        </div>
        <ol className="m-0 list-none border-t border-tinta p-0">
          {diferenciais.map((d, i) => (
            <li
              key={d.titulo}
              className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline border-b border-fio py-3.5"
            >
              <span aria-hidden="true" className="text-lg font-black text-azul">
                {i + 1}
              </span>
              <span className="text-xl font-bold">{d.titulo}</span>
            </li>
          ))}
        </ol>
      </div>
    </Secao>
  );
}

export function ChamadaEquipe() {
  return (
    <Secao>
      <CabecalhoSecao
        titulo="Quem lidera"
        tamanho="medio"
        rotulo={
          <Link href="/equipe" className="text-base font-bold normal-case tracking-normal">
            Conheça a equipe
          </Link>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {lideranca.map((p) => (
          <Link
            key={p.nome}
            href="/equipe#lideranca"
            className="grid grid-cols-[140px_minmax(0,1fr)] items-end gap-5 text-tinta sm:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-7 no-underline hover:text-azul"
          >
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={p.foto}
                alt={p.nome}
                fill
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 200px, 140px"
                className={`object-cover ${p.fotoPosicao === "top" ? "object-top" : "object-center"}`}
              />
            </div>
            <div>
              <span className="block text-[clamp(24px,2.4vw,32px)] font-extrabold leading-tight tracking-[-0.02em]">
                {p.nome}
              </span>
              <span className="mt-1 block text-sm font-bold text-azul">{p.cargo}</span>
            </div>
          </Link>
        ))}
      </div>
    </Secao>
  );
}
