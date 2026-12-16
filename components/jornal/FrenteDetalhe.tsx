import { contato, type Frente } from "@/lib/site";
import { botaoAzul, Rotulo } from "./ui";

/** Corpo completo de uma frente (a abertura fica no cabeçalho da página). */
export default function FrenteDetalhe({ frente: f }: { frente: Frente }) {
  return (
    <article className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
      <div>
        {f.diferencial ? (
          <div className="mt-6 border-t border-tinta pt-4 first:mt-0 first:border-t-0 first:pt-0">
            <Rotulo className="text-azul">Nosso diferencial</Rotulo>
            <p className="mb-0 mt-2 text-base leading-[1.6]">{f.diferencial}</p>
          </div>
        ) : null}
        {f.metodologia ? (
          <div className="mt-6 border-t border-tinta pt-4 first:mt-0 first:border-t-0 first:pt-0">
            <Rotulo className="text-azul">Nossa metodologia</Rotulo>
            <p className="mb-0 mt-2 text-base leading-[1.6]">{f.metodologia}</p>
          </div>
        ) : null}
        {f.fecho ? (
          <p className="mb-0 mt-6 border-t border-tinta pt-4 first:mt-0 first:border-t-0 first:pt-0 text-[22px] font-bold leading-[1.3] tracking-[-0.015em] text-azul">
            {f.fecho}
          </p>
        ) : null}
        <a href={`mailto:${contato.emailProposta}`} className={`${botaoAzul} mt-7`}>
          Solicite uma proposta
        </a>
      </div>

      <div>
        {f.blocos.map((b) => (
          <div key={b.titulo} className="mb-8">
            <Rotulo>{b.titulo}</Rotulo>
            <ol className="m-0 mt-2.5 list-none border-t border-tinta p-0">
              {b.itens.map((item, k) => (
                <li
                  key={item}
                  className="grid grid-cols-[32px_minmax(0,1fr)] border-b border-fio py-2 text-[15px] leading-[1.45]"
                >
                  <span aria-hidden="true" className="font-bold text-azul">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </article>
  );
}
