import {auth,db,fb,authApi,enableWebPush} from "./firebase-init.js";
import {listenProperties} from "./properties.js";
import {listenProducts} from "./shop.js";
import {startNotifications,toast} from "./notifications.js";
const $=s=>document.querySelector(s);
const nav=$("[data-main-nav]"),toggle=$("[data-menu-toggle]");
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
document.querySelectorAll("[data-main-nav] a").forEach(a=>{if(a.getAttribute("href")===location.pathname.split("/").pop()||(!location.pathname.split("/").pop()&&a.getAttribute("href")==="index.html"))a.setAttribute("aria-current","page");});
document.querySelectorAll("[data-properties]").forEach(el=>listenProperties(el));
document.querySelectorAll("[data-products]").forEach(el=>listenProducts(el));
startNotifications();
authApi.onAuthStateChanged(user=>{
 const label=$("[data-auth-label]"),button=$("[data-auth-action]");
 if(label)label.textContent=user?(user.displayName||user.email||"Connecté"):"Visiteur";
 if(button){button.textContent=user?"Déconnexion":"Connexion";button.onclick=async()=>{if(user){await authApi.signOut(auth);}else{const email=prompt("Adresse e-mail HKK");if(!email)return;const password=prompt("Mot de passe");if(!password)return;try{await authApi.signInWithEmailAndPassword(auth,email,password);}catch(e){alert("Connexion impossible : "+e.message);}}};}
});
// Toast lors de l'arrivée d'un nouveau bien publié pendant la session.
let firstPropertySnapshot=true;
const {collection,query,where,onSnapshot,limit,doc,setDoc,serverTimestamp}=fb;
onSnapshot(query(collection(db,"publicProperties"),where("status","==","published"),limit(1)),snap=>{if(firstPropertySnapshot){firstPropertySnapshot=false;return;}if(!snap.empty)toast("Une nouvelle offre immobilière HKK vient d'être publiée.");},()=>{});
// Contact : envoi par e-mail en attendant le branchement d'un endpoint serveur anti-abus.
const form=$("[data-contact-form]");
form?.addEventListener("submit",e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent("Demande depuis le site HKK");const body=encodeURIComponent([...data.entries()].map(([k,v])=>`${k}: ${v}`).join("\n"));location.href=`mailto:?subject=${subject}&body=${body}`;});

const pushButton=$("[data-enable-push]");
pushButton?.addEventListener("click",async()=>{
 const user=auth.currentUser;
 if(!user){alert("Connectez-vous d'abord pour activer les notifications.");return;}
 try{const token=await enableWebPush();await setDoc(doc(db,"users",user.uid,"devices",token),{token,platform:"web",updatedAt:serverTimestamp()},{merge:true});toast("Notifications HKK activées sur cet appareil.");}
 catch(err){alert("Activation des notifications impossible : "+err.message);}
});
