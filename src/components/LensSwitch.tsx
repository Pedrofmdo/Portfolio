"use client";

import { porPerfil, type Perfil } from "@/data/perfil";
import { definirPerfil, usePerfil } from "./perfil-store";

const opcoes: Perfil[] = ["dev", "suporte"];

/**
 * Seletor de perfil. O estilo do item selecionado vem do atributo
 * data-perfil do <html> (aplicado antes do paint), não do estado React,
 * para não piscar quando a página abre com ?perfil=suporte.
 */
export function LensSwitch() {
  const perfil = usePerfil();

  return (
    <fieldset className="lens">
      <legend className="lens-legend">Você está contratando para</legend>
      <div className="lens-track">
        {opcoes.map((p) => (
          <label key={p} className="lens-opt" data-valor={p}>
            <input
              type="radio"
              name="perfil"
              value={p}
              checked={perfil === p}
              onChange={() => definirPerfil(p)}
            />
            <span>{porPerfil[p].rotulo}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
