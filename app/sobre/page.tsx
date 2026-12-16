import type { Metadata } from "next";
import Diferenciais from "@/components/jornal/Diferenciais";
import Imprensa from "@/components/jornal/Imprensa";
import MissaoVisaoValores from "@/components/jornal/MissaoVisaoValores";
import PaginaInterna from "@/components/jornal/PaginaInterna";
import QuemSomos from "@/components/jornal/QuemSomos";
import { banners, hero } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Quem é a Humaniq, missão, visão e valores, os diferenciais e a presença na imprensa.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <PaginaInterna
      atual="/sobre"
      trilha={[{ label: "Sobre nós" }]}
      tituloLeve="Sobre"
      tituloForte="nós"
      intro={<p className="m-0">{hero.texto}</p>}
      banner={banners.sobre}
    >
      <QuemSomos />
      <MissaoVisaoValores />
      <Diferenciais />
      <Imprensa />
    </PaginaInterna>
  );
}
