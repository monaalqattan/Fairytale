export default function Newsletter() {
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