import { grupos } from "@/data/stack";
import type { Perfil } from "@/data/perfil";
import { SectionHead } from "./SectionHead";

function ordenar(perfil: Perfil) {
  return [...grupos].sort((a, b) =>
    perfil === "dev" ? a.ordemDev - b.ordemDev : a.ordemSuporte - b.ordemSuporte,
  );
}

export function Tecnologias() {
  const total = grupos.reduce((s, g) => s + g.itens.length, 0);

  return (
    <section id="tecnologias" className="section container">
      <SectionHead titulo="Tecnologias e ferramentas" dado={`${total} itens em ${grupos.length} áreas`}>
        O que já usei em estágio, na faculdade ou em projeto. A ordem das áreas acompanha o perfil escolhido no topo.
      </SectionHead>

      {(["dev", "suporte"] as Perfil[]).map((perfil) => (
        <div key={perfil} data-lens={perfil} className="stack-grid">
          {ordenar(perfil).map((g) => (
            <div key={g.titulo} className="stack-grupo">
              <h3>{g.titulo}</h3>
              <ul>
                {g.itens.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
