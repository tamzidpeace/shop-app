import { useState } from "react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const isOutOfStock = product.stock < 1;

  function handleChange(event) {
    const value = Number(event.target.value);
    if (!Number.isFinite(value)) return;
    const next = Math.max(0, Math.min(value, product.stock));
    setQuantity(next);
    if (next >= 1 && next <= product.stock) {
      setError("");
    }
  }

  function handleAdd(event) {
    event.preventDefault();
    if (isOutOfStock) {
      setError("This product is currently sold out.");
      return;
    }
    if (quantity < 1) {
      setError("Choose at least one item.");
      return;
    }
    if (quantity > product.stock) {
      setError("Quantity exceeds the available stock.");
      return;
    }
    addItem(product, quantity);
    setError("");
    setQuantity(1);
  }

  return (
    <article className="flex flex-col rounded-3xl border border-slate-800/80 bg-slate-900/70 shadow-2xl shadow-slate-950/40">
      <div className="relative h-56 overflow-hidden rounded-t-3xl">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />
        <span className="absolute right-4 top-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
          {product.stock} in stock
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
            Home & Living
          </p>
          <h3 className="mt-2 text-xl font-semibold text-white">
            {product.title}
          </h3>
          <p className="mt-2 text-sm text-slate-400">{product.description}</p>
        </div>
        <p className="text-2xl font-bold text-sky-300">
          ${product.price.toFixed(2)}
        </p>
        <form onSubmit={handleAdd} className="mt-auto space-y-3">
          <label className="text-sm text-slate-300">
            Quantity
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={handleChange}
              disabled={isOutOfStock}
              className="mt-1 w-full rounded-2xl border border-slate-700/70 bg-slate-950/50 px-4 py-2 text-base text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 disabled:opacity-50"
            />
          </label>
          {isOutOfStock && (
            <p className="text-sm text-slate-400">
              We will restock soon—check back later.
            </p>
          )}
          {error && <p className="text-sm text-red-300">{error}</p>}
          <button
            type="submit"
            disabled={isOutOfStock}
            className="w-full rounded-2xl bg-sky-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isOutOfStock ? "Sold out" : "Add to Cart"}
          </button>
        </form>
      </div>
    </article>
  );
}

export default ProductCard;
