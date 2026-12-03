import { contato, pessoa } from "@/data/perfil";
import { CopyEmail } from "./CopyEmail";
import { IconGithub, IconLinkedin, IconWhatsapp } from "./Icons";

export function Contato() {
  return (
    <section id="contato" className="contato" aria-labelledby="contato-titulo">
      <div className="container contato-inner">
        <h2 id="contato-titulo">Contato</h2>
        <p className="contato-lede">
          Para vagas de estágio, emprego ou projetos, o caminho mais rápido é o e-mail ou o WhatsApp.
        </p>

        <a className="contato-email" href={`mailto:${contato.email}`}>
          {contato.email}
        </a>

        <div className="contato-acoes">
          <CopyEmail email={contato.email} />
          <a className="btn btn-outline-light" href={contato.whatsapp} target="_blank" rel="noopener noreferrer">
            <IconWhatsapp /> WhatsApp {contato.telefone}
          </a>
          <a className="btn btn-outline-light" href={contato.linkedin} target="_blank" rel="noopener noreferrer">
            <IconLinkedin /> LinkedIn
          </a>
          <a className="btn btn-outline-light" href={contato.github} target="_blank" rel="noopener noreferrer">
            <IconGithub /> GitHub
          </a>
        </div>

        <p className="contato-local">{pessoa.cidade}</p>
      </div>
    </section>
  );
}
