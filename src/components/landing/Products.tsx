import { products } from "../../data/Data";
import ProductCard from "./Productcard";

export default function Products() {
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
            <ProductCard key={p.name} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}