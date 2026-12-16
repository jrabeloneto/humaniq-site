import Image from "next/image";
import { carreiras, clientes, clientesRotulo, contato } from "@/lib/site";
import { Rotulo } from "./ui";

export default function CarreirasClientes() {
  return (
    <section
      id="carreiras"
      className="mt-[72px] grid scroll-mt-6 grid-cols-1 items-start gap-10 lg:grid-cols-2"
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
            className="inline-flex min-h-[50px] items-center bg-tinta px-5 font-bold text-papel no-underline hover:text-papel"
          >
            {carreiras.ctaCurriculo}
          </a>
          <a
            href={contato.vagasUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center border-2 border-tinta px-5 font-bold text-tinta no-underline hover:text-tinta"
          >
            {carreiras.ctaVagas}
          </a>
        </div>
        <p className="mb-0 mt-4 text-sm">
          E-mail de recrutamento:{" "}
          <a href={`mailto:${contato.emailRecrutamento}`}>{contato.emailRecrutamento}</a>
        </p>
      </div>

      {/* Clientes: preto por padrão, cor no hover e no foco/toque, troca instantânea */}
      <div>
        <Rotulo>{clientesRotulo}</Rotulo>
        <div className="mt-3 grid grid-cols-2 border-l border-t border-l-fio border-t-tinta min-[480px]:grid-cols-3 sm:grid-cols-4">
          {clientes.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-label={c.nome}
              className="group relative flex h-[84px] items-center justify-center border-b border-r border-fio bg-transparent p-2.5 focus-visible:z-10"
            >
              <span className="relative block h-[38px] w-[80%] group-hover:hidden group-focus:hidden group-active:hidden">
                <Image
                  src={`/clientes/mono/${c.slug}.png`}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-contain opacity-[0.82] brightness-0"
                />
              </span>
              <span className="relative hidden h-[62px] w-[86%] group-hover:block group-focus:block group-active:block">
                <Image
                  src={`/clientes/cor/${c.slug}.png`}
                  alt=""
                  fill
                  sizes="130px"
                  className="object-contain"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
