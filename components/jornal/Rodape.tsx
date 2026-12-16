import Image from "next/image";
import Link from "next/link";
import { contato, site } from "@/lib/site";
import Revelar from "./Revelar";

/** Linha final: copyright, Instagram e links legais. Usada em todas as páginas. */
export function LinhaFinal({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-wrap justify-between gap-4 text-[13px] ${className}`}
    >
      <span>
        © {site.ano} {site.nomeCompleto} ·{" "}
        <a href={contato.instagramUrl} target="_blank" rel="noopener noreferrer">
          {contato.instagram}
        </a>
      </span>
      <span>
        <Link href="/termos">Termos de Uso</Link> ·{" "}
        <Link href="/privacidade">Política de Privacidade</Link>
      </span>
    </div>
  );
}

export default function Rodape() {
  return (
    <Revelar as="footer" id="contato" className="mt-[72px] scroll-mt-6 pb-10 pt-6">
      <div className="grid grid-cols-1 gap-6 text-[15px] leading-[1.6] sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/logo-azul.png"
            alt={site.nome}
            width={270}
            height={400}
            className="h-[72px] w-auto"
          />
        </div>
        <div>
          <strong>Proposta</strong>
          <br />
          <a href={`mailto:${contato.emailProposta}`}>{contato.emailProposta}</a>
        </div>
        <div>
          <strong>Atendimento</strong>
          <br />
          <a href={`mailto:${contato.emailAtendimento}`}>{contato.emailAtendimento}</a>
          <br />
          <a href={contato.whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp {contato.whatsapp}
          </a>{" "}
          · <a href={contato.telefoneUrl}>Tel. {contato.telefone}</a>
        </div>
        <div>
          <strong>Endereço</strong>
          <br />
          {contato.endereco.map((l, i) => (
            <span key={l}>
              {l}
              {i < contato.endereco.length - 1 ? <br /> : null}
            </span>
          ))}
        </div>
      </div>
      <LinhaFinal className="mt-7 border-t border-tinta pt-3" />
    </Revelar>
  );
}
