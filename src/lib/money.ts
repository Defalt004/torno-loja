// Formatação de dinheiro. O cálculo de preço é sempre do servidor (funções SQL);
// aqui só se mostra o que o servidor devolveu.
const fmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function brl(cents: number): string {
  return fmt.format(cents / 100).replace(/ /g, ' ');
}

/** Valor estimado de vitrine (o checkout recalcula no servidor). */
export function pixPrice(cents: number): number {
  return cents - Math.floor((cents * 500) / 10000);
}

export function maxInstallments(cents: number): number {
  return Math.max(1, Math.min(10, Math.floor(cents / 3000)));
}

export function installmentLine(cents: number): string {
  const n = maxInstallments(cents);
  return n > 1 ? `${n}x de ${brl(Math.ceil(cents / n))} sem juros` : 'à vista no cartão';
}
