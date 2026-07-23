import { ArrowRight } from "lucide-react";
import CandleGlow from "./Candleglow";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="font-sans text-xs tracking-[0.2em] uppercase font-bold text-ember">
            Hand-poured, small batch
          </span>
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] mt-4 mb-6 text-cream">
            Bring the
            <br />
            forest floor
            <br />
            <span className="text-ember italic">indoors.</span>
          </h1>
          <p className="font-sans text-base max-w-sm mb-8 leading-relaxed text-cream/70">
            Soy wax candles poured in small batches, scented after long walks
            through pine woods and damp undergrowth. No parabens, no shortcuts.
          </p>
          <div className="flex items-center gap-4">
            <button className="font-sans font-bold px-6 py-3 rounded-full bg-ember text-ink flex items-center gap-2 hover:opacity-90 transition-opacity">
              Shop the collection <ArrowRight size={16} />
            </button>
            <a href="#" className="font-sans text-sm text-cream/80 underline underline-offset-4 hover:text-cream">
              Our story
            </a>
          </div>
        </div>
        <CandleGlow />
      </div>
    </section>
  );
}