"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
  const { items, remove, clear } = useCart();
  const [loading, setLoading] = useState(false);

  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url; // Send user to Stripe payment page
      } else {
        alert("Checkout failed: " + (data.error || "Unknown error"));
        setLoading(false);
      }
    } catch (err) {
      alert("Something went wrong.");
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="p-10 max-w-4xl mx-auto min-h-[60vh]">
        <h1 className="text-3xl font-bold mb-6">Your Bag</h1>
        <p className="mb-4 text-gray-600">Your bag is currently empty.</p>
        <Link href="/" className="text-blue-600 underline">Go back to shop</Link>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-4xl mx-auto min-h-[60vh]">
      <h1 className="text-3xl font-bold mb-6">Your Bag</h1>
      
      <ul className="space-y-4 mb-8">
        {items.map((item) => (
          <li key={item.product.id} className="flex items-center gap-4 border-b pb-4">
            {item.product.image && (
              <div className="w-20 h-20 relative overflow-hidden rounded bg-gray-100 flex-shrink-0">
                <Image 
                  src={item.product.image} 
                  alt={item.product.name} 
                  fill 
                  className="object-cover" 
                />
              </div>
            )}
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{item.product.name}</h3>
              <p className="text-gray-600">${(item.product.price / 100).toFixed(2)}</p>
              <p className="text-sm text-gray-500">Qty: {item.qty}</p>
            </div>
            <button 
              onClick={() => remove(item.product.id)} 
              className="text-red-500 text-sm hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t pt-6">
        <button onClick={clear} className="text-gray-500 hover:text-black underline text-sm">
          Clear Cart
        </button>
        <div className="text-right">
          <p className="text-2xl font-bold mb-4">Total: ${(total / 100).toFixed(2)}</p>
          <button
            onClick={handleCheckout}
            disabled={loading}
            className="bg-black text-white px-8 py-3 rounded-lg font-semibold disabled:opacity-50 transition hover:bg-gray-800"
          >
            {loading ? "Redirecting to Stripe..." : "Proceed to Checkout"}
          </button>
        </div>
      </div>
    </div>
  );
}
