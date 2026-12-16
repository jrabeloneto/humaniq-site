import type { Metadata } from "next";
import Image from "next/image";
import PaginaInterna from "@/components/jornal/PaginaInterna";
import { banners, fotos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fotos",
  description:
    "Imprensa, eventos, palestras e o dia a dia da Humaniq Consultoria de RH em Manaus.",
  alternates: { canonical: "/fotos" },
};

export default function FotosPage() {
  return (
    <PaginaInterna
      atual="/fotos"
      trilha={[{ label: "Fotos" }]}
      tituloLeve="Galeria de"
      tituloForte="fotos"
      intro={<p className="m-0">Imprensa, eventos, palestras e o dia a dia. {fotos.length} fotos.</p>}
      banner={banners.fotos}
    >
      <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {fotos.map((f) => (
          <figure key={f.src} className="mx-0 mb-6 mt-0 break-inside-avoid">
            <Image
              src={f.src}
              alt={f.alt}
              width={f.largura}
              height={f.altura}
              sizes="(min-width: 1320px) 387px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
              className="block h-auto w-full"
            />
            <figcaption className="mt-2 border-b border-fio pb-2.5 text-sm italic">
              {f.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </PaginaInterna>
  );
}
