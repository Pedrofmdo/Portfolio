import type { ReactNode } from "react";

/** Cabeçalho de seção. O `dado` é sempre calculado a partir do conteúdo. */
export function SectionHead({ titulo, dado, children }: { titulo: string; dado?: string; children?: ReactNode }) {
  return (
    <div className="section-head">
      <h2>{titulo}</h2>
      {dado ? <p className="section-dado">{dado}</p> : null}
      {children ? <p className="section-lede">{children}</p> : null}
    </div>
  );
}
