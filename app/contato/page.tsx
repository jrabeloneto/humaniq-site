import type { Metadata } from "next";
import type { ReactNode } from "react";
import PaginaInterna from "@/components/jornal/PaginaInterna";
import { banners, contato } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Humaniq: propostas, atendimento, recrutamento, WhatsApp e endereço em Manaus.",
  alternates: { canonical: "/contato" },
};

function Linha({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-2 border-b border-fio py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
      <h2 className="m-0 text-[clamp(24px,2.4vw,30px)] font-extrabold tracking-[-0.025em] lg:text-right">
        {titulo}
      </h2>
      <div className="text-lg leading-[1.6]">{children}</div>
    </div>
  );
}

export default function ContatoPage() {
  return (
    <PaginaInterna
      atual="/contato"
      trilha={[{ label: "Contato" }]}
      tituloLeve="Fale"
      tituloForte="conosco"
      intro={<p className="m-0">Escolha o canal certo para a sua conversa.</p>}
      banner={banners.contato}
    >
      <Linha titulo="Propostas">
        <a href={`mailto:${contato.emailProposta}`}>{contato.emailProposta}</a>
      </Linha>
      <Linha titulo="Atendimento">
        <a href={`mailto:${contato.emailAtendimento}`}>{contato.emailAtendimento}</a>
        <br />
        <a href={contato.whatsappUrl} target="_blank" rel="noopener noreferrer">
          WhatsApp {contato.whatsapp}
        </a>
        <br />
        <a href={contato.telefoneUrl}>Telefone {contato.telefone}</a>
      </Linha>
      <Linha titulo="Recrutamento">
        <a href={`mailto:${contato.emailRecrutamento}`}>{contato.emailRecrutamento}</a>
        <br />
        <a href={contato.vagasUrl} target="_blank" rel="noopener noreferrer">
          Vagas abertas na Abler
        </a>
      </Linha>
      <Linha titulo="Onde estamos">
        {contato.endereco.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </Linha>
      <Linha titulo="Instagram">
        <a href={contato.instagramUrl} target="_blank" rel="noopener noreferrer">
          {contato.instagram}
        </a>
      </Linha>
    </PaginaInterna>
  );
}
