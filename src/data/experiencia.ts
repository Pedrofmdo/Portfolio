/**
 * Experiência profissional, da mais recente para a mais antiga.
 * `tarefasDev` e `tarefasSuporte` mostram versões diferentes da mesma
 * experiência conforme o perfil escolhido no topo da página.
 */

export type Experiencia = {
  cargo: string;
  empresa: string;
  empresaDetalhe?: string;
  inicio: string;
  fim: string;
  tarefasDev: string[];
  tarefasSuporte: string[];
};

export const experiencias: Experiencia[] = [
  {
    cargo: "Estagiário de TI",
    empresa: "Colégio Vila",
    empresaDetalhe: "SEDUP – Sociedade Educacional da Paraíba",
    inicio: "10/2025",
    fim: "10/2026",
    tarefasDev: [
      "Desenvolvimento de scripts em Google Apps Script para automatizar rotinas e resolver problemas recorrentes.",
      "Suporte aos usuários, abertura e gestão de chamados e suporte remoto via AnyDesk.",
      "Administração de contas de e-mail e reset de senhas; auxílio no uso das ferramentas Google.",
      "Distribuição e manutenção de equipamentos (som, telas interativas), documentação de ativos e auxílio na criação de usuários e GPOs no Active Directory.",
    ],
    tarefasSuporte: [
      "Suporte aos usuários e resolução de problemas do dia a dia, com abertura e gestão de chamados.",
      "Suporte remoto via AnyDesk e uso de máquinas virtuais (VMs).",
      "Administração de contas de e-mail e reset de senhas; auxílio na utilização das ferramentas Google.",
      "Gestão e distribuição de equipamentos entre salas; auxílio com equipamentos de som e telas interativas usadas por alunos e usuários.",
      "Auxílio na criação de usuários e GPOs em domínio personalizado (Active Directory) para os computadores da instituição.",
      "Manutenção de equipamentos e confecção de cabos de rede.",
      "Documentação de equipamentos e de informações técnicas.",
      "Automação de rotinas e criação de pequenos sistemas com Google Apps Script.",
    ],
  },
  {
    cargo: "Estagiário de Desenvolvimento de Software",
    empresa: "Software New Tecnologia",
    inicio: "02/2025",
    fim: "08/2025",
    tarefasDev: [
      "Criação de sistemas e desenvolvimento de funcionalidades novas.",
      "Criação de telas e interfaces dos sistemas.",
      "Versionamento de código com Git e criação de commits.",
    ],
    tarefasSuporte: [
      "Criação de sistemas e desenvolvimento de funcionalidades novas.",
      "Criação de telas e interfaces dos sistemas.",
      "Versionamento de código com Git e criação de commits.",
    ],
  },
];

export const formacao = {
  curso: "Bacharelado em Ciência da Computação",
  instituicao: "UNIPÊ – Centro Universitário de João Pessoa",
  situacao: "Em andamento",
  detalhe: "Cursando o 7º período.",
};
