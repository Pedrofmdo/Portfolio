/** "MM/AAAA" -> número de meses absoluto. */
function mesesDe(data: string) {
  const [mes, ano] = data.split("/").map(Number);
  return ano * 12 + (mes - 1);
}

/** Meses entre duas datas "MM/AAAA" (10/2025 a 10/2026 = 12). */
export function mesesEntre(inicio: string, fim: string) {
  return mesesDe(fim) - mesesDe(inicio);
}

/** 6 -> "6 meses", 12 -> "1 ano", 18 -> "1 ano e 6 meses". */
export function duracao(meses: number) {
  const anos = Math.floor(meses / 12);
  const resto = meses % 12;
  const partes: string[] = [];
  if (anos) partes.push(anos === 1 ? "1 ano" : `${anos} anos`);
  if (resto) partes.push(resto === 1 ? "1 mês" : `${resto} meses`);
  return partes.join(" e ") || "menos de 1 mês";
}

export function plural(n: number, um: string, varios: string) {
  return `${n} ${n === 1 ? um : varios}`;
}
