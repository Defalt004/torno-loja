export const STATUS_LABEL: Record<string, string> = {
  pending_payment: 'Aguardando pagamento',
  paid: 'Pago · separando as peças',
  shipped: 'Enviado',
  delivered: 'Entregue',
  canceled: 'Cancelado',
  expired: 'Expirado (pagamento não chegou em 30 min)',
};
export const STATUS_TONE: Record<string, string> = {
  pending_payment: 'text-warn', paid: 'text-ok', shipped: 'text-ok', delivered: 'text-ok', canceled: 'text-danger', expired: 'text-muted',
};
