// Foto de produto responsiva: AVIF com WebP de reserva, 400/800/1200 px, proporção 1:1 fixa (sem CLS).
type Props = {
  base: string;            // ex.: /media/p/vaso-anfora/crua-a
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function Picture({ base, alt, sizes, priority = false, className }: Props) {
  const set = (ext: string) => [400, 800, 1200].map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`${base}-800.webp`}
        alt={alt}
        width={1200}
        height={1200}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        className={className}
        draggable={false}
      />
    </picture>
  );
}
