/**
 * Os dois currículos em PDF ficam em /public/curriculos.
 * Para atualizar, substitua o arquivo mantendo o mesmo nome.
 */

export type CurriculoId = "fullstack" | "suporte";

export type Curriculo = {
  id: CurriculoId;
  titulo: string;
  foco: string;
  destaques: string[];
  arquivo: string;
  nomeDownload: string;
};

export const curriculos: Curriculo[] = [
  {
    id: "fullstack",
    titulo: "Desenvolvedor Full Stack Júnior",
    foco: "Para vagas de desenvolvimento web, front-end ou full stack.",
    destaques: [
      "Projetos e stack em primeiro plano",
      "Integrações de pagamento e permissões",
      "Estágio em desenvolvimento de software",
    ],
    arquivo: "/curriculos/Pedro-Medeiros-Curriculo-FullStack.pdf",
    nomeDownload: "Pedro-Medeiros-Curriculo-FullStack.pdf",
  },
  {
    id: "suporte",
    titulo: "Suporte de TI Júnior",
    foco: "Para vagas de suporte técnico, service desk e infraestrutura.",
    destaques: [
      "Um ano de estágio em suporte de TI",
      "Chamados, AnyDesk, Active Directory e GPOs",
      "Hardware, cabos de rede e automação",
    ],
    arquivo: "/curriculos/Pedro-Medeiros-Curriculo-Suporte-TI.pdf",
    nomeDownload: "Pedro-Medeiros-Curriculo-Suporte-TI.pdf",
  },
];
