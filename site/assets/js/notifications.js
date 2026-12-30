import {db,auth,authApi,fb} from "./firebase-init.js";
const {collection,query,where,orderBy,limit,onSnapshot,updateDoc,doc}=fb;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let stop=null;
export function startNotifications(){
 const bell=document.querySelector("[data-notification-bell]"),panel=document.querySelector("[data-notification-panel]"),badge=document.querySelector("[data-notification-count]");
 if(!bell||!panel)return;
 bell.addEventListener("click",()=>{const open=panel.classList.toggle("open");bell.setAttribute("aria-expanded",String(open));});
 document.addEventListener("click",e=>{if(!panel.contains(e.target)&&!bell.contains(e.target)){panel.classList.remove("open");bell.setAttribute("aria-expanded","false");}});
 authApi.onAuthStateChanged(user=>{
  if(stop){stop();stop=null;} if(!user){badge.hidden=true;panel.innerHTML='<h3>Notifications</h3><p class="meta">Connectez-vous pour consulter vos notifications personnelles.</p>';return;}
  const q=query(collection(db,"notifications"),where("userId","==",user.uid),limit(25));
  stop=onSnapshot(q,s=>{const unread=s.docs.filter(d=>d.data().read!==true).length;badge.textContent=unread>99?"99+":String(unread);badge.hidden=unread===0;
   panel.innerHTML='<h3>Notifications</h3>'+ (s.empty?'<p class="meta">Aucune notification.</p>':s.docs.map(d=>{const n=d.data();return `<div class="notice-item" data-id="${esc(d.id)}"><b>${esc(n.title||"Information HKK")}</b><div>${esc(n.body||n.message||"")}</div><small>${n.read===true?"Lue":"Non lue"}</small></div>`}).join(""));
   panel.querySelectorAll(".notice-item").forEach(item=>item.addEventListener("click",async()=>{try{await updateDoc(doc(db,"notifications",item.dataset.id),{read:true});}catch(err){console.warn(err);}}));
  },e=>{console.error("HKK notifications",e);panel.innerHTML='<h3>Notifications</h3><p class="meta">Notifications indisponibles.</p>';});
 });
}
export function toast(message){const wrap=document.querySelector(".toast-wrap")||(()=>{const n=document.createElement("div");n.className="toast-wrap";document.body.append(n);return n;})();const el=document.createElement("div");el.className="toast";el.textContent=message;wrap.append(el);setTimeout(()=>el.remove(),5000);}
