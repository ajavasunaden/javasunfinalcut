// 1) Paste your config from Firebase Console > Project settings > Your apps (Web)
const firebaseConfig = {
  apiKey: "AIzaSyCOZ7CPj2h9efpt1yqRtVtPEs9QM87H1vk",
  authDomain: "javasun-final-cut.firebaseapp.com",
  projectId: "javasun-final-cut",
  appId: "1:55870902153:web:8960036e7ece1aa8381b58"
};
// 2) Your UID (Authentication > Users). Must match firestore.rules
export const ADMIN_UID = "Vh52aXf8YNdiixXBYUmGEAPOC3x2";

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as A from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import * as F from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export { A, F };
export const ready = !firebaseConfig.apiKey.startsWith("PASTE");
const app = ready ? initializeApp(firebaseConfig) : null;
export const auth = ready ? A.getAuth(app) : null;
export const db = ready ? F.getFirestore(app) : null;
export const $ = s => document.querySelector(s);
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
