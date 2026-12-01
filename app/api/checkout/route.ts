import {NextRequest,NextResponse} from "next/server";
import Stripe from "stripe";
import {products} from "@/lib/products";
export async function POST(req:NextRequest){
 const secret=process.env.STRIPE_SECRET_KEY;
 if(!secret||secret==="sk_test_replace_me")return NextResponse.json({error:"Stripe is not configured. Add STRIPE_SECRET_KEY in Vercel environment variables."},{status:503});
 const form=await req.formData();let items:{id:string;qty:number}[]=[];
 try{items=JSON.parse(String(form.get("items")||"[]"));}catch{return NextResponse.json({error:"Invalid cart."},{status:400});}
 if(!Array.isArray(items)||items.length===0)return NextResponse.json({error:"Your cart is empty."},{status:400});
 const line_items=[];
 for(const item of items){
  const p=products.find(x=>x.id===item.id);
  const qty=Math.floor(Number(item.qty));
  if(!p||!Number.isFinite(qty)||qty<1||qty>p.stock)return NextResponse.json({error:"An item or quantity is unavailable. Please update your bag."},{status:400});
  line_items.push({quantity:qty,price_data:{currency:"sgd",unit_amount:Math.round(p.price*100),product_data:{name:p.name,description:`${p.game} · ${p.condition}`}}});
 }
 const stripe=new Stripe(secret);
 const base=process.env.NEXT_PUBLIC_SITE_URL||req.nextUrl.origin;
 const session=await stripe.checkout.sessions.create({mode:"payment",line_items,success_url:`${base}/?checkout=success`,cancel_url:`${base}/cart?checkout=cancelled`,billing_address_collection:"required"});
 return NextResponse.redirect(session.url!,303);
}
