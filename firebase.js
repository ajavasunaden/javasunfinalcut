:root{--red:#ff4b01;--sun:#faa000;--slate:#3e4749;--lite:#879499;--bg:#fff;--soft:#f6f7f7;--line:#e6e9ea}
*{box-sizing:border-box;margin:0}
body{font-family:Figtree,system-ui,sans-serif;background:var(--bg);color:var(--slate);line-height:1.65}
h1,h2,h3,.brand{font-family:'Bricolage Grotesque',system-ui,sans-serif;line-height:1.08;letter-spacing:-.025em}
a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:auto;padding:0 22px}
nav.wrap{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:28px 22px;flex-wrap:wrap}
.brand{font-size:1.3rem;font-weight:800}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
button,.btn{font:600 .95rem Figtree,sans-serif;border:1.5px solid transparent;border-radius:99px;padding:11px 22px;cursor:pointer;background:linear-gradient(100deg,var(--red),#ff6a2b);color:#fff}
.dark{background:var(--slate)}
.ghost{background:none;color:var(--slate);border-color:var(--line)}
input,textarea{font:inherit;color:inherit;width:100%;padding:12px 16px;border:1.5px solid var(--line);border-radius:14px;background:#fff}
:focus-visible{outline:3px solid var(--sun);outline-offset:2px}
.hero{text-align:center;padding:72px 22px 56px}
.hero h1{font-size:clamp(2.6rem,8vw,5.5rem);font-weight:800;max-width:12ch;margin:0 auto 18px}
.hero p{max-width:44ch;margin:0 auto 26px;color:var(--lite);font-size:1.15rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:30px;padding-bottom:72px}
.poster{aspect-ratio:2/3;width:100%;object-fit:cover;border-radius:22px;background:linear-gradient(150deg,var(--sun),var(--red))}
.card h3{font-size:1.35rem;margin:14px 0 2px}
.muted{color:var(--lite);font-size:.95rem}
.score{color:var(--red);font-weight:700}
.article{padding-top:12px;padding-bottom:60px}
.article .poster{float:left;width:320px;margin:0 44px 24px 0}
.article h1{margin-top:6px}
.article h2{clear:both}
.article form,.comment{max-width:760px}
@media(max-width:700px){.article .poster{float:none;width:70%;max-width:300px;margin:0 0 24px}}
.article h1{font-size:clamp(2.2rem,6vw,3.6rem);margin-bottom:8px}
.body{white-space:pre-wrap;font-size:1.12rem;margin:24px 0 48px}
.comment{border-top:1px solid var(--line);padding:16px 0}
.comment p{white-space:pre-wrap;overflow-wrap:anywhere}
.link{background:none;border:0;padding:0;color:var(--red);font-size:.85rem}
.band{background:var(--slate);color:#fff;border-radius:30px;padding:52px 24px;text-align:center;margin-bottom:40px}
.band h2{font-size:2.2rem;margin-bottom:18px}
.band form{display:flex;gap:10px;max-width:440px;margin:auto;flex-wrap:wrap}
.band input{flex:1;min-width:200px;color:var(--slate)}
dialog{border:0;border-radius:24px;padding:28px;width:min(380px,92vw);margin:auto;color:var(--slate)}
dialog::backdrop{background:#3e4749aa}
.stack{display:grid;gap:12px}
footer{padding:20px 0 40px;text-align:center}
[hidden]{display:none!important}

.sec{font-size:2rem;margin:0 0 20px}
.tag{display:inline-block;margin-top:10px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--sun)}
.poster.wide,.cover{aspect-ratio:16/10;width:100%}
.cover{object-fit:cover;border-radius:22px;margin-bottom:24px}
.info{display:grid;grid-template-columns:110px 1fr;gap:4px 12px;margin:14px 0}
.info dt{color:var(--lite)}.info dd{margin:0;font-weight:600}
.body{white-space:normal}
.body blockquote{border-left:4px solid var(--sun);padding-left:16px;color:var(--lite);margin:16px 0}
.body a{color:var(--red);text-decoration:underline}
.body h2,.body h3{margin:24px 0 8px}.body ul,.body ol{padding-left:24px}
.avatar{width:140px;height:140px;border-radius:50%;object-fit:cover;margin-bottom:18px}
.authbox{max-width:400px;margin:30px auto 60px;padding:0 22px}
.authbox h1{font-size:2.4rem;margin-bottom:18px}
.adm{display:grid;grid-template-columns:240px 1fr;min-height:100vh}
.side{background:var(--slate);color:#fff;padding:24px 14px;position:sticky;top:0;height:100vh;overflow:auto}
.side .brand{padding:0 14px 18px}
.side button,.side a{display:block;width:100%;text-align:left;background:none;border:0;border-radius:12px;padding:11px 14px;color:#d5dadb;margin-bottom:4px}
.side button.on{background:var(--red);color:#fff}
.side hr{border:0;border-top:1px solid #ffffff26;margin:14px 0}
.panel{padding:32px;max-width:900px;width:100%}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:18px 0 32px}
.stat{background:var(--soft);border-radius:18px;padding:18px}.stat b{display:block;font:800 2rem 'Bricolage Grotesque',sans-serif;color:var(--red)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
label{display:grid;gap:4px;color:var(--lite);font-size:.85rem}
.tb{display:flex;gap:4px;flex-wrap:wrap}
.tb button{padding:6px 12px;border-radius:10px;background:var(--soft);color:var(--slate);border:1px solid var(--line)}
.ed{min-height:260px;border:1.5px solid var(--line);border-radius:14px;padding:14px 16px;background:#fff;overflow:auto}
.ed:empty:before{content:attr(data-ph);color:var(--lite)}
@media(max-width:800px){.adm{grid-template-columns:1fr}.side{position:static;height:auto}.side button,.side a{display:inline-block;width:auto}.panel{padding:20px 16px}.two{grid-template-columns:1fr}}
@media(max-width:700px){.films{grid-template-columns:repeat(3,1fr);gap:12px}.films .card h3{font-size:.85rem;margin-top:8px}.films .poster{border-radius:12px}.films .card .muted{display:none}.article .poster{float:none;width:70%;max-width:300px}}

.brand{display:flex;align-items:center;gap:8px}.logo{width:30px;height:30px;border-radius:8px;object-fit:cover}
img:not([src]){visibility:hidden}
.hsearch{max-width:520px;margin:26px auto 0;display:block;border-radius:99px;padding:14px 22px}
.body img,.ed img{max-width:100%;height:auto;border-radius:14px;margin:12px 0;display:block}
.skiptranslate iframe,.goog-te-banner-frame,#goog-gt-tt{display:none!important}body{top:0!important}
.btn{display:inline-block;text-align:center}
#aboutBox .avatar{display:block}
#aboutBox h1{margin-bottom:6px}
#aboutBox p{margin:0 0 18px}
.pw{position:relative}.pw input{padding-right:50px}
.pw button{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;color:var(--lite);padding:8px;border-radius:50%;line-height:0}
.pw button line{display:none}.pw button.on line{display:inline}

select{font:inherit;color:inherit;width:100%;padding:12px 44px 12px 16px;border:1.5px solid var(--line);border-radius:14px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23879499' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 16px center/14px;-webkit-appearance:none;appearance:none;cursor:pointer;transition:border-color .15s,box-shadow .15s}
select:hover{border-color:var(--lite)}select:focus{border-color:var(--red);box-shadow:0 0 0 4px #ff4b0120;outline:0}
.filters{display:grid;grid-template-columns:repeat(3,1fr) auto;gap:10px;margin-bottom:24px}
.rev{display:inline-flex;align-items:center;gap:8px;color:var(--red)}.mini{width:26px;height:26px;border-radius:50%;object-fit:cover}
.hl{background:#faa00026;border-radius:12px;padding-left:12px;padding-right:12px}
@media(max-width:700px){.hm{display:none!important}.filters{grid-template-columns:1fr 1fr}}

.fhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}.fhead .sec{margin:0}
.fwrap{position:relative}
.fbtn{position:relative;padding:11px 14px;line-height:0}
.fbtn i{position:absolute;top:6px;right:6px;width:9px;height:9px;border-radius:50%;background:var(--red)}
.fpanel{position:absolute;right:0;top:calc(100% + 8px);z-index:20;width:min(320px,calc(100vw - 44px));background:#fff;border:1px solid var(--line);border-radius:20px;padding:16px;box-shadow:0 16px 40px #3e474926}
.eye{background:none;border:0;padding:4px;color:var(--lite);line-height:0;border-radius:8px}.eye:hover{color:var(--red)}.row .tag{margin:0}
.al-left{text-align:left}.al-center{text-align:center}.al-right{text-align:right}
.al-justify,.ed [style*="justify"]{text-align:justify;text-align-last:left}

#tv{width:min(860px,94vw);padding:16px}.vid{aspect-ratio:16/9;background:#000;border-radius:14px}.vid iframe{width:100%;height:100%;border:0;border-radius:14px}
.tmdb{margin-top:48px;display:flex;align-items:center;gap:14px;color:var(--lite);font-size:.9rem}.tmdb a{text-decoration:underline}.tmdb img{height:34px;width:auto;max-width:130px;object-fit:contain;flex:none;filter:brightness(0)}#aboutBox .tmdb p{margin:0}.tmdb .sm{font-size:.72rem;margin-top:2px}
.tres{display:grid;gap:6px}.tres button{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#fff;color:var(--slate);border:1px solid var(--line);border-radius:14px;padding:8px 12px}
.tres button:hover{border-color:var(--red)}.tres img,.noimg{width:36px;height:54px;border-radius:6px;object-fit:cover;background:var(--soft);flex:none}
#stills{width:min(900px,95vw);max-height:90vh;overflow:auto}
.sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin-top:12px}
.sgrid button{padding:0;border:0;background:none;border-radius:12px;overflow:hidden;line-height:0;cursor:pointer}
.sgrid img{width:100%;aspect-ratio:16/9;object-fit:cover}.sgrid button:hover{outline:3px solid var(--red)}
