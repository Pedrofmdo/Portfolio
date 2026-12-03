/**
 * Ferramentas e tecnologias que já usei, agrupadas por área.
 * A ordem dos grupos muda conforme o perfil escolhido no topo da página.
 */

export type GrupoStack = {
  titulo: string;
  itens: string[];
  ordemDev: number;
  ordemSuporte: number;
};

export const grupos: GrupoStack[] = [
  {
    titulo: "Front-end",
    itens: ["Angular", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Framer Motion"],
    ordemDev: 1,
    ordemSuporte: 6,
  },
  {
    titulo: "Back-end e dados",
    itens: ["Go", "Node.js", "Nest.js", "APIs REST", "Python", "Streamlit", "PHP", "PostgreSQL", "MongoDB"],
    ordemDev: 2,
    ordemSuporte: 7,
  },
  {
    titulo: "Automação e integrações",
    itens: [
      "Google Apps Script",
      "Mercado Pago",
      "InfinitePay",
      "Kiwify",
      "Pix",
      "WhatsApp",
      "Notificações por e-mail e SMS",
      "Controle de permissões de acesso",
    ],
    ordemDev: 3,
    ordemSuporte: 4,
  },
  {
    titulo: "Ferramentas",
    itens: ["Git", "GitHub", "Docker", "Figma", "Notion", "Canva", "pytest"],
    ordemDev: 4,
    ordemSuporte: 5,
  },
  {
    titulo: "IA e nuvem",
    itens: ["Claude", "Gemini e outras IAs (uso diário há mais de 1 ano)", "Vercel", "Neon", "Supabase"],
    ordemDev: 5,
    ordemSuporte: 8,
  },
  {
    titulo: "Suporte técnico",
    itens: [
      "Atendimento ao usuário",
      "Gestão de chamados",
      "Suporte remoto (AnyDesk)",
      "Administração de e-mails e reset de senhas",
      "Ferramentas Google",
      "Equipamentos de som e audiovisual",
      "Telas interativas",
      "Documentação técnica",
    ],
    ordemDev: 6,
    ordemSuporte: 1,
  },
  {
    titulo: "Infraestrutura",
    itens: ["Active Directory: usuários, GPOs e domínio (noções)", "Máquinas virtuais (VMs)"],
    ordemDev: 7,
    ordemSuporte: 2,
  },
  {
    titulo: "Hardware e redes",
    itens: ["Montagem e manutenção de computadores", "Confecção de cabos de rede", "Redes (noções básicas)"],
    ordemDev: 8,
    ordemSuporte: 3,
  },
];
