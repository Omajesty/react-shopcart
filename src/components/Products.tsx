import React from "react";

export interface Product {
  id: string;
  name: string;
  price: number;
}

interface ProductsProps {
  products: Product[];
  onAdd: (product: Product) => void;
}

const Products: React.FC<ProductsProps> = ({ products, onAdd }) => {
  return (
    <section>
      <h2 className="text-2xl font-bold text-blue-950 mb-4">Menu</h2>

      <ul className="space-y-2 mb-6">
        {products.map((product) => (
          <li key={product.id}>
            • {product.name} — ₦{product.price.toLocaleString()}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        {products.map((product) => (
          <button
            key={product.id}
            onClick={() => onAdd(product)}
            className="rounded-lg bg-blue-950 px-5 py-2 text-white hover:bg-blue-800"
          >
            Add {product.name}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Products;