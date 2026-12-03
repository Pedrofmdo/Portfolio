import { certificados, type Certificado } from "@/data/certificados";
import { contato } from "@/data/perfil";
import { SectionHead } from "./SectionHead";
import { IconArrowUpRight } from "./Icons";
import { plural } from "./util";

const nomeArea: Record<Certificado["area"], string> = {
  dev: "Desenvolvimento",
  suporte: "Suporte e infraestrutura",
  geral: "Geral",
};

/** "07/2026" -> número para ordenar do mais recente ao mais antigo. */
function chave(c: Certificado) {
  if (!c.emitidoEm) return -1;
  const [m, a] = c.emitidoEm.split("/").map(Number);
  return a * 12 + m;
}

export function Certificados() {
  const concluidos = certificados.filter((c) => c.status === "concluido").sort((a, b) => chave(b) - chave(a));
  const andamento = certificados.filter((c) => c.status === "em-andamento");
  const lista = [...concluidos, ...andamento];

  const dado =
    lista.length === 0
      ? "Em atualização"
      : [
          concluidos.length ? plural(concluidos.length, "concluído", "concluídos") : null,
          andamento.length ? `${andamento.length} em andamento` : null,
        ]
          .filter(Boolean)
          .join(" · ");

  return (
    <section id="certificados" className="section container">
      <SectionHead titulo="Certificados" dado={dado}>
        Cursos e certificações concluídos ou em andamento, com link de verificação quando o emissor oferece.
      </SectionHead>

      {lista.length === 0 ? (
        <div className="cert-vazio">
          <p>
            Estou cursando certificações agora. Elas entram nesta lista assim que forem emitidas, cada uma com o link
            de verificação.
          </p>
          <a className="link-seta" href={`${contato.linkedin}details/certifications/`} target="_blank" rel="noopener noreferrer">
            Ver certificados no LinkedIn <IconArrowUpRight width={15} height={15} />
          </a>
        </div>
      ) : (
        <ul className="cert-grid">
          {lista.map((c) => (
            <li key={c.nome + c.emissor} className="cert" data-status={c.status}>
              <p className="cert-emissor">{c.emissor}</p>
              <h3>{c.nome}</h3>
              <p className="cert-info">
                {c.status === "em-andamento" ? (
                  <span className="status status-andamento">Em andamento</span>
                ) : (
                  <span>Emitido em {c.emitidoEm}</span>
                )}
                <span>{nomeArea[c.area]}</span>
              </p>
              {c.credencialId ? <p className="cert-id">ID {c.credencialId}</p> : null}
              {c.credencialUrl ? (
                <a className="link-seta" href={c.credencialUrl} target="_blank" rel="noopener noreferrer">
                  Verificar credencial <IconArrowUpRight width={15} height={15} />
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
