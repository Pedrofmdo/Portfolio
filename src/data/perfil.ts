/**
 * Dados pessoais e de contato. Tudo o que aparece no topo da página,
 * no rodapé e na seção de contato sai daqui.
 */

export type Perfil = "dev" | "suporte";

export const pessoa = {
  nome: "Pedro Jorge Fernandes Medeiros",
  nomeCurto: "Pedro J. F. Medeiros",
  cidade: "João Pessoa – PB",
  curso: "Ciência da Computação",
  periodo: "7º período",
  instituicao: "UNIPÊ",
  foto: "/img/pedro.webp",
  fotoFallback: "/img/pedro.jpg",
};

export const contato = {
  email: "pedrofmdo4444@gmail.com",
  telefone: "(83) 99869-0186",
  whatsapp: "https://wa.me/5583998690186",
  linkedin: "https://www.linkedin.com/in/pedrooliver4444/",
  linkedinLabel: "linkedin.com/in/pedrooliver4444",
  github: "https://github.com/Pedrofmdo",
  githubLabel: "github.com/Pedrofmdo",
};

/** Textos que mudam conforme o perfil escolhido no topo da página. */
export const porPerfil: Record<
  Perfil,
  { rotulo: string; cargo: string; resumo: string; curriculo: string }
> = {
  dev: {
    rotulo: "Desenvolvimento",
    cargo: "Desenvolvedor Full Stack Júnior",
    resumo:
      "Construo aplicações web de ponta a ponta: interfaces em Angular, React e Next.js com TypeScript, APIs em Go e Node.js, dados em PostgreSQL e MongoDB. Tenho sites no ar para clientes reais, integrações com APIs de pagamento e 6 meses de estágio em desenvolvimento.",
    curriculo: "fullstack",
  },
  suporte: {
    rotulo: "Suporte de TI",
    cargo: "Suporte de TI Júnior",
    resumo:
      "Um ano de estágio em suporte de TI numa escola: atendimento a usuários, gestão de chamados, suporte remoto, contas de e-mail, Active Directory e manutenção de equipamentos. Quando um problema se repete, escrevo um script em Google Apps Script para ele não voltar.",
    curriculo: "suporte",
  },
};
