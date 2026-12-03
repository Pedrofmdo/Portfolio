"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { curriculos, type CurriculoId } from "@/data/curriculos";
import { IconArrowUpRight, IconDownload } from "./Icons";

function lerInicial(): CurriculoId | null {
  const q = new URLSearchParams(window.location.search).get("cv");
  if (q === "fullstack" || q === "suporte") return q;
  if (document.documentElement.dataset.perfil === "suporte") return "suporte";
  return null;
}

export function ResumeViewer() {
  const [ativo, setAtivo] = useState<CurriculoId>("fullstack");
  const abas = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const inicial = lerInicial();
    if (inicial) setAtivo(inicial);
  }, []);

  function selecionar(id: CurriculoId, focar = false) {
    setAtivo(id);
    const url = new URL(window.location.href);
    url.searchParams.set("cv", id);
    window.history.replaceState(window.history.state, "", url);
    if (focar) abas.current[id]?.focus();
  }

  function aoTeclar(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const i = curriculos.findIndex((c) => c.id === ativo);
    let prox = i;
    if (e.key === "ArrowRight") prox = (i + 1) % curriculos.length;
    if (e.key === "ArrowLeft") prox = (i - 1 + curriculos.length) % curriculos.length;
    if (e.key === "Home") prox = 0;
    if (e.key === "End") prox = curriculos.length - 1;
    selecionar(curriculos[prox].id, true);
  }

  const cv = curriculos.find((c) => c.id === ativo) ?? curriculos[0];

  return (
    <div className="viewer">
      <div className="viewer-tabs" role="tablist" aria-label="Versões do currículo" onKeyDown={aoTeclar}>
        {curriculos.map((c) => (
          <button
            key={c.id}
            ref={(el) => {
              abas.current[c.id] = el;
            }}
            type="button"
            role="tab"
            id={`aba-${c.id}`}
            aria-selected={c.id === ativo}
            aria-controls={`painel-${c.id}`}
            tabIndex={c.id === ativo ? 0 : -1}
            className="viewer-tab"
            data-cv={c.id}
            onClick={() => selecionar(c.id)}
          >
            {c.titulo}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`painel-${cv.id}`} aria-labelledby={`aba-${cv.id}`} className="viewer-panel">
        <div className="viewer-head">
          <div>
            <p className="viewer-foco">{cv.foco}</p>
            <ul className="viewer-destaques">
              {cv.destaques.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="viewer-actions">
            <a className="btn btn-solid" href={cv.arquivo} download={cv.nomeDownload}>
              <IconDownload /> Baixar PDF
            </a>
            <a className="btn btn-outline" href={cv.arquivo} target="_blank" rel="noopener noreferrer">
              Abrir em nova aba <IconArrowUpRight />
            </a>
          </div>
        </div>

        <object key={cv.id} data={`${cv.arquivo}#view=FitH`} type="application/pdf" className="viewer-pdf" aria-label={`Currículo: ${cv.titulo}`}>
          <div className="viewer-fallback">
            <p>Este navegador não mostra o PDF dentro da página.</p>
            <a className="btn btn-solid" href={cv.arquivo} target="_blank" rel="noopener noreferrer">
              Abrir o currículo em PDF <IconArrowUpRight />
            </a>
          </div>
        </object>
      </div>
    </div>
  );
}
