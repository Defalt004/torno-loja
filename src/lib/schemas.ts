import { z } from 'zod';

// .strict(): campo extra no corpo (ex.: price_cents, role, status) derruba a requisição (mass assignment).
export const cartItems = z.array(z.object({ variant_id: z.uuid(), quantity: z.number().int().min(1).max(10) }).strict()).min(1).max(30);

export const quoteBody = z.object({
  items: cartItems,
  shipping: z.enum(['retirada', 'normal', 'expressa']).default('normal'),
  payment: z.enum(['pix', 'card']).default('pix'),
  installments: z.number().int().min(1).max(10).default(1),
}).strict();

const text = (min: number, max: number) => z.string().trim().min(min).max(max).refine((s) => !/[<>{}]/.test(s), 'caracteres não permitidos');

export const address = z.object({
  name: text(3, 120),
  cep: z.string().regex(/^\d{5}-?\d{3}$/),
  street: text(2, 160),
  number: text(1, 12),
  complement: z.string().trim().max(80).refine((s) => !/[<>{}]/.test(s)).default(''),
  district: text(2, 80),
  city: text(2, 80),
  state: z.enum(['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO']),
}).strict();

export const checkoutBody = z.object({
  items: cartItems,
  shipping: z.enum(['retirada', 'normal', 'expressa']),
  payment: z.enum(['pix', 'card']),
  installments: z.number().int().min(1).max(10),
  address,
  idempotency_key: z.uuid(),
}).strict();

export const webhookEvent = z.object({
  id: z.string().regex(/^evt_[A-Za-z0-9_-]{8,64}$/),
  type: z.enum(['payment.approved', 'payment.declined']),
  data: z.object({ payment_id: z.string().regex(/^pay_[A-Za-z0-9_-]{8,64}$/), amount_cents: z.number().int().positive(), merchant_ref: z.uuid() }),
  created: z.number().int(),
});
