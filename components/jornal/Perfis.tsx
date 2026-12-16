import Image from "next/image";
import { lideranca } from "@/lib/site";
import { CabecalhoSecao, Secao } from "./ui";

export default function Perfis() {
  return (
    <Secao>
      <CabecalhoSecao titulo="Perfis" rotulo="Seção 4 · Liderança" />

      <div className="mt-6 grid grid-cols-1 xl:grid-cols-2">
        {lideranca.map((p, i) => (
          <article
            key={p.nome}
            className={`grid grid-cols-1 gap-6 sm:grid-cols-[290px_minmax(0,1fr)] ${
              i === 0
                ? "border-b border-tinta pb-8 xl:border-b-0 xl:border-r xl:pb-0 xl:pr-8"
                : "pt-8 xl:pl-8 xl:pt-0"
            }`}
          >
            <div className="relative aspect-[290/362] w-full max-w-[290px]">
              <Image
                src={p.foto}
                alt={p.nome}
                fill
                sizes="290px"
                className={`object-cover ${p.fotoPosicao === "top" ? "object-top" : "object-center"}`}
              />
            </div>
            <div>
              <h3 className="m-0 text-[30px] font-extrabold tracking-[-0.02em]">{p.nome}</h3>
              <p className="mb-3 mt-1 text-sm font-bold text-azul">{p.cargo}</p>
              <p className="m-0 text-base leading-[1.6]">{p.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </Secao>
  );
}
