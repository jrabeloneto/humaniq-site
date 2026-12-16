import Image from "next/image";
import Link from "next/link";
import { fotos, imprensa } from "@/lib/site";
import { CabecalhoSecao, Secao } from "./ui";

export default function Imprensa() {
  return (
    <Secao id="imprensa">
      <CabecalhoSecao
        titulo="Na imprensa"
        tamanho="medio"
        rotulo={
          <Link
            href="/fotos"
            className="text-base font-bold normal-case tracking-normal"
          >
            Ver todas as {fotos.length} fotos
          </Link>
        }
      />

      <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {imprensa.map((m) => (
          <figure key={m.src} className="m-0">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={m.src}
                alt={m.alt}
                fill
                sizes="(min-width: 1320px) 284px, (min-width: 1024px) 23vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-[13px] italic">{m.legenda}</figcaption>
          </figure>
        ))}
      </div>
    </Secao>
  );
}
