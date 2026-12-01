import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

type CheckoutItem = {
  product: {
    name: string;
    price: number;
    image?: string;
  };
  qty: number;
};

export async function POST(req: Request) {
  try {
    const { items } = (await req.json()) as { items: CheckoutItem[] };

    const line_items = items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product.name,
          images: item.product.image ? [item.product.image] : [],
        },
        unit_amount: item.product.price,
      },
      quantity: item.qty,
    }));

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `https://savagedealer.vercel.app/success`,
      cancel_url: `https://savagedealer.vercel.app/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    // Fix for the 'any' type error
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Stripe Error:", errorMessage);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
