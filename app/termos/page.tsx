import type { Metadata } from "next";
import PaginaInterna from "@/components/jornal/PaginaInterna";
import TextoLegal from "@/components/jornal/TextoLegal";
import { termos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de Uso do site da Humaniq Consultoria de RH.",
  alternates: { canonical: "/termos" },
};

export default function TermosPage() {
  return (
    <PaginaInterna
      atual="/termos"
      trilha={[{ label: "Termos de Uso" }]}
      tituloLeve="Termos de"
      tituloForte="Uso"
      intro={<p className="m-0">Condições de uso do site humaniq.net.br.</p>}
    >
      <TextoLegal secoes={termos} />
    </PaginaInterna>
  );
}
