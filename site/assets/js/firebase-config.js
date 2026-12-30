// Configuration Web publique Firebase du projet HKK.
// Les clés Firebase Web identifient le projet ; la sécurité repose sur Firestore Rules et Auth.
export const firebaseConfig = {
  apiKey: "AIzaSyC_1phYHa6zde08UNE09m6sJPlAatO-gnQ",
  authDomain: "hkk-africa-construction.firebaseapp.com",
  projectId: "hkk-africa-construction",
  storageBucket: "hkk-africa-construction.firebasestorage.app",
  messagingSenderId: "742882034461",
  appId: "1:742882034461:web:1511bf602b031a33c657f4"
};
// À compléter depuis Firebase Console > Project settings > Cloud Messaging > Web Push certificates.
// Laisser vide tant que la clé VAPID Web n'a pas été créée.
export const vapidKey = "";
