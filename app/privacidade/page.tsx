import type { Metadata } from "next";
import PaginaInterna from "@/components/jornal/PaginaInterna";
import TextoLegal from "@/components/jornal/TextoLegal";
import { privacidade } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a Humaniq Consultoria de RH trata dados pessoais, conforme a LGPD.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <PaginaInterna
      atual="/privacidade"
      trilha={[{ label: "Política de Privacidade" }]}
      tituloLeve="Política de"
      tituloForte="Privacidade"
      intro={<p className="m-0">Como a Humaniq trata os dados pessoais recebidos por este site.</p>}
    >
      <TextoLegal secoes={privacidade} />
    </PaginaInterna>
  );
}
