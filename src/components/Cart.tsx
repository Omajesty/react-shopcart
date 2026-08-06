import React from "react";
import type { Product } from "./Products";

export interface CartItem extends Product {
  qty: number;
}

interface CartProps {
  cart: CartItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

const Cart: React.FC<CartProps> = ({ cart, onRemove, onClear }) => {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold text-blue-950 mb-5">
        Cart {cart.length > 0 ? `(${totalItems})` : ""}
      </h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cart.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <span>• {item.name}</span>

                <button
                  onClick={() => onRemove(item.id)}
                  className="rounded-lg bg-blue-950 px-4 py-2 text-white hover:bg-blue-800"
                >
                  x
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-2xl">
            Total: ₦{totalPrice.toLocaleString()}
          </p>

          <button
            onClick={onClear}
            className="mt-6 rounded-lg bg-blue-950 px-5 py-2 text-white hover:bg-blue-800"
          >
            Clear
          </button>
        </>
      )}
    </section>
  );
};

export default Cart;