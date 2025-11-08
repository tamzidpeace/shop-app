import ProductCard from "./ProductCard";

function ProductGrid({ products, isLoading, error, onRetry }) {
  if (isLoading) {
    return (
      <section aria-live="polite">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-3xl border border-slate-800/70 bg-slate-900/40"
            />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-3xl border border-red-500/30 bg-red-500/10 p-8 text-center text-red-100">
        <p>{error}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 rounded-full border border-red-200/40 px-6 py-2 text-sm font-semibold text-white transition hover:bg-red-200/10"
          >
            Try again
          </button>
        )}
      </section>
    );
  }

  if (!products.length) {
    return (
      <section className="rounded-3xl border border-slate-800/70 bg-slate-900/50 p-8 text-center text-slate-300">
        <p>Products will appear here once they are available.</p>
      </section>
    );
  }

  return (
    <section aria-live="polite">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductGrid;
