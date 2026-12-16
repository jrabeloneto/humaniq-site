import { diferenciais, diferenciaisIntro } from "@/lib/site";
import { CabecalhoSecao, Secao } from "./ui";

export default function Diferenciais() {
  return (
    <Secao id="diferenciais">
      <CabecalhoSecao titulo="Por que escolher a Humaniq?" rotulo="Nossos diferenciais" />
      <p className="mb-0 mt-3.5 max-w-[60ch] text-xl leading-[1.45]">{diferenciaisIntro}</p>

      <ol className="m-0 mt-6 grid list-none grid-cols-1 border-t border-tinta p-0 md:grid-cols-2 md:gap-x-12">
        {diferenciais.map((d, i) => (
          <li
            key={d.titulo}
            className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 border-b border-fio py-[18px]"
          >
            <span aria-hidden="true" className="text-[22px] font-black text-azul">
              {i + 1}
            </span>
            <div>
              <h3 className="m-0 text-xl font-bold">{d.titulo}</h3>
              <p className="mb-0 mt-1 text-[15px] leading-[1.5]">{d.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Secao>
  );
}
