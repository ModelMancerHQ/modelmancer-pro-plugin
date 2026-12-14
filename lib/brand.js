// ModelMancer Pro. Copyright (c) 2026 ModelMancer. All rights reserved. See LICENSE.
const r="https://modelmancer.dev",l=`style-src 'unsafe-inline'; font-src ${r}`,n="cors1",a=(e,t,o)=>`@font-face{font-family:"${e}";font-style:normal;font-weight:${t};font-display:swap;src:url(${r}/fonts/${o}?${n}) format("woff2")}`,i=[a("Plus Jakarta Sans","500 800","plus-jakarta-sans-latin.woff2"),a("Inter","400 700","inter-latin.woff2"),a("JetBrains Mono","400 600","jetbrains-mono-latin.woff2")].join(""),s=`${i}
:root{--bg:#F3F2EE;--paper:#FBFAF7;--ink:#0C0C0D;--ink-2:#2F333B;--mute:#5A606B;--rule:#D9D6CE;--acc:#2563EB;--acc-hover:#1D4ED8;--term:#0B0E15;--term-ink:#E8ECF3;--term-mute:#7D8699;
--sans:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--display:"Plus Jakarta Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 var(--sans);-webkit-font-smoothing:antialiased}
a{color:var(--acc)}a:hover{color:var(--acc-hover)}
.top{display:flex;align-items:center;justify-content:space-between;max-width:760px;margin:0 auto;padding:22px 24px}
.brand{display:inline-flex;align-items:center;gap:10px;font:600 19px var(--display);letter-spacing:-.02em;color:var(--ink);text-decoration:none}
.brand svg{width:30px;height:auto}
main{max-width:760px;margin:0 auto;padding:40px 24px 72px}
.kicker{margin:0 0 14px;font:500 12.5px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--acc)}
h1{margin:0 0 18px;font:800 clamp(34px,6vw,52px)/1.02 var(--display);letter-spacing:-.035em}
h1 em{font-style:normal;color:var(--acc)}
h2{margin:44px 0 10px;font:700 24px/1.2 var(--display);letter-spacing:-.02em}
p{margin:0 0 16px;max-width:62ch;color:var(--ink-2)}
code{font:500 .88em var(--mono);background:var(--paper);border:1px solid var(--rule);border-radius:5px;padding:1px 5px}
.key{margin:6px 0 22px;padding:18px 20px;background:var(--paper);border:1px solid var(--rule);border-radius:12px;font:600 clamp(16px,2.6vw,21px)/1.4 var(--mono);letter-spacing:.02em;word-break:break-all;user-select:all}
.term{margin:6px 0 22px;padding:18px 20px;background:var(--term);border-radius:12px;color:var(--term-ink);font:400 14.5px/1.8 var(--mono);overflow:auto;white-space:pre}
.term .p{color:var(--term-mute)}
.note{padding:14px 18px;border-left:3px solid var(--acc);background:var(--paper);border-radius:0 10px 10px 0}
.btn{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:999px;font:600 16px var(--sans);text-decoration:none;cursor:pointer}
.btn:active{transform:translateY(1px)}
.btn-primary{background:var(--acc);color:#fff}.btn-primary:hover{background:var(--acc-hover);color:#fff}
.btn-ink{background:var(--ink);color:#fff}.btn-ink:hover{background:#26272B;color:#fff}
.btn:disabled{opacity:.45;cursor:default}
.status{min-height:1.6em;font-weight:500}
.steps{display:flex;align-items:flex-end;gap:0;height:46px;margin:0 0 30px}
.steps i{display:block;width:46px;background:#E4E1D9}.steps i:nth-child(1){height:14px}.steps i:nth-child(2){height:26px;background:var(--acc)}.steps i:nth-child(3){height:40px;background:var(--ink)}
.foot{max-width:760px;margin:0 auto;padding:22px 24px 40px;border-top:1px solid var(--rule);font-size:14px;color:var(--mute);display:flex;flex-wrap:wrap;gap:8px 20px}
.foot a{color:var(--mute)}
@media (prefers-reduced-motion:no-preference){.rise{animation:rise .5s cubic-bezier(.2,.7,.2,1) both}@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}}`,p='<svg viewBox="12 16 104 98" aria-hidden="true"><mask id="mm-eye" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><rect width="128" height="128" fill="#fff"/><circle cx="46" cy="31" r="2.6" fill="#000"/></mask><rect x="16" y="104" width="32" height="5" fill="currentColor"/><rect x="48" y="100" width="32" height="9" fill="#2563EB"/><rect x="80" y="96" width="32" height="13" fill="currentColor"/><path d="M54 80 L48 91 L53 100 M68 78 L62 90 L67 100" stroke="currentColor" stroke-width="4.5" stroke-linecap="square"/><polygon points="78,74 108,88 92,88 70,79" fill="currentColor"/><polygon points="56,36 42,60 60,80 94,74 64,64" fill="#2563EB"/><polygon points="22,34 38,28 45,22 57,25 64,36 102,75 64,64 56,36 42,60 44,41 37,36" fill="currentColor" mask="url(#mm-eye)"/></svg>';function c(e){return`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#F3F2EE">${e.head??""}<title>${e.title}</title><style>${s}</style></head>
<body><header class="top"><a class="brand" href="${r}/">${p}ModelMancer</a></header>
<main class="rise">${e.body}</main>
<footer class="foot"><span>ModelMancer</span><a href="${r}/how">How it works</a><a href="${r}/faq">FAQ</a><a href="${r}/privacy">Privacy</a><a href="${r}/terms">Terms</a><a href="${r}/imprint">Imprint</a></footer>${e.script?`<script>${e.script}<\/script>`:""}</body></html>`}export{l as BRAND_CSP,s as BRAND_CSS,i as BRAND_FONTS,p as CROW_SVG,n as FONT_VERSION,r as SITE,c as brandPage};
