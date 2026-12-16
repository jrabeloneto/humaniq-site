import type { ReactNode } from "react";
import Revelar from "./Revelar";

/** Coluna do jornal: 1320px, 56px de margem (24px no celular). */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1320px] px-6 md:px-14 ${className}`}>
      {children}
    </div>
  );
}

/** Rótulo em caixa alta, 13px, espaçado. */
export function Rotulo({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`m-0 text-[13px] font-bold uppercase tracking-[0.08em] ${className}`}
    >
      {children}
    </p>
  );
}

/** Abertura de seção: fio de 3px, título e rótulo à direita. */
export function CabecalhoSecao({
  titulo,
  rotulo,
  tamanho = "grande",
}: {
  titulo: string;
  rotulo?: ReactNode;
  tamanho?: "grande" | "medio";
}) {
  const fonte =
    tamanho === "grande"
      ? "text-[clamp(36px,5.2vw,56px)] tracking-[-0.04em]"
      : "text-[clamp(30px,3.6vw,40px)] tracking-[-0.03em]";
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-4">
      <h2 className={`m-0 font-extrabold leading-[1.02] ${fonte}`}>{titulo}</h2>
      {rotulo ? (
        <span className="text-[13px] font-bold uppercase tracking-[0.08em]">
          {rotulo}
        </span>
      ) : null}
    </div>
  );
}

/** Seção com o fio grosso de abertura (que se desenha ao entrar na tela). */
export function Secao({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Revelar id={id} className={`mt-[72px] scroll-mt-6 pt-5 ${className}`}>
      {children}
    </Revelar>
  );
}

export const botaoAzul =
  "inline-flex min-h-[52px] items-center bg-azul px-6 text-base font-bold text-papel no-underline hover:bg-tinta hover:text-papel";

/** Botão de contorno para as chamadas "conheça", "ver mais". */
export const botaoContorno =
  "inline-flex min-h-[48px] items-center border border-tinta px-5 text-[15px] font-bold text-tinta no-underline hover:bg-tinta hover:text-papel";
