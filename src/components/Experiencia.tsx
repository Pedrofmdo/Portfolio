import { experiencias, formacao } from "@/data/experiencia";
import { SectionHead } from "./SectionHead";
import { duracao, mesesEntre, plural } from "./util";

export function Experiencia() {
  const total = experiencias.reduce((s, e) => s + mesesEntre(e.inicio, e.fim), 0);

  return (
    <section id="experiencia" className="section container">
      <SectionHead
        titulo="Experiência"
        dado={`${plural(experiencias.length, "estágio", "estágios")} · ${duracao(total)} no total`}
      />

      <ol className="exp-lista">
        {experiencias.map((e) => (
          <li key={e.cargo + e.inicio} className="exp">
            <div className="exp-meta">
              <span>
                {e.inicio} – {e.fim}
              </span>
              <span>{duracao(mesesEntre(e.inicio, e.fim))}</span>
            </div>
            <div className="exp-body">
              <h3>{e.cargo}</h3>
              <p className="exp-empresa">
                {e.empresa}
                {e.empresaDetalhe ? <span> · {e.empresaDetalhe}</span> : null}
              </p>
              <ul data-lens="dev">
                {e.tarefasDev.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <ul data-lens="suporte">
                {e.tarefasSuporte.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 id="formacao" className="sub-titulo">
        Formação
      </h3>
      <div className="exp exp-formacao">
        <div className="exp-meta">
          <span>{formacao.situacao}</span>
        </div>
        <div className="exp-body">
          <h4>{formacao.curso}</h4>
          <p className="exp-empresa">{formacao.instituicao}</p>
          <p>{formacao.detalhe}</p>
        </div>
      </div>
    </section>
  );
}
