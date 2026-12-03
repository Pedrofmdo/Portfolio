"use client";

import { useEffect, useState } from "react";
import { IconCheck, IconCopy } from "./Icons";

export function CopyEmail({ email, className = "btn btn-outline-light" }: { email: string; className?: string }) {
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!copiado) return;
    const t = setTimeout(() => setCopiado(false), 2200);
    return () => clearTimeout(t);
  }, [copiado]);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
    } catch {
      // Sem permissão de área de transferência: abre o app de e-mail.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" className={className} onClick={copiar}>
      {copiado ? <IconCheck /> : <IconCopy />}
      <span aria-live="polite">{copiado ? "E-mail copiado" : "Copiar e-mail"}</span>
    </button>
  );
}
