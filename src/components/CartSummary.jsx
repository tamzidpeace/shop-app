function CartSummary({ itemCount, totalPrice, onClear }) {
  const hasItems = itemCount > 0;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>Items</span>
        <span>{itemCount}</span>
      </div>
      <div className="flex items-center justify-between text-lg font-semibold text-white">
        <span>Total</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
      <button
        type="button"
        disabled={!hasItems}
        className="w-full rounded-2xl bg-sky-400 px-4 py-2 font-semibold text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Checkout (demo)
      </button>
      <button
        type="button"
        onClick={onClear}
        disabled={!hasItems}
        className="w-full rounded-2xl border border-slate-700/70 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-red-300 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Clear cart
      </button>
      <p className="text-xs text-slate-500">
        Totals update instantly thanks to <code>useMemo</code> in the cart
        context.
      </p>
    </div>
  );
}

export default CartSummary;
