import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  try {
    const { items } = await req.json();

    const line_items = items.map((item: any) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product.name,
          images: item.product.image ? [item.product.image] : [],
        },
        unit_amount: item.product.price, // Price must be in cents (e.g., 4999)
      },
      quantity: item.qty,
    }));

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      // Make sure to replace 'savagedealer.vercel.app' with your actual live domain if it's different
      success_url: `https://savagedealer.vercel.app/success`,
      cancel_url: `https://savagedealer.vercel.app/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Stripe Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
