import { contato, pessoa, porPerfil, type Perfil } from "@/data/perfil";
import { curriculos } from "@/data/curriculos";
import { experiencias } from "@/data/experiencia";
import { LensSwitch } from "./LensSwitch";
import { IconArrowRight, IconDownload, IconGithub, IconLinkedin } from "./Icons";
import { duracao, mesesEntre } from "./util";

const perfis: Perfil[] = ["dev", "suporte"];

export function Hero() {
  const [nome1, ...resto] = pessoa.nome.split(" ");
  const linha1 = [nome1, resto[0]].join(" ");
  const linha2 = resto.slice(1).join(" ");

  const estagios = experiencias.map((e) => ({
    area: e.cargo.includes("TI") ? "Suporte de TI" : "Desenvolvimento",
    tempo: duracao(mesesEntre(e.inicio, e.fim)),
  }));

  return (
    <section className="hero container" aria-labelledby="hero-nome">
      <div className="hero-main">
        <h1 id="hero-nome" className="hero-nome">
          <span>{linha1}</span> <span>{linha2}</span>
        </h1>

        <LensSwitch />

        {perfis.map((p) => {
          const info = porPerfil[p];
          const cv = curriculos.find((c) => c.id === info.curriculo)!;
          return (
            <div key={p} data-lens={p} className="hero-lens">
              <p className="hero-cargo">{info.cargo}</p>
              <p className="hero-resumo">{info.resumo}</p>
              <div className="hero-ctas">
                <a className="btn btn-solid" href={cv.arquivo} download={cv.nomeDownload}>
                  <IconDownload /> Baixar currículo de {info.rotulo}
                </a>
                <a className="btn btn-outline" href={p === "dev" ? "#projetos" : "#experiencia"}>
                  {p === "dev" ? "Ver projetos" : "Ver experiência"} <IconArrowRight />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <aside className="hero-side" aria-label="Resumo rápido">
        <picture className="hero-foto">
          <source srcSet={pessoa.foto} type="image/webp" />
          <img src={pessoa.fotoFallback} alt={`Foto de ${pessoa.nome}`} width={800} height={1004} />
        </picture>

        <dl className="ficha">
          <div>
            <dt>Formação</dt>
            <dd>
              {pessoa.curso}, {pessoa.instituicao} · {pessoa.periodo}
            </dd>
          </div>
          <div>
            <dt>Estágios</dt>
            <dd>
              {estagios.map((e) => (
                <span key={e.area} className="ficha-linha">
                  {e.area} ({e.tempo})
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt>Local</dt>
            <dd>{pessoa.cidade}</dd>
          </div>
          <div>
            <dt>Links</dt>
            <dd className="ficha-links">
              <a href={contato.github} target="_blank" rel="noopener noreferrer">
                <IconGithub width={15} height={15} /> GitHub
              </a>
              <a href={contato.linkedin} target="_blank" rel="noopener noreferrer">
                <IconLinkedin width={15} height={15} /> LinkedIn
              </a>
            </dd>
          </div>
        </dl>
      </aside>
    </section>
  );
}
