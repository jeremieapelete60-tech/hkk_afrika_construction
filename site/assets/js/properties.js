import {db,fb} from "./firebase-init.js";
const {collection,query,where,onSnapshot,limit}=fb;
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function card(id,d){
 const image=d.coverImageUrl || (Array.isArray(d.imageUrls)?d.imageUrls[0]:"");
 return `<article class="card"><div class="card-media">${image?`<img src="${esc(image)}" alt="${esc(d.title||"Bien HKK")}" loading="lazy">`:"<span class=\"meta\">Visuel à venir</span>"}</div><div class="card-body"><span class="pill">${esc(d.kind||"Bien immobilier")}</span><h3>${esc(d.title||"Bien immobilier")}</h3><div class="meta">${esc(d.location||"Localisation à confirmer")} · ${esc(d.availableFor||"Sur demande")}</div><p>${esc((d.description||"").slice(0,150))}</p><div class="price">${esc(d.priceLabel||"Prix sur demande")}</div><a class="btn btn-outline" href="contact.html?bien=${encodeURIComponent(id)}">Demander des informations ↗</a></div></article>`;
}
export function listenProperties(target,{max=30}={}){
 const el=typeof target==="string"?document.querySelector(target):target;if(!el)return()=>{};
 el.innerHTML='<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
 const q=query(collection(db,"publicProperties"),where("status","==","published"),limit(max));
 return onSnapshot(q,s=>{if(s.empty){el.innerHTML='<div class="empty">Aucun bien publié pour le moment. Revenez bientôt.</div>';return;}el.innerHTML=s.docs.map(d=>card(d.id,d.data())).join("");},e=>{console.error("HKK properties",e);el.innerHTML='<div class="error">Le catalogue est momentanément indisponible. Réessayez plus tard.</div>';});
}
