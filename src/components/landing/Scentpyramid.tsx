const tiers = [
  { label: "Top notes", detail: "Bergamot, black pepper, fig leaf", width: "w-3/5" },
  { label: "Heart notes", detail: "Cedar, damp moss, black pine", width: "w-4/5" },
  { label: "Base notes", detail: "Smoked vanilla, sandalwood, amber", width: "w-full" },
];

export default function ScentPyramid() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <span className="font-sans text-xs tracking-[0.2em] uppercase font-bold text-sage">
          How a scent unfolds
        </span>
        <h2 className="font-serif text-3xl md:text-4xl mt-3 mb-12 text-ink">
          Every candle is built in three layers.
        </h2>
        <div className="flex flex-col gap-4">
          {tiers.map((t) => (
            <div key={t.label} className="flex items-center gap-6">
              <div className={`h-14 rounded-md flex items-center px-5 shrink-0 max-w-full bg-ink ${t.width}`}>
                <span className="font-sans text-sm font-bold text-cream">{t.label}</span>
              </div>
              <span className="font-sans text-sm text-sage hidden sm:block">{t.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}