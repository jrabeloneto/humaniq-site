import Image from "next/image";
import { equipe, expedienteIntro } from "@/lib/site";
import { CabecalhoSecao, Secao } from "./ui";

export default function Expediente() {
  return (
    <Secao id="expediente">
      <CabecalhoSecao titulo="Expediente" tamanho="medio" />
      <p className="mb-0 mt-2 text-base">{expedienteIntro}</p>

      <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-7 min-[901px]:grid-cols-5">
        {equipe.map((p) => (
          <figure key={p.nome} className="m-0">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={p.foto}
                alt={`${p.nome}, ${p.cargo}`}
                fill
                sizes="(min-width: 1320px) 226px, (min-width: 1024px) 18vw, 50vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-2.5 border-t border-tinta pt-2">
              <span className="block text-xl font-extrabold tracking-[-0.01em]">{p.nome}</span>
              <span className="text-sm text-cinza">{p.cargo}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Secao>
  );
}
