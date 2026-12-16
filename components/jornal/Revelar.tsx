"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marca o bloco como "oculto" só se ele ainda estiver abaixo da dobra e o
 * revela quando entra na tela. Sem JS, ou com movimento reduzido, nada some:
 * o estado escondido só existe no CSS dentro de prefers-reduced-motion.
 * Não usa estado do React: escreve direto no data-attribute.
 */
export default function Revelar({
  as: Tag = "section",
  id,
  className = "",
  conteudoClassName = "",
  fio = true,
  children,
}: {
  as?: "section" | "footer" | "div";
  id?: string;
  className?: string;
  conteudoClassName?: string;
  fio?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.dataset.revelar = "oculto";
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            el.dataset.revelar = "visivel";
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`relative ${className}`}
    >
      {fio ? (
        <span
          aria-hidden="true"
          className="fio-abertura absolute inset-x-0 top-0 h-[3px] bg-tinta"
        />
      ) : null}
      <div className={`conteudo-secao ${conteudoClassName}`}>{children}</div>
    </Tag>
  );
}
