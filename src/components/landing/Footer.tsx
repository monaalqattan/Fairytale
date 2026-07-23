import { Flame } from "lucide-react";

export default function Footer() {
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