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
      rotulo="Humaniq · Institucional"
      titulo="Política de Privacidade"
      faixa={["Tratamento de dados pessoais conforme a LGPD", "Rascunho"]}
    >
      <TextoLegal secoes={privacidade} />
    </PaginaInterna>
  );
}
