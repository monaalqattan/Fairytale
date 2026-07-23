import { useState } from "react";
import { Menu, X } from "lucide-react";
import {Button} from "@/components/ui/button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Shop", "Scents", "About"];

  return (
    <header className="sticky top-0 z-40 bg-ink border-b border-sage/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* <Flame size={20} className="text-ember" strokeWidth={1.75} /> */}
          <span className="font-serif text-lg tracking-wide text-cream">Fairytale</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href="#" className="font-sans text-sm text-cream/80 hover:text-cream transition-colors">
              {l}
            </a>
          ))}
          <Button className="font-sans text-sm font-bold px-4 py-2 rounded-full bg-ember text-ink hover:opacity-90 transition-opacity">
            Shop now
          </Button>
        </nav>
        <Button className="md:hidden text-cream" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </Button>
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