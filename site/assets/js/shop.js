import {db,fb} from "./firebase-init.js";
const {collectionGroup,query,where,onSnapshot,limit}=fb;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function productCard(id,d){
 const image=d.imageUrl||"";
 return `<article class="card"><div class="card-media">${image?`<img src="${esc(image)}" alt="${esc(d.name||"Produit HKK")}" loading="lazy">`:"<span class=\"meta\">Photo à ajouter par HKK</span>"}</div><div class="card-body"><span class="pill">${esc(d.category||"Produit HKK")}</span><h3>${esc(d.name||"Produit HKK")}</h3><div class="meta">${esc(d.shopName||"Boutique HKK")} · ${esc(d.location||"")}</div><p>${esc((d.description||"").slice(0,150))}</p><div class="price">${esc(d.priceLabel||"Prix sur demande")}</div><p>${d.stockAvailable===false?"Épuisé":"Disponibilité à confirmer"}</p><a class="btn btn-outline" href="contact.html?produit=${encodeURIComponent(id)}">Demander ce produit ↗</a></div></article>`;
}
export function listenProducts(target,{max=40}={}){
 const el=typeof target==="string"?document.querySelector(target):target;if(!el)return()=>{};
 el.innerHTML='<div class="skeleton"></div><div class="skeleton"></div>';
 const q=query(collection(db,"publicShopProducts"),where("status","==","published"),limit(max));
 return onSnapshot(q,s=>{if(s.empty){el.innerHTML='<div class="empty">Aucun produit publié pour le moment.</div>';return;}el.innerHTML=s.docs.map(d=>productCard(d.id,d.data())).join("");},e=>{console.error("HKK shop",e);el.innerHTML='<div class="error">La boutique est momentanément indisponible.</div>';});
}
