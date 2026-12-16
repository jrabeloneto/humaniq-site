import Image from "next/image";
import { contato, hero } from "@/lib/site";
import { botaoAzul, Rotulo } from "./ui";

export default function Manchete() {
  return (
    <section className="entrada entrada-3 mt-8 grid grid-cols-1 lg:grid-cols-3">
      <figure className="m-0 lg:col-span-2 lg:border-r lg:border-tinta lg:pr-8">
        <div className="relative aspect-[3/2] w-full">
          <Image
            src={hero.foto.src}
            alt={hero.foto.alt}
            fill
            priority
            sizes="(min-width: 1320px) 840px, (min-width: 1024px) 64vw, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-2 text-[13px] italic">{hero.foto.legenda}</figcaption>
      </figure>

      <div className="mt-8 flex flex-col gap-[18px] lg:mt-0 lg:pl-8">
        <Rotulo className="text-azul">{hero.rotulo}</Rotulo>
        <h2 className="m-0 text-[clamp(34px,3.4vw,46px)] font-extrabold leading-none tracking-[-0.03em]">
          {hero.titulo}
        </h2>
        <p className="m-0 text-lg leading-[1.55]">{hero.texto}</p>
        <a href={`mailto:${contato.emailProposta}`} className={`${botaoAzul} self-start`}>
          {hero.cta}
        </a>
        <div className="flex gap-7 border-t border-tinta pt-3.5">
          {hero.numeros.map((n) => (
            <p key={n.rotulo} className="m-0">
              <span className="block text-[40px] font-black leading-none text-azul">
                {n.valor}
              </span>
              <span className="text-[13px]">{n.rotulo}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
