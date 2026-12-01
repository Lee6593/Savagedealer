import Link from "next/link";

export default function CartPage() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">Your Shopping Cart</h1>
      <p>Your cart is currently empty (or we need to add the logic here!).</p>
      <Link href="/" className="text-blue-500 underline mt-4 block">
        Go back to shop
      </Link>
    </div>
  );
}
