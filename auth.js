import { A, auth, ready, $, msg } from "./firebase.js";
const mode = document.body.dataset.mode, say = t => $("#msg").textContent = t;
const nx = new URLSearchParams(location.search).get("next");
const go = () => location.href = /^[\w-]+\.html$/.test(nx || "") || /^\/(?!\/)[\w\-./%]*(\?[\w\-=&%.]*)?$/.test(nx || "") ? nx : "index.html";
$("#other").href += location.search;
const run = async f => {
  if (!ready) return say("The website is not connected yet.");
  try { await f(); go(); } catch (e) { say(msg(e.code)); }
};
$("#form").onsubmit = e => {
  e.preventDefault();
  const em = $("#email").value.trim(), pw = $("#pass").value;
  run(async () => {
    if (mode === "in") return A.signInWithEmailAndPassword(auth, em, pw);
    const { user } = await A.createUserWithEmailAndPassword(auth, em, pw);
    await A.updateProfile(user, { displayName: $("#name").value.trim() || "Film fan" });
  });
};
$("#google").onclick = () => run(() => A.signInWithPopup(auth, new A.GoogleAuthProvider()));
if ($("#reset")) $("#reset").onclick = async () => {
  const em = $("#email").value.trim();
  if (!em) return say("Type your email above first, then click this again.");
  try { await A.sendPasswordResetEmail(auth, em); $("#msg").innerHTML = 'Password reset email sent. Please check your inbox. or <a href="#" id="gl" style="text-decoration:underline">Continue with Google</a>';
    $("#gl").onclick = e => { e.preventDefault(); $("#google").click(); }; }
  catch (e) { say(msg(e.code)); }
};
$("#eye").onclick = () => {
  const p = $("#pass"), show = p.type === "password";
  p.type = show ? "text" : "password";
  $("#eye").classList.toggle("on", show);
  $("#eye").setAttribute("aria-label", show ? "Hide password" : "Show password");
};
