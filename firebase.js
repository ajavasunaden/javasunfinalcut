import { firebaseConfig, ADMIN_UID } from "./config.js";
export { ADMIN_UID };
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

export const msg = c => ({
  "auth/invalid-credential":"Email or password is incorrect. Please try again.",
  "auth/wrong-password":"Email or password is incorrect. Please try again.",
  "auth/user-not-found":"We couldn't find an account with that email.",
  "auth/email-already-in-use":"This email is already registered. Try signing in instead.",
  "auth/weak-password":"Your password is too short. Please use at least 6 characters.",
  "auth/invalid-email":"That email address doesn't look right.",
  "auth/missing-password":"Please enter your password.",
  "auth/too-many-requests":"Too many attempts. Please wait a few minutes and try again.",
  "auth/popup-closed-by-user":"The Google window was closed before you finished.",
  "auth/network-request-failed":"Connection problem. Please check your internet and try again.",
  "auth/unauthorized-domain":"This website address is not allowed to sign in yet.",
  "permission-denied":"You don't have permission to do that."
}[c] || "Something went wrong. Please try again.");
export const mon = s => { if (!s) return ""; const [y, m] = s.split("-"); return new Date(y, m - 1).toLocaleDateString("en-US", { month: "long", year: "numeric" }); };
export const day = s => s ? new Date(s + "T00:00").toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" }) : "";
const OK = new Set("B STRONG I EM U S IMG H2 H3 BLOCKQUOTE UL OL LI P BR A DIV".split(" "));
export function clean(html) {
  const d = new DOMParser().parseFromString(html || "", "text/html").body;
  (function walk(n) {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) return;
      if (c.nodeType !== 1) return c.remove();
      walk(c);
      if (!OK.has(c.tagName)) return c.replaceWith(...c.childNodes);
      if (c.tagName === "IMG") {
        const i = c.getAttribute("data-i") || "", a = c.getAttribute("alt") || "", src = c.getAttribute("src") || "";
        [...c.attributes].forEach(x => c.removeAttribute(x.name));
        if (/^\w{10,40}$/.test(i)) { c.setAttribute("data-i", i); c.setAttribute("alt", a); }
        else if (/^https:\/\/image\.tmdb\.org\/t\/p\/w(300|500|780|1280)\/[\w.-]+$/.test(src)) { c.setAttribute("src", src); c.setAttribute("alt", a); c.setAttribute("loading", "lazy"); }
        else c.remove();
        return;
      }
      const href = c.tagName === "A" && /^https?:\/\//i.test(c.getAttribute("href") || "") ? c.getAttribute("href") : null;
      const al = (c.style && c.style.textAlign) || c.getAttribute("align") || (/\bal-(left|center|right|justify)\b/.exec(c.className) || [])[1] || "";
      [...c.attributes].forEach(a => c.removeAttribute(a.name));
      if (/^(P|DIV|H2|H3|BLOCKQUOTE|UL|OL|LI)$/.test(c.tagName) && ["left", "center", "right", "justify"].includes(al)) c.setAttribute("style", "text-align:" + al + (al === "justify" ? ";text-align-last:left" : ""));
      if (c.tagName === "A") href ? Object.assign(c, { href, target: "_blank", rel: "noopener noreferrer" }) : c.replaceWith(...c.childNodes);
    });
  })(d);
  return d.innerHTML;
}
export const hydrate = root => root.querySelectorAll("img[data-i]").forEach(async im => {
  try { im.src = (await F.getDoc(F.doc(db, "images", im.dataset.i))).data().data; } catch {}
});
export const slugify = t => String(t || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "post";
export const slugOf = p => p.slug || slugify(p.title);
export const urlOf = p => `/${p.type}/${slugOf(p)}`;
