import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import { useCart } from "../context/CartContext";

function CartPanel({ isOpen, onClose }) {
  const { cart, itemCount, totalPrice, clearCart } = useCart();

  return (
    <>
      <div
        aria-hidden="true"
        className={`fixed inset-0 bg-slate-950/70 transition-opacity ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        aria-label="Shopping cart"
        aria-live="polite"
        className={`fixed inset-y-0 right-0 w-full max-w-md transform border-l border-slate-800/60 bg-slate-950/95 p-6 text-slate-100 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500">
              Cart
            </p>
            <h2 className="text-2xl font-semibold text-white">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-700/70 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400 hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="mt-6 flex h-[75vh] flex-col gap-4">
          <div className="flex-1 overflow-y-auto pr-2">
            {!cart.length && (
              <p className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 text-sm text-slate-400">
                Your bag is empty. Add products to see them here—items persist in
                local storage so you can come back later.
              </p>
            )}
            {cart.length > 0 && (
              <ul className="flex flex-col gap-4">
                {cart.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </ul>
            )}
          </div>
          <CartSummary
            itemCount={itemCount}
            totalPrice={totalPrice}
            onClear={clearCart}
          />
        </div>
      </aside>
    </>
  );
}

export default CartPanel;
