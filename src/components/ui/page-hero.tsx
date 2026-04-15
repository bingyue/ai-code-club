type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(186,230,253,0.3),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(221,214,254,0.28),transparent_32%)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <p className="text-[13px] font-semibold uppercase tracking-[0.24em] text-indigo-700/90 md:text-sm">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
          {description}
        </p>
      </div>
    </section>
  );
}
