'use client';
// Sacola no navegador: guarda só variante, quantidade e dados de exibição.
// Preço e estoque NUNCA saem daqui: a sacola pede a cotação ao servidor (/api/cotacao).
import { useSyncExternalStore } from 'react';

export type CartItem = {
  variant_id: string;
  quantity: number;
  slug: string;
  name: string;
  label: string;
  image: string;
};

const KEY = 'torno.sacola.v1';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
let items: CartItem[] = [];
let loaded = false;
let open = false;
const listeners = new Set<() => void>();

function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((i): i is CartItem => !!i && typeof i === 'object' && UUID.test(String((i as CartItem).variant_id)))
    .slice(0, 30)
    .map((i) => ({
      variant_id: String(i.variant_id),
      quantity: Math.max(1, Math.min(10, Math.floor(Number(i.quantity) || 1))),
      slug: String(i.slug ?? '').slice(0, 80),
      name: String(i.name ?? '').slice(0, 80),
      label: String(i.label ?? '').slice(0, 80),
      image: String(i.image ?? '').startsWith('/media/') ? String(i.image) : '',
    }));
}

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try { items = sanitize(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { items = []; }
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) { try { items = sanitize(JSON.parse(e.newValue || '[]')); } catch { items = []; } emit(); }
  });
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* modo privado */ } }
function emit() { snapshot = { items, open }; listeners.forEach((l) => l()); }

let snapshot = { items, open };
const empty = { items: [] as CartItem[], open: false };

export const cart = {
  subscribe(l: () => void) { load(); listeners.add(l); return () => listeners.delete(l); },
  get() { load(); return snapshot; },
  add(item: CartItem) {
    load();
    const found = items.find((i) => i.variant_id === item.variant_id);
    items = found
      ? items.map((i) => (i.variant_id === item.variant_id ? { ...i, quantity: Math.min(10, i.quantity + item.quantity) } : i))
      : [...items, { ...item, quantity: Math.min(10, item.quantity) }];
    save(); open = true; emit();
  },
  setQty(id: string, q: number) {
    items = q <= 0 ? items.filter((i) => i.variant_id !== id) : items.map((i) => (i.variant_id === id ? { ...i, quantity: Math.min(10, q) } : i));
    save(); emit();
  },
  remove(id: string) { items = items.filter((i) => i.variant_id !== id); save(); emit(); },
  clear() { items = []; save(); emit(); },
  setOpen(v: boolean) { open = v; emit(); },
};

export function useCart() {
  return useSyncExternalStore(cart.subscribe, cart.get, () => empty);
}
export const cartCount = (list: CartItem[]) => list.reduce((s, i) => s + i.quantity, 0);
