import { useEffect, useState } from "react";
import { Flame, Leaf, Menu, X, ArrowRight, Star } from "lucide-react";

/**
 * Ember & Moss — candle shop landing page
 * Built with Tailwind CSS. Custom palette added via tailwind.config (see bottom
 * of file for the config snippet) and used here as bg-ink / bg-cream / bg-ember / bg-sage.
 *
 *   ink    #081D16  — near-black forest green, dark surfaces + primary text
 *   cream  #E9D1C3  — warm parchment, light surfaces + text-on-dark
 *   ember  #ED9466  — flame accent, CTAs + highlights
 *   sage   #455D55  — muted moss, secondary text + borders
 *
 * Fonts: Fraunces (display serif, class `font-serif`) + Karla (body sans, class `font-sans`)
 */

const products = [
  { name: "Hearth & Pine", notes: "Cedar, black pine, smoked vanilla", burnHours: 45, price: "$32" },
  { name: "Wet Moss", notes: "Fig leaf, damp stone, green fern", burnHours: 38, price: "$28" },
  { name: "Amber Dusk", notes: "Cardamom, dried orange, sandalwood", burnHours: 52, price: "$34" },
  { name: "First Frost", notes: "Eucalyptus, white cedar, cold air", burnHours: 40, price: "$28" },
];

const maxBurn = Math.max(...products.map((p) => p.burnHours));

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Shop", "Scents", "About", "Journal"];
  return (
    <header className="sticky top-0 z-40 bg-ink border-b border-sage/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame size={20} className="text-ember" strokeWidth={1.75} />
          <span className="font-serif text-lg tracking-wide text-cream">Ember &amp; Moss</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href="#" className="font-sans text-sm text-cream/80 hover:text-cream transition-colors">
              {l}
            </a>
          ))}
          <button className="font-sans text-sm font-bold px-4 py-2 rounded-full bg-ember text-ink hover:opacity-90 transition-opacity">
            Shop now
          </button>
        </nav>
        <button className="md:hidden text-cream" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3">
          {links.map((l) => (
            <a key={l} href="#" className="font-sans text-sm text-cream">
              {l}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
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

function CandleGlow() {
  const [flicker, setFlicker] = useState(1);
  useEffect(() => {
    const id = setInterval(() => setFlicker(0.85 + Math.random() * 0.3), 220);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="relative flex justify-center items-end h-80">
      <div
        className="absolute w-[260px] h-[260px] rounded-full transition-opacity duration-200"
        style={{
          background: "radial-gradient(circle, rgba(237,148,102,0.4) 0%, rgba(237,148,102,0) 70%)",
          opacity: flicker,
        }}
      />
      <svg width="140" height="220" viewBox="0 0 140 220" className="relative">
        <rect x="30" y="60" width="80" height="150" rx="6" className="fill-cream" opacity="0.95" />
        <rect x="30" y="60" width="80" height="150" rx="6" fill="none" className="stroke-sage" strokeWidth="1" />
        <line x1="70" y1="60" x2="70" y2="40" className="stroke-ink" strokeWidth="2" />
        <ellipse
          cx="70"
          cy="26"
          rx={10 * flicker}
          ry={20 * flicker}
          className="fill-ember transition-all duration-200"
        />
        <ellipse cx="70" cy="30" rx={5 * flicker} ry={10 * flicker} fill="#FFDCA8" className="transition-all duration-200" />
      </svg>
    </div>
  );
}

function ScentPyramid() {
  const tiers = [
    { label: "Top notes", detail: "Bergamot, black pepper, fig leaf", width: "w-3/5" },
    { label: "Heart notes", detail: "Cedar, damp moss, black pine", width: "w-4/5" },
    { label: "Base notes", detail: "Smoked vanilla, sandalwood, amber", width: "w-full" },
  ];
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

function Products() {
  return (
    <section className="py-24 bg-ink">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-sans text-xs tracking-[0.2em] uppercase font-bold text-ember">
              The collection
            </span>
            <h2 className="font-serif text-3xl md:text-4xl mt-3 text-cream">Four scents, four moods.</h2>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.name} className="rounded-xl p-6 flex flex-col bg-sage/15 border border-sage/40">
              <div className="h-36 rounded-lg mb-5 flex items-center justify-center bg-cream">
                <Flame size={28} className="text-ember" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl mb-1 text-cream">{p.name}</h3>
              <p className="font-sans text-xs mb-4 text-cream/60">{p.notes}</p>
              <div className="mb-4">
                <div className="flex justify-between mb-1">
                  <span className="font-sans text-[11px] text-cream/60">Burn time</span>
                  <span className="font-sans text-[11px] font-bold text-ember">{p.burnHours}h</span>
                </div>
                <div className="h-1.5 rounded-full w-full bg-cream/10">
                  <div
                    className="h-1.5 rounded-full bg-ember"
                    style={{ width: `${(p.burnHours / maxBurn) * 100}%` }}
                  />
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <span className="font-serif text-lg text-cream">{p.price}</span>
                <button className="font-sans text-xs font-bold px-3 py-2 rounded-full bg-ember text-ink hover:opacity-90 transition-opacity">
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const items = ["100% soy wax", "Cotton wicks", "Reusable glass", "Hand-poured in small batches"];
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

function Testimonials() {
  const quotes = [
    { name: "Priya S.", text: "Wet Moss smells exactly like the trail behind my house after rain." },
    { name: "Daniel K.", text: "Burns clean and slow — Hearth & Pine lasted almost two months." },
    { name: "Alia M.", text: "The jars are so pretty I keep them as planters after." },
  ];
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

function Newsletter() {
  return (
    <section className="py-20 bg-ember">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-serif text-3xl md:text-4xl mb-4 text-ink">Get first pick of new scents.</h2>
        <p className="font-sans mb-8 text-ink/70">
          New batches drop monthly, in small quantities. We'll email you before they sell out.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="you@example.com"
            className="font-sans flex-1 px-4 py-3 rounded-full border border-ink bg-transparent text-sm outline-none text-ink placeholder:text-ink/50"
          />
          <button
            type="submit"
            className="font-sans font-bold px-6 py-3 rounded-full bg-ink text-cream hover:opacity-90 transition-opacity"
          >
            Notify me
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-ink border-t border-sage/30">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Flame size={16} className="text-ember" />
          <span className="font-serif text-sm text-cream">Ember &amp; Moss</span>
        </div>
        <p className="font-sans text-xs text-cream/50">
          © 2026 Ember &amp; Moss. Hand-poured somewhere with a lot of trees.
        </p>
        <div className="flex gap-5">
          {["Instagram", "Pinterest", "Contact"].map((l) => (
            <a key={l} href="#" className="font-sans text-xs text-cream/60 hover:text-cream">
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function EmberMossLanding() {
  return (
    <div className="bg-ink">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400&family=Karla:wght@400;700&display=swap');
      `}</style>
      <Navbar />
      <Hero />
      <ScentPyramid />
      <Products />
      <About />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}

/*
tailwind.config.js — add this so bg-ink / text-cream / bg-ember / text-sage etc. resolve:

module.exports = {
  theme: {
    extend: {
      colors: {
        ink: "#081D16",
        cream: "#E9D1C3",
        ember: "#ED9466",
        sage: "#455D55",
      },
      fontFamily: {
        serif: ["Fraunces", "serif"],
        sans: ["Karla", "sans-serif"],
      },
    },
  },
};
*/