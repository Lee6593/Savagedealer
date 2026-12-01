"use client";
import { createContext,useContext,useEffect,useMemo,useState } from "react";
type CartLine={id:string;qty:number};
type CartValue={items:CartLine[];add:(id:string,qty?:number)=>void;setQty:(id:string,qty:number)=>void;remove:(id:string)=>void;clear:()=>void;count:number};
const CartContext=createContext<CartValue|null>(null);
export function CartProvider({children}:{children:React.ReactNode}){
 const [items,setItems]=useState<CartLine[]>([]);
 useEffect(()=>{try{const saved=localStorage.getItem("holo-vault-cart");if(saved)setItems(JSON.parse(saved));}catch{}},[]);
 useEffect(()=>{localStorage.setItem("holo-vault-cart",JSON.stringify(items));},[items]);
 const value=useMemo(()=>({
  items,
  add:(id:string,qty=1)=>setItems(old=>{const found=old.find(x=>x.id===id);return found?old.map(x=>x.id===id?{...x,qty:x.qty+qty}:x):[...old,{id,qty}]}),
  setQty:(id:string,qty:number)=>setItems(old=>qty<=0?old.filter(x=>x.id!==id):old.map(x=>x.id===id?{...x,qty}:x)),
  remove:(id:string)=>setItems(old=>old.filter(x=>x.id!==id)),
  clear:()=>setItems([]),count:items.reduce((s,x)=>s+x.qty,0)
 }),[items]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart must be used inside CartProvider");return value;}
