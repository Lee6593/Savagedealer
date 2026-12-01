"use client";
import Link from "next/link";
import {useCart} from "./CartProvider";
export default function Header(){const {count}=useCart();return <header className="header"><div className="header-inner"><Link href="/" className="brand"><span className="brand-mark">HV</span><span>HOLO <b>VAULT</b><small>COLLECT • TRADE • DISCOVER</small></span></Link><nav><Link href="/#shop">Shop</Link><Link href="/#about">About</Link><Link href="/#contact">Contact</Link></nav><Link className="cart-link" href="/cart">Bag <span>{count}</span></Link></div></header>}
