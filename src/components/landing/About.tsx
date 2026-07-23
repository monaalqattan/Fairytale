import { Leaf } from "lucide-react";

const items = ["100% soy wax", "Cotton wicks", "Reusable glass", "Hand-poured in small batches"];

export default function About() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="font-sans text-xs tracking-[0.2em] uppercase font-bold text-sage">What goes in</span>
          <h2 className="font-serif text-3xl md:text-4xl mt-3 mb-6 text-ink">
            Simple ingredients, slower burn.
          </h2>
          <p className="font-sans leading-relaxed mb-6 text-sage">
            We keep the ingredient list short on purpose. Soy wax burns cleaner
            and longer than paraffin, cotton wicks don't smoke, and the jars
            are made to be washed out and used again.
          </p>
          <ul className="grid grid-cols-2 gap-3">
            {items.map((i) => (
              <li key={i} className="flex items-center gap-2">
                <Leaf size={14} className="text-ember" />
                <span className="font-sans text-sm text-ink">{i}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl p-10 flex flex-col justify-center bg-ink">
          <p className="font-serif italic text-2xl leading-snug text-cream">
            "We don't chase trends. We chase the smell of rain on cedar bark."
          </p>
          <span className="font-sans text-sm mt-4 text-ember">— Founder, Ember &amp; Moss</span>
        </div>
      </div>
    </section>
  );
}