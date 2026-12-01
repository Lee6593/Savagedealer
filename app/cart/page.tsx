"use client";

import { useCart } from "@/components/CartProvider";
import Link from "next/link";

export default function CartPage() {
  // This pulls the items and functions from your CartProvider
  const { items, remove, clear } = useCart();

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Shopping Cart</h1>
      
      {items.length === 0 ? (
        <div>
          <p className="mb-4 text-gray-600">Your cart is currently empty.</p>
          <Link href="/" className="text-blue-500 underline mt-4 block">
            Go back to shop
          </Link>
        </div>
      ) : (
        <div>
          <ul className="space-y-4 mb-6">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between items-center border-b pb-2">
                <span>Product ID: <b>{item.id}</b></span>
                <span>Qty: {item.qty}</span>
                <button 
                  onClick={() => remove(item.id)} 
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <button 
            onClick={clear} 
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}
