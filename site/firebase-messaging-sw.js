/* HKK Web Push service worker.
   Le token Web Push doit être activé avec une clé VAPID publique dans firebase-config.js. */
importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js");
firebase.initializeApp({
 apiKey:"AIzaSyC_1phYHa6zde08UNE09m6sJPlAatO-gnQ",
 authDomain:"hkk-africa-construction.firebaseapp.com",
 projectId:"hkk-africa-construction",
 storageBucket:"hkk-africa-construction.firebasestorage.app",
 messagingSenderId:"742882034461",
 appId:"1:742882034461:web:1511bf602b031a33c657f4"
});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{
 const title=payload.notification?.title||"HKK Africa Construction";
 self.registration.showNotification(title,{body:payload.notification?.body||"Une nouvelle information HKK est disponible.",icon:"./assets/images/hkk-logo.png",data:payload.data||{}});
});
self.addEventListener("notificationclick",event=>{event.notification.close();event.waitUntil(clients.openWindow(event.notification.data?.url||"./"));});
