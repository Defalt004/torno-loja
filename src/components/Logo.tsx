// Marca provisória: a palavra TORNO com o perfil de um vaso no lugar do "O" final.
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`display inline-flex items-center gap-[2px] text-[26px] tracking-[0.12em] ${className ?? ''}`} aria-label="TORNO">
      <span aria-hidden="true">TORN</span>
      <svg aria-hidden="true" width="17" height="22" viewBox="0 0 34 44" className="-mb-[2px]">
        <path d="M11 43c-4-6-9-12-9-20S8 11 11 7c1-2 0-4-1-6h14c-1 2-2 4-1 6 3 4 9 8 9 16s-5 14-9 20z" fill="#c8643b" />
      </svg>
    </span>
  );
}
