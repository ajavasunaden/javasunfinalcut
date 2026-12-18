// 1) Paste your config from Firebase Console > Project settings > Your apps (Web)
const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};
// 2) Your UID (Authentication > Users). Must match firestore.rules
export const ADMIN_UID = "PASTE_ADMIN_UID";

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
