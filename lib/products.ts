export type Product = {
  id: string; slug: string; name: string; category: string; game: string;
  price: number; stock: number; condition: string; badge?: string; description: string;
};
export const products: Product[] = [
 {id:"p001",slug:"pokemon-surging-sparks-booster-box",name:"Pokémon Surging Sparks Booster Box",category:"Booster Boxes",game:"Pokémon",price:229,stock:8,condition:"Sealed",badge:"Popular",description:"A sealed Pokémon booster box. Great for collectors and players."},
 {id:"p002",slug:"pokemon-prismatic-evolutions-etb",name:"Pokémon Prismatic Evolutions Elite Trainer Box",category:"Elite Trainer Boxes",game:"Pokémon",price:119,stock:5,condition:"Sealed",badge:"Hot",description:"A sealed Elite Trainer Box for your Pokémon collection."},
 {id:"p003",slug:"charizard-ex-special-illustration",name:"Charizard ex – Special Illustration Rare",category:"Singles",game:"Pokémon",price:185,stock:2,condition:"Near Mint",description:"A collectible Pokémon single. Condition and photos should be confirmed before purchase."},
 {id:"p004",slug:"pikachu-illustration-rare",name:"Pikachu – Illustration Rare",category:"Singles",game:"Pokémon",price:48,stock:12,condition:"Near Mint",description:"A fan-favourite illustration rare for collectors."},
 {id:"p005",slug:"pokemon-151-booster-bundle",name:"Pokémon Scarlet & Violet 151 Booster Bundle",category:"Booster Packs",game:"Pokémon",price:69,stock:0,condition:"Sealed",badge:"Sold out",description:"A sealed booster bundle from the 151 collection."},
 {id:"p006",slug:"one-piece-op-09-booster-box",name:"One Piece OP-09 Booster Box",category:"Booster Boxes",game:"One Piece",price:155,stock:6,condition:"Sealed",description:"A sealed One Piece Card Game booster box."},
 {id:"p007",slug:"one-piece-manga-rare-single",name:"One Piece Manga Rare – Example Listing",category:"Singles",game:"One Piece",price:399,stock:1,condition:"Near Mint",description:"Example listing only. Replace with the exact card, set, language and condition."},
 {id:"p008",slug:"yugioh-quarter-century-box",name:"Yu-Gi-Oh! Quarter Century Box",category:"Boxes & Tins",game:"Yu-Gi-Oh!",price:89,stock:4,condition:"Sealed",description:"A sealed Yu-Gi-Oh! collector product."},
 {id:"p009",slug:"psa-10-pokemon-graded-card",name:"PSA 10 Graded Pokémon Card – Example",category:"Graded Cards",game:"Pokémon",price:220,stock:1,condition:"PSA 10",description:"Example graded-card listing. Add the exact card name and certification details."}
];
export const categories = ["All","Booster Boxes","Elite Trainer Boxes","Booster Packs","Singles","Graded Cards","Boxes & Tins"];
export const money = (n:number) => new Intl.NumberFormat("en-SG",{style:"currency",currency:"SGD",maximumFractionDigits:2}).format(n);
export function getProduct(slug:string){ return products.find(p=>p.slug===slug); }
