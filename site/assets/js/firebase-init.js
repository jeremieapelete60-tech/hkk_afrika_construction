import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore, collection, collectionGroup, doc, query, where, orderBy, limit, onSnapshot, addDoc, serverTimestamp, updateDoc, setDoc } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getMessaging, getToken, onMessage, isSupported } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging.js";
import { firebaseConfig, vapidKey } from "./firebase-config.js";

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const fb = {collection,collectionGroup,doc,query,where,orderBy,limit,onSnapshot,addDoc,serverTimestamp,updateDoc,setDoc};
export const authApi = {onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut,updateProfile};

export async function enableWebPush() {
  if (!vapidKey) throw new Error("La clé VAPID Web doit d'abord être configurée dans firebase-config.js.");
  if (!("serviceWorker" in navigator) || !(await isSupported())) throw new Error("Les notifications Web ne sont pas prises en charge par ce navigateur.");
  const registration = await navigator.serviceWorker.register("./firebase-messaging-sw.js");
  const messaging = getMessaging(app);
  const token = await getToken(messaging, {vapidKey, serviceWorkerRegistration: registration});
  if (!token) throw new Error("Autorisation de notification non accordée.");
  return token;
}
