export type Shape = { profile: number[][]; height: number; hollow?: boolean; material?: 'ceramic' | 'glass' | 'wax' };
export type Glaze = { code: string; name: string; light: string; dark: string };
export type Variant = {
  id: string; sku: string; glaze_code: string; size_code: 'P' | 'M' | 'G' | 'U'; size_label: string;
  scale: number; price_cents: number; compare_at_cents: number | null; stock: number;
};
export type ProductImage = { key: string; alt: string; glaze_code: string | null; position: number };
export type Category = { id: number; slug: string; name: string; tagline: string; position: number };
export type Product = {
  id: string; slug: string; name: string; kicker: string; voice: string; description: string;
  material: string; care: string; shape: Shape; featured: boolean; created_at: string;
  category: Category; variants: Variant[]; images: ProductImage[];
  min_price_cents: number; glaze_codes: string[]; in_stock: boolean;
};
export type Catalog = { categories: Category[]; glazes: Record<string, Glaze>; products: Product[] };

export type QuoteLine = {
  variant_id: string; sku: string; slug: string; name: string; glaze: string; glaze_code: string;
  size: string; size_label: string; quantity: number; unit_price_cents: number; line_total_cents: number; stock: number;
};
export type Quote = {
  lines: QuoteLine[];
  issues: { variant_id: string; issue: 'unavailable' | 'insufficient_stock'; available: number }[];
  subtotal_cents: number; discount_cents: number;
  shipping: { code: string; name: string; cents: number; days_min: number; days_max: number };
  total_cents: number; payment: 'pix' | 'card'; installments: number; installment_cents: number;
  max_installments: number; card_total_cents: number; pix_total_cents: number;
};
