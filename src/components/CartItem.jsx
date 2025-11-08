import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();
  const [quantity, setQuantity] = useState(item.quantity);

  useEffect(() => {
    setQuantity(item.quantity);
  }, [item.quantity]);

  function handleChange(event) {
    const value = Number(event.target.value);
    if (!Number.isFinite(value)) return;
    const next = Math.max(1, Math.min(value, item.stock));
    setQuantity(next);
    updateQuantity(item.id, next);
  }

  function increment(delta) {
    const nextValue = Math.max(1, Math.min(quantity + delta, item.stock));
    setQuantity(nextValue);
    updateQuantity(item.id, nextValue);
  }

  return (
    <li className="flex gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-4">
      <img
        src={item.image}
        alt={item.title}
        className="h-20 w-20 rounded-2xl object-cover"
      />
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-semibold text-white">{item.title}</p>
            <p className="text-sm text-slate-400">${item.price.toFixed(2)}</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="text-sm text-slate-400 transition hover:text-red-300"
            aria-label={`Remove ${item.title} from cart`}
          >
            Remove
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => increment(-1)}
            className="grid h-8 w-8 place-items-center rounded-full border border-slate-700/60 text-lg text-white transition hover:border-sky-400"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <input
            type="number"
            min={1}
            max={item.stock}
            value={quantity}
            onChange={handleChange}
            className="w-16 rounded-xl border border-slate-700/60 bg-slate-950/60 px-2 py-1 text-center text-white"
            aria-label="Item quantity"
          />
          <button
            type="button"
            onClick={() => increment(1)}
            className="grid h-8 w-8 place-items-center rounded-full border border-slate-700/60 text-lg text-white transition hover:border-sky-400"
            aria-label="Increase quantity"
          >
            +
          </button>
          <p className="ml-auto text-xs text-slate-500">
            Max {item.stock} available
          </p>
        </div>
        <p className="text-sm text-slate-300">
          Subtotal: ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </li>
  );
}

export default CartItem;
