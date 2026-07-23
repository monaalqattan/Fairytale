import { Star } from "lucide-react";

const quotes = [
  { name: "Priya S.", text: "Wet Moss smells exactly like the trail behind my house after rain." },
  { name: "Daniel K.", text: "Burns clean and slow — Hearth & Pine lasted almost two months." },
  { name: "Alia M.", text: "The jars are so pretty I keep them as planters after." },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-ink">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-4xl mb-12 text-center text-cream">
          From people who burn our candles
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <div key={q.name} className="rounded-xl p-6 border border-sage/40">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="text-ember fill-ember" />
                ))}
              </div>
              <p className="font-sans text-sm mb-4 leading-relaxed text-cream/80">{q.text}</p>
              <span className="font-sans text-xs font-bold text-ember">{q.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}