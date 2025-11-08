import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import CartPanel from "./components/CartPanel";
import { CartProvider } from "./context/CartContext";

function Storefront() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch("/products.json");
      if (!response.ok) {
        throw new Error("Unable to load products right now. Please retry.");
      }
      const data = await response.json();
      const sanitized = (Array.isArray(data) ? data : []).map((product) => ({
        id: product.id,
        title: product.title,
        price: Number(product.price),
        stock: Number(product.stock) || 0,
        image: product.image,
        description: product.description,
      }));
      setProducts(sanitized);
    } catch (fetchError) {
      setProducts([]);
      setError(
        fetchError.message ||
          "Something went wrong while fetching products. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <Header onOpenCart={() => setIsCartOpen(true)} />
        <main className="mt-10 flex-1">
          <ProductGrid
            products={products}
            isLoading={isLoading}
            error={error}
            onRetry={fetchProducts}
          />
        </main>
        <footer className="mt-16 text-center text-sm text-slate-500">
          Built with React 19, the Context API, and Tailwind CSS.
        </footer>
      </div>
      <CartPanel isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  );
}

export default App;
