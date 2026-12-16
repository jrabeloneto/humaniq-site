import Image from "next/image";
import { quemSomos } from "@/lib/site";
import { CabecalhoSecao, Secao } from "./ui";

export default function QuemSomos() {
  const capitular = quemSomos.abertura.charAt(0);
  const resto = quemSomos.abertura.slice(1);

  return (
    <Secao id="sobre">
      <CabecalhoSecao titulo="Quem somos" rotulo={quemSomos.rotulo} />

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <p className="m-0 text-[clamp(21px,2.2vw,26px)] font-medium leading-[1.35] tracking-[-0.015em]">
          <span
            aria-hidden="true"
            className="float-left mr-3 mt-1.5 text-[clamp(72px,7vw,92px)] font-black leading-[0.8] text-azul"
          >
            {capitular}
          </span>
          <span className="sr-only">{capitular}</span>
          {resto}
        </p>
        <div className="text-base leading-[1.6]">
          {quemSomos.paragrafos.map((p, i) => (
            <p key={i} className={i < quemSomos.paragrafos.length - 1 ? "mb-3 mt-0" : "m-0"}>
              {p}
            </p>
          ))}
        </div>
      </div>

      <blockquote className="mx-0 mb-0 mt-10 border-y border-tinta py-7 text-[clamp(28px,3.6vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-azul">
        “{quemSomos.citacao}”
      </blockquote>

      <figure className="mx-0 mb-0 mt-10">
        <div className="relative aspect-[21/8] w-full">
          <Image
            src={quemSomos.foto.src}
            alt={quemSomos.foto.alt}
            fill
            sizes="(min-width: 1320px) 1208px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-2 text-[13px] italic">{quemSomos.foto.legenda}</figcaption>
      </figure>
    </Secao>
  );
}
