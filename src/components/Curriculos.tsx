import Link from "next/link";
import { curriculos } from "@/data/curriculos";
import { SectionHead } from "./SectionHead";
import { IconArrowRight, IconDownload } from "./Icons";

const paraPerfil = { fullstack: "dev", suporte: "suporte" } as const;

export function Curriculos() {
  return (
    <section id="curriculos" className="section container">
      <SectionHead titulo="Currículos" dado={`${curriculos.length} versões em PDF`}>
        O mesmo histórico em duas versões: uma para vagas de desenvolvimento, outra para suporte de TI.
      </SectionHead>

      <div className="cv-grid">
        {curriculos.map((c) => (
          <article key={c.id} className="cv-card" data-para={paraPerfil[c.id]}>
            <p className="cv-indicado">Indicado para esta vaga</p>
            <h3>{c.titulo}</h3>
            <p className="cv-foco">{c.foco}</p>
            <ul>
              {c.destaques.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <div className="cv-acoes">
              <Link className="btn btn-solid" href={`/curriculos?cv=${c.id}`}>
                Visualizar <IconArrowRight />
              </Link>
              <a className="btn btn-outline" href={c.arquivo} download={c.nomeDownload}>
                <IconDownload /> Baixar PDF
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
