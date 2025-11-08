import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "shop-app/cart";

function parseStoredCart(rawValue) {
  if (!rawValue) return [];
  try {
    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => typeof item.id === "string")
      .map((item) => ({
        ...item,
        quantity: Number.isFinite(item.quantity) ? item.quantity : 1,
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    if (typeof window === "undefined") return [];
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return parseStoredCart(stored);
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addItem = useCallback((product, requestedQuantity) => {
    setCart((previous) => {
      const quantity = Math.max(
        1,
        Math.min(requestedQuantity, product.stock ?? requestedQuantity),
      );
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        const nextQuantity = Math.min(existing.quantity + quantity, product.stock);
        return previous.map((item) =>
          item.id === product.id ? { ...item, quantity: nextQuantity } : item,
        );
      }

      return [
        ...previous,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          stock: product.stock,
          quantity,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    setCart((previous) =>
      previous.map((item) => {
        if (item.id !== productId) return item;
        const nextQuantity = Math.max(1, Math.min(quantity, item.stock));
        return { ...item, quantity: nextQuantity };
      }),
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setCart((previous) => previous.filter((item) => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const totals = useMemo(() => {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0,
    );
    return {
      itemCount,
      totalPrice,
    };
  }, [cart]);

  const value = useMemo(
    () => ({
      cart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      itemCount: totals.itemCount,
      totalPrice: totals.totalPrice,
    }),
    [
      cart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totals.itemCount,
      totals.totalPrice,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
