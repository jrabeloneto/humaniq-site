import type { Metadata } from "next";
import Expediente from "@/components/jornal/Expediente";
import PaginaInterna from "@/components/jornal/PaginaInterna";
import Perfis from "@/components/jornal/Perfis";
import { banners, expedienteIntro } from "@/lib/site";

export const metadata: Metadata = {
  title: "Equipe",
  description: "A liderança e o time da Humaniq Consultoria de RH em Manaus.",
  alternates: { canonical: "/equipe" },
};

export default function EquipePage() {
  return (
    <PaginaInterna
      atual="/equipe"
      trilha={[{ label: "Equipe" }]}
      tituloLeve="Nossa"
      tituloForte="equipe"
      intro={<p className="m-0">{expedienteIntro}</p>}
      banner={banners.equipe}
    >
      <Perfis />
      <Expediente />
    </PaginaInterna>
  );
}
