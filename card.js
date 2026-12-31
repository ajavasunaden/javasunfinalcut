import { F, db, $, esc, slugify } from "./firebase.js";

const HEAD = '"Bricolage Grotesque",Arial,sans-serif', SANS = 'Figtree,Arial,sans-serif', W = 1080;
const c = $("#cv"), x = c.getContext("2d");
let poster = null;

const load = (src, cors) => new Promise((ok, no) => {
  const i = new Image(); if (cors) i.crossOrigin = "anonymous";
  i.onload = () => ok(i); i.onerror = no; i.src = src;
});
const fit = (txt, wt, fam, size, max) => {
  while (size > 20) { x.font = `${wt} ${size}px ${fam}`; if (x.measureText(txt).width <= max) break; size -= 2; }
  return size;
};
async function posterSrc(p) {
  if (/^https?:/.test(p.poster || "")) return p.poster.replace(/\/t\/p\/w\d+\//, "/t/p/w780/");
  if (p.poster) { try { return (await F.getDoc(F.doc(db, "images", p.poster))).data().data; } catch {} }
  return p.thumb || "";
}
async function setPoster(p) {
  poster = null; $("#cmsg").textContent = "";
  const src = await posterSrc(p); if (!src) return;
  try { poster = await load(src, true); }
  catch { try { poster = await load(src, false); $("#cmsg").textContent = "If the download fails for this poster, use “Replace poster” to upload the file."; } catch {} }
}

async function draw() {
  try { await Promise.all([document.fonts.load('800 100px "Bricolage Grotesque"'), document.fonts.load("600 40px Figtree"), document.fonts.load("700 40px Figtree")]); } catch {}
  const post = $("#cf").value === "post", H = post ? 1350 : 1920;
  if (c.height !== H) c.height = H;
  const r = Math.min(10, Math.max(0, parseFloat($("#cn2").value) || 0)), t = $("#ct").value.trim(), nm = $("#cnm").value.trim();
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ffcdaa"); g.addColorStop(1, "#ffe8d6");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  g = x.createRadialGradient(W, 0, 0, W, 0, 1000); g.addColorStop(0, "rgba(250,160,0,.38)"); g.addColorStop(1, "rgba(250,160,0,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  g = x.createRadialGradient(0, H, 0, 0, H, 1100); g.addColorStop(0, "rgba(255,75,1,.22)"); g.addColorStop(1, "rgba(255,75,1,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.save();
  if (post) { const s = .72; x.translate((W - W * s) / 2, -58); x.scale(s, s); }
  x.textAlign = "center"; x.textBaseline = "alphabetic";
  x.letterSpacing = "-3px";
  const hs = fit("Every film gets a", 800, HEAD, 124, 930), y2 = 320 + hs * 1.05;
  x.fillStyle = "#3e4749"; x.font = `800 ${hs}px ${HEAD}`;
  x.fillText("Every film gets a", W / 2, 320); x.fillText("final cut.", W / 2, y2); x.letterSpacing = "0px";
  const sub = "Every story leaves an impression. Here’s mine.", ss = fit(sub, 600, SANS, 42, 900);
  x.fillStyle = "#7b6254"; x.font = `600 ${ss}px ${SANS}`; x.fillText(sub, W / 2, y2 + 90);
  if (nm) { x.fillStyle = "#b83600"; x.font = `700 40px ${SANS}`; x.fillText(nm, W / 2, y2 + 154); }
  const pw = 470, ph = 705, px = (W - pw) / 2, py = y2 + 210, pe = py + ph;
  x.save(); x.shadowColor = "rgba(62,40,30,.32)"; x.shadowBlur = 50; x.shadowOffsetY = 24; x.fillStyle = "#f3e3d8";
  x.beginPath(); x.roundRect(px, py, pw, ph, 28); x.fill(); x.restore();
  x.save(); x.beginPath(); x.roundRect(px, py, pw, ph, 28); x.clip();
  if (poster) { const s = Math.max(pw / poster.width, ph / poster.height), w = poster.width * s, h = poster.height * s; x.drawImage(poster, px + (pw - w) / 2, py + (ph - h) / 2, w, h); }
  else { x.fillStyle = "#7b6254"; x.font = `600 34px ${SANS}`; x.fillText("Select a review", W / 2, py + ph / 2); }
  x.restore();
  const bx0 = 150, bw = 780, bt = pe + 50, by = bt + 136, bh = 16, ex = bx0 + bw * r / 10;
  x.fillStyle = "rgba(255,255,255,.7)"; x.beginPath(); x.roundRect(bx0, by, bw, bh, 8); x.fill();
  if (r > 0) { g = x.createLinearGradient(bx0, 0, bx0 + bw, 0); g.addColorStop(0, "#faa000"); g.addColorStop(.55, "#ff7a33"); g.addColorStop(1, "#ff4b01"); x.fillStyle = g; x.beginPath(); x.roundRect(bx0, by, Math.max(bh, ex - bx0), bh, 8); x.fill(); }
  x.fillStyle = "#fff"; x.strokeStyle = "#ff4b01"; x.lineWidth = 6; x.beginPath(); x.arc(ex, by + bh / 2, 17, 0, 7); x.fill(); x.stroke();
  const bwid = 190, bhei = 80, bxl = Math.min(W - 90 - bwid, Math.max(90, ex - bwid / 2));
  g = x.createLinearGradient(bxl, 0, bxl + bwid, 0); g.addColorStop(0, "#ff4b01"); g.addColorStop(1, "#ff7a33"); x.fillStyle = g;
  x.beginPath(); x.roundRect(bxl, bt, bwid, bhei, 40); x.fill();
  x.beginPath(); x.moveTo(ex - 14, bt + bhei - 2); x.lineTo(ex + 14, bt + bhei - 2); x.lineTo(ex, bt + bhei + 18); x.closePath(); x.fill();
  const a = r.toFixed(1); x.fillStyle = "#fff"; x.font = `800 46px ${HEAD}`; const aw = x.measureText(a).width; x.font = `700 26px ${SANS}`; const sw = x.measureText("/10").width;
  const sx = bxl + bwid / 2 - (aw + sw + 4) / 2; x.textAlign = "left"; x.font = `800 46px ${HEAD}`; x.fillText(a, sx, bt + 54); x.font = `700 26px ${SANS}`; x.fillText("/10", sx + aw + 4, bt + 54);
  x.fillStyle = "#7b6254"; x.font = `600 28px ${SANS}`; x.fillText("0", bx0, by + 62); x.textAlign = "right"; x.fillText("10", bx0 + bw, by + 62); x.textAlign = "center";
  if (t) { const ts = fit(t, 800, HEAD, 58, 900); x.fillStyle = "#3e4749"; x.font = `800 ${ts}px ${HEAD}`; x.fillText(t, W / 2, by + 140); }
  x.restore();
}

export function mountCard(getPosts) {
  const redraw = () => draw();
  $("#cs").onchange = async () => {
    const p = getPosts().find(v => v.id === $("#cs").value);
    if (p) { $("#ct").value = p.title; $("#cn2").value = $("#crg").value = p.score ?? 0; await setPoster(p); } else poster = null;
    draw();
  };
  ["#cf", "#ct", "#cnm"].forEach(s => { $(s).oninput = redraw; });
  $("#crg").oninput = () => { $("#cn2").value = $("#crg").value; draw(); };
  $("#cn2").oninput = () => { $("#crg").value = $("#cn2").value; draw(); };
  $("#cpf").onchange = e => { const f = e.target.files[0]; if (!f) return; const i = new Image(); i.onload = () => { poster = i; $("#cmsg").textContent = ""; draw(); }; i.src = URL.createObjectURL(f); };
  $("#cdl").onclick = () => {
    $("#cfb").innerHTML = "";
    try {
      c.toBlob(b => {
        if (!b) { $("#cmsg").textContent = "Could not create the image."; return; }
        const u = URL.createObjectURL(b), l = document.createElement("a");
        l.href = u; l.download = `final-cut-${slugify($("#ct").value)}.png`; document.body.appendChild(l); l.click(); l.remove();
        setTimeout(() => URL.revokeObjectURL(u), 4000);
        $("#cmsg").textContent = "Downloaded. On a phone, press and hold the image below to save it.";
        const i = new Image(); i.src = URL.createObjectURL(b); i.style.cssText = "width:100%;max-width:320px;border-radius:16px;margin-top:12px"; $("#cfb").appendChild(i);
      }, "image/png");
    } catch { $("#cmsg").textContent = "This poster can't be exported. Use “Replace poster” to upload the poster file, then download again."; }
  };
  return {
    refresh() {
      const keep = $("#cs").value, rv = getPosts().filter(p => p.type === "review");
      $("#cs").innerHTML = `<option value="">— Select a review —</option>` + rv.map(p => `<option value="${esc(p.id)}">${esc(p.title)}</option>`).join("");
      $("#cs").value = keep; draw();
    }
  };
}
