"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { pessoa } from "@/data/perfil";
import { IconClose, IconMenu } from "./Icons";

const secoes = [
  { id: "projetos", rotulo: "Projetos" },
  { id: "experiencia", rotulo: "Experiência" },
  { id: "tecnologias", rotulo: "Tecnologias" },
  { id: "certificados", rotulo: "Certificados" },
];

export function Header() {
  const [aberto, setAberto] = useState(false);
  // Na página inicial, âncora pura: rola nativamente e mantém ?perfil= na URL.
  // O <Link> do Next trataria "/#secao" como navegação e descartaria a query.
  const naHome = usePathname() === "/";
  const ancora = (id: string) => (naHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" onClick={fechar}>
          <span className="brand-mark" aria-hidden="true" />
          {pessoa.nomeCurto}
        </Link>

        <nav id="nav-principal" className="nav" data-aberto={aberto} aria-label="Principal">
          {secoes.map((s) => (
            <a key={s.id} href={ancora(s.id)} onClick={fechar}>
              {s.rotulo}
            </a>
          ))}
          <Link href="/curriculos" onClick={fechar}>
            Currículos
          </Link>
          <Link href="/loja" onClick={fechar}>
            Loja <span className="tag-soon">em breve</span>
          </Link>
          <a href={ancora("contato")} className="nav-contato-mobile" onClick={fechar}>
            Contato
          </a>
        </nav>

        <div className="header-actions">
          <a href={ancora("contato")} className="btn btn-solid btn-sm header-contato">
            Contato
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={aberto}
            aria-controls="nav-principal"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
