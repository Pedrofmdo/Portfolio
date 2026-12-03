/**
 * Certificados. Para adicionar um, copie o modelo abaixo para dentro da lista.
 *
 * {
 *   nome: "Nome do curso ou certificação",
 *   emissor: "Quem emitiu (ex.: Google, Cisco, Microsoft, Alura, Udemy)",
 *   emitidoEm: "07/2026",                 // deixe sem para "em andamento"
 *   status: "concluido",                  // ou "em-andamento"
 *   area: "dev",                          // "dev", "suporte" ou "geral"
 *   credencialUrl: "https://...",         // link de verificação, se houver
 *   credencialId: "ABC123",               // código da credencial, se houver
 * },
 *
 * Os em andamento aparecem com selo próprio e vão para o fim da lista.
 */

export type Certificado = {
  nome: string;
  emissor: string;
  emitidoEm?: string;
  status: "concluido" | "em-andamento";
  area: "dev" | "suporte" | "geral";
  credencialUrl?: string;
  credencialId?: string;
};

export const certificados: Certificado[] = [];
