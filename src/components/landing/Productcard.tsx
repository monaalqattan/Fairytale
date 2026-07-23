import { Flame } from "lucide-react";
import type { Product } from "../../data/Data";
import { maxBurn } from "../../data/Data";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-xl p-6 flex flex-col bg-sage/15 border border-sage/40">
      <div className="h-36 rounded-lg mb-5 flex items-center justify-center bg-cream">
        <Flame size={28} className="text-ember" strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-xl mb-1 text-cream">{product.name}</h3>
      <p className="font-sans text-xs mb-4 text-cream/60">{product.notes}</p>
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="font-sans text-[11px] text-cream/60">Burn time</span>
          <span className="font-sans text-[11px] font-bold text-ember">{product.burnHours}h</span>
        </div>
        <div className="h-1.5 rounded-full w-full bg-cream/10">
          <div
            className="h-1.5 rounded-full bg-ember"
            style={{ width: `${(product.burnHours / maxBurn) * 100}%` }}
          />
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <span className="font-serif text-lg text-cream">{product.price}</span>
        <button className="font-sans text-xs font-bold px-3 py-2 rounded-full bg-ember text-ink hover:opacity-90 transition-opacity">
          Add
        </button>
      </div>
    </div>
  );
}