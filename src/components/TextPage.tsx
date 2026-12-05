export function TextPage({ kicker, title, children }: { kicker: string; title: string; children: React.ReactNode }) {
  return (
    <article className="wrap grid gap-10 py-14 md:grid-cols-[1fr_1.4fr] md:py-20">
      <div>
        <span className="kicker">{kicker}</span>
        <h1 className="display mt-3 text-[clamp(48px,6vw,92px)]">{title}</h1>
      </div>
      <div className="flex max-w-[68ch] flex-col gap-5 text-[16px] text-ink-2 [&_h2]:display [&_h2]:mt-4 [&_h2]:text-[30px] [&_h2]:text-ink">{children}</div>
    </article>
  );
}
