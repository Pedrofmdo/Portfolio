import Link from "next/link";
import { contato, pessoa } from "@/data/perfil";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {pessoa.nome}
        </p>
        <nav aria-label="Rodapé" className="footer-links">
          <Link href="/curriculos">Currículos</Link>
          <Link href="/loja">
            Loja <span className="tag-soon">em breve</span>
          </Link>
          <a href={contato.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={contato.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
