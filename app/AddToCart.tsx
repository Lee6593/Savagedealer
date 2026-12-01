"use client";
import {useCart} from "./CartProvider";
export default function AddToCart({id,disabled}:{id:string;disabled:boolean}){const {add}=useCart();return <button className="button button-gold add-button" disabled={disabled} onClick={()=>add(id)}>Add to bag ↗</button>}
