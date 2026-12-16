import { avisoRascunho, legalAtualizacao, type SecaoLegal } from "@/lib/site";

/** Corpo editorial das páginas legais: aviso de rascunho e seções entre fios. */
export default function TextoLegal({ secoes }: { secoes: SecaoLegal[] }) {
  return (
    <div className="mt-8 max-w-[72ch]">
      <p className="m-0 border-[3px] border-tinta p-4 text-base font-bold">
        {avisoRascunho}
      </p>
      <p className="mb-0 mt-4 text-sm text-cinza">{legalAtualizacao}</p>

      {secoes.map((s) => (
        <section key={s.titulo} className="mt-8 border-t border-tinta pt-4">
          <h2 className="m-0 text-[24px] font-extrabold tracking-[-0.02em]">{s.titulo}</h2>
          {s.paragrafos.map((p, i) => (
            <p key={i} className="mb-0 mt-3 text-base leading-[1.65]">
              {p}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
