import { projetos, type Projeto } from "@/data/projetos";
import type { Perfil } from "@/data/perfil";
import { SectionHead } from "./SectionHead";
import { IconArrowUpRight, IconGithub } from "./Icons";
import { plural } from "./util";

function ordenar(perfil: Perfil) {
  return [...projetos].sort((a, b) =>
    perfil === "dev" ? a.ordemDev - b.ordemDev : a.ordemSuporte - b.ordemSuporte,
  );
}

function Status({ status }: { status: Projeto["status"] }) {
  if (status === "no-ar") return <span className="status status-on">No ar</span>;
  if (status === "desativado") return <span className="status status-off">Desativado</span>;
  return null;
}

function ItemProjeto({ p }: { p: Projeto }) {
  return (
    <article className="proj">
      <div className="proj-meta">
        {p.ano ? <span>{p.ano}</span> : null}
        <span>{p.contexto}</span>
        {p.equipe ? <span>{p.equipe}</span> : null}
        <Status status={p.status} />
      </div>

      <div className="proj-body">
        <div className="proj-top">
          <h3>{p.titulo}</h3>
          <div className="proj-links">
            {p.links.site ? (
              <a href={p.links.site} target="_blank" rel="noopener noreferrer">
                Ver site <IconArrowUpRight width={15} height={15} />
              </a>
            ) : null}
            {p.links.codigo ? (
              <a href={p.links.codigo} target="_blank" rel="noopener noreferrer">
                <IconGithub width={15} height={15} /> Código
              </a>
            ) : null}
          </div>
        </div>

        <p className="proj-resumo">{p.resumo}</p>

        {p.minhaParte ? (
          <p className="proj-parte">
            <span className="rotulo">Minha parte</span> {p.minhaParte}
          </p>
        ) : null}

        <ul className="proj-destaques">
          {p.destaques.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        {p.resultado ? (
          <p className="proj-resultado">
            <span className="rotulo">Resultado</span>
            {p.resultado}
          </p>
        ) : null}

        <p className="proj-stack">
          <span className="sr-only">Tecnologias: </span>
          {p.stack.join(" · ")}
        </p>
      </div>
    </article>
  );
}

export function Projetos() {
  const comCodigo = projetos.filter((p) => p.links.codigo).length;
  const noAr = projetos.filter((p) => p.status === "no-ar").length;
  const dado = [
    plural(projetos.length, "projeto", "projetos"),
    `${comCodigo} com código aberto`,
    noAr ? `${noAr} no ar` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <section id="projetos" className="section container">
      <SectionHead titulo="Projetos" dado={dado}>
        Trabalhos acadêmicos e para clientes. Quando o projeto foi em equipe, está dito qual parte foi minha.
      </SectionHead>

      {(["dev", "suporte"] as Perfil[]).map((perfil) => (
        <div key={perfil} data-lens={perfil} className="proj-lista">
          {ordenar(perfil).map((p) => (
            <ItemProjeto key={p.titulo} p={p} />
          ))}
        </div>
      ))}
    </section>
  );
}
