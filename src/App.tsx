import { useState } from "react";
import "./App.css";
import Products from "./components/Products";
import type { Product } from "./components/Products";
import Cart from "./components/Cart";

const PRODUCTS: Product[] = [
  {
    id: "espresso",
    name: "Espresso",
    price: 1200,
  },
  {
    id: "latte",
    name: "Latte",
    price: 2000,
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    price: 2200,
  },
];

function App() {
  const [cart, setCart] = useState<({ qty: number } & Product)[]>([]);

  const handleAdd = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...current, { ...product, qty: 1 }];
    });
  };

  const handleRemove = (id: string) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const handleClear = () => setCart([]);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto rounded-2xl bg-white p-8 shadow">
        <h1 className="mb-8 text-3xl font-bold text-blue-950">
          Majestic Tea — the coffee shop
        </h1>

        <Products
          products={PRODUCTS}
          onAdd={handleAdd}
        />

        <Cart
          cart={cart}
          onRemove={handleRemove}
          onClear={handleClear}
        />
      </div>
    </main>
  );
}

export default App;