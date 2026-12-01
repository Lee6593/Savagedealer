"use client";

import { useCart } from "@/components/CartProvider";

export default function AddToCart({ product }: { product: any }) {
  const { add } = useCart();
  return (
    <button 
      onClick={() => add(product)} 
      className="bg-black text-white px-6 py-2 rounded mt-4"
    >
      Add to Bag
    </button>
  );
}
