import type {Metadata} from "next";
import "./globals.css";
import {CartProvider} from "@/components/CartProvider";
import Header from "@/components/Header";
export const metadata:Metadata={title:"Holo Vault | Trading Cards & Collectibles",description:"A curated vault of Pokémon, One Piece and Yu-Gi-Oh! trading cards and collectibles."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><CartProvider><Header/>{children}<footer className="footer"><div className="brand"><span className="brand-mark">HV</span><span>HOLO <b>VAULT</b><small>COLLECT • TRADE • DISCOVER</small></span></div><p>© {new Date().getFullYear()} Holo Vault. All rights reserved.</p><p>Trading card products are subject to availability. Product images and details should be verified before launch.</p></footer></CartProvider></body></html>}
