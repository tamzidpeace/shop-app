import { useCart } from "../context/CartContext";

function Header({ onOpenCart }) {
  const { itemCount } = useCart();

  return (
    <header className="flex flex-col gap-6 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 shadow-2xl shadow-slate-950/50 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Curated objects
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
          Lumen Supply Co.
        </h1>
        <p className="mt-2 max-w-xl text-base text-slate-300">
          Discover daily essentials crafted by independent makers. Add what you
          love to your cart and keep shopping—your picks stay saved thanks to
          local storage.
        </p>
      </div>
      <button
        type="button"
        onClick={onOpenCart}
        className="relative inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
      >
        View cart
        <span className="rounded-xl bg-slate-950/70 px-3 py-1 text-sm text-slate-100">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </button>
    </header>
  );
}

export default Header;
