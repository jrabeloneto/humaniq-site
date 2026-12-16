import Link from "next/link";
import { nav, site } from "@/lib/site";

/*
  Barra de navegação de todas as páginas. No desktop, os submenus abrem por
  hover ou foco (só CSS); no celular, a lista inteira fica num <details>.
  Sem ícones: o submenu é anunciado pela própria lista.
*/
export default function Navegacao({ atual = "/" }: { atual?: string }) {
  return (
    <div className="entrada relative z-30 border-b border-tinta">
      <div className="flex items-center justify-between gap-6 py-3">
        <Link
          href="/"
          className="text-[22px] font-black tracking-[-0.04em] text-azul no-underline hover:text-tinta"
        >
          {site.nome}
        </Link>

        {/* Desktop */}
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="m-0 flex list-none items-center gap-x-6 p-0 text-[15px]">
            {nav.map((item) => {
              const ativo = item.href === atual;
              return (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={ativo ? "page" : undefined}
                    className={`block border-b-2 py-1.5 font-semibold no-underline ${
                      ativo
                        ? "border-azul text-azul"
                        : "border-transparent text-tinta hover:text-azul"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.filhos ? (
                    <ul className="invisible absolute left-0 top-full m-0 min-w-[240px] list-none border border-tinta bg-papel p-0 opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      {item.filhos.map((f) => (
                        <li key={f.href} className="border-b border-fio last:border-b-0">
                          <Link
                            href={f.href}
                            className="block px-4 py-2.5 text-[15px] text-tinta no-underline hover:bg-azul hover:text-papel focus-visible:bg-azul focus-visible:text-papel"
                          >
                            {f.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Celular */}
        <details className="group lg:hidden">
          <summary className="cursor-pointer list-none border border-tinta px-3.5 py-2 text-[15px] font-bold [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Fechar</span>
          </summary>
          <nav
            aria-label="Principal"
            className="absolute inset-x-0 top-full border-b-[3px] border-tinta bg-papel pb-4"
          >
            <ul className="m-0 list-none p-0">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-fio">
                  <Link
                    href={item.href}
                    className="block py-3 text-lg font-bold text-tinta no-underline"
                  >
                    {item.label}
                  </Link>
                  {item.filhos ? (
                    <ul className="m-0 list-none pb-2 pl-4">
                      {item.filhos.map((f) => (
                        <li key={f.href}>
                          <Link href={f.href} className="block py-1.5 text-[15px] text-cinza">
                            {f.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </div>
  );
}
