/**
 * Projetos. A ordem de exibição muda conforme o perfil escolhido
 * no topo da página (`ordemDev` e `ordemSuporte`, menor aparece primeiro).
 *
 * `destaques` descreve o projeto. Quando o trabalho foi em equipe,
 * `minhaParte` diz o que foi feito por mim.
 */

export type StatusProjeto = "no-ar" | "desativado";

export type Projeto = {
  titulo: string;
  ano?: string;
  contexto: string;
  equipe?: string;
  status?: StatusProjeto;
  resumo: string;
  minhaParte?: string;
  destaques: string[];
  resultado?: string;
  stack: string[];
  links: { codigo?: string; site?: string };
  ordemDev: number;
  ordemSuporte: number;
};

export const projetos: Projeto[] = [
  {
    titulo: "HealthSearch",
    ano: "2026",
    contexto: "Acadêmico · UNIPÊ",
    equipe: "Equipe de 3",
    resumo:
      "Motor de busca para protocolos clínicos. Junta a busca por palavra exata (Okapi BM25), boa para códigos como CÓD-ECG-12D, com a busca semântica por embeddings, boa para sinônimos como “ataque cardíaco” e “síndrome coronariana”, e funde os dois rankings com Reciprocal Rank Fusion.",
    destaques: [
      "Pré-processamento em português: normalização, tokenização e remoção de stopwords.",
      "Interface em Streamlit com ajuste ao vivo de k₁, b e α e matriz comparando os três motores.",
      "Re-ranking do top 3 com Cross-Encoder e 23 testes automatizados com pytest.",
    ],
    resultado:
      "Em 10 consultas com gabarito, o híbrido chegou a nDCG@3 de 0,962 (BM25 sozinho: 0,779) e acertou o 1º lugar em todas.",
    stack: ["Python", "Streamlit", "rank_bm25", "sentence-transformers", "pytest"],
    links: { codigo: "https://github.com/Pedrofmdo/healthsearch" },
    ordemDev: 1,
    ordemSuporte: 4,
  },
  {
    titulo: "Bilheteria concorrente",
    ano: "2026",
    contexto: "Acadêmico · UNIPÊ",
    equipe: "Dupla",
    resumo:
      "Serviço de venda de ingressos em Node.js que não deixa duas pessoas comprarem a mesma poltrona, mesmo com centenas de pedidos chegando ao mesmo tempo.",
    minhaParte:
      "Cálculo de preço em estilo funcional, domínio orientado a objetos, a lógica de venda concorrente, o servidor e o benchmark.",
    destaques: [
      "Poltronas reservadas antes do await do pagamento, num trecho que nenhum outro pedido interrompe.",
      "Pagamento com tempo limite (Promise.race): se a cobrança falha, as poltronas voltam para a venda.",
      "Erros de negócio como hierarquia de classes, cada um com o próprio status HTTP.",
    ],
    resultado:
      "200 pedidos simultâneos, dois por poltrona, resolvidos em cerca de 233 ms sem nenhuma poltrona vendida duas vezes.",
    stack: ["TypeScript", "Node.js"],
    links: { codigo: "https://github.com/Pedrofmdo/bilheteria-projeto-final" },
    ordemDev: 2,
    ordemSuporte: 5,
  },
  {
    titulo: "Hamburgada da Cruz",
    ano: "2026",
    contexto: "Cliente · João Pessoa",
    status: "no-ar",
    resumo:
      "Site de pedidos para uma hamburgueria artesanal: cardápio, carrinho, pagamento via Pix integrado à API do Mercado Pago e pedido enviado já organizado para o WhatsApp.",
    destaques: [
      "JavaScript puro, sem framework, para carregar rápido no celular.",
      "Carrinho com cálculo de total e mensagem do pedido montada automaticamente.",
      "Pagamento via Pix pela API do Mercado Pago.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Mercado Pago"],
    links: {
      site: "https://hamburgada-da-cruz.vercel.app",
      codigo: "https://github.com/Pedrofmdo/hamburgada-da-cruz",
    },
    ordemDev: 3,
    ordemSuporte: 2,
  },
  {
    titulo: "Painel de Atendimento Clínico",
    contexto: "Sistema de chamados",
    resumo:
      "Plataforma para centralizar os chamados de uma equipe de atendimento, que antes chegavam por telefone, e-mail e planilhas.",
    destaques: [
      "API em Go com banco relacional PostgreSQL.",
      "Painel em Angular com filtros por prioridade, fila e responsável.",
      "Histórico de cada chamado com anexos e dashboards de indicadores de atendimento.",
    ],
    stack: ["Angular", "Go", "PostgreSQL"],
    links: {},
    ordemDev: 4,
    ordemSuporte: 1,
  },
  {
    titulo: "Sistema de Agendamento",
    contexto: "Sistema web",
    status: "no-ar",
    resumo:
      "Agendamento com calendário interativo, regras de disponibilidade e links de agendamento compartilháveis por URL e QR Code.",
    destaques: [
      "Controle de permissões entre perfis de usuário.",
      "Notificações automáticas por e-mail e SMS.",
      "Cancelamento com reagendamento dos horários liberados.",
    ],
    stack: ["React", "TypeScript", "MongoDB"],
    links: { site: "https://scheduler-two-swart.vercel.app" },
    ordemDev: 5,
    ordemSuporte: 3,
  },
  {
    titulo: "Doce Mimo",
    ano: "2026",
    contexto: "Cliente",
    status: "desativado",
    resumo:
      "Vitrine digital para uma marca de brownies: catálogo de sabores em carrossel, galeria de fotos e pedido de cada sabor direto no WhatsApp.",
    destaques: [
      "Carrossel com Embla, cada sabor com preço, descrição e botão que abre o WhatsApp com o item.",
      "Transições e animações com Framer Motion.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    links: { codigo: "https://github.com/Pedrofmdo/Doce-Mimo-web" },
    ordemDev: 6,
    ordemSuporte: 6,
  },
];
