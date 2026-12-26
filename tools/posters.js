// Builds the A4 posters. Usage: node tools/posters.js <base-url> <out-dir>   (needs: npm i qrcode)
// Writes poster-N.html (827x1169 CSS px); render each with headless Chrome at 3x for 300 dpi.
const QR = require("qrcode"), fs = require("fs"), path = require("path");
const base = process.argv[2].replace(/\/$/, ""), out = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const font = f => "data:font/woff2;base64," + fs.readFileSync(path.join(process.env.SITE || path.join(__dirname, ".."), "fonts", f)).toString("base64");

const emblem = fs.readFileSync(path.join(process.env.SITE || path.join(__dirname, ".."), "brand", "es-dark.svg"), "utf8");

const POSTERS = [
  ["PEER PRESSURE", "Don't be boring. Everyone's joining in."],
  ["ACADEMIC PRESSURE", "Take one of mine. It'll help you study all night."],
  ["SOCIAL ACCEPTANCE", "If you really trusted me, you'd try it."],
  ["FRIENDSHIP", "Why are you making such a big deal out of it?"],
  ["CURIOSITY", "Aren't you curious? You'll never know until you try."]
];
const chair = hi => `<svg class="${hi ? "hi" : ""}" viewBox="0 0 24 30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><rect x="6" y="2" width="12" height="12" rx="1.5"/><rect x="3" y="15" width="18" height="3.5" rx="1"/><path d="M5 18.5 4 28M19 18.5l1 9.5M9 18.5v5M15 18.5v5"/></svg>`;

(async () => {
  for (const [i, [tag, quote]] of POSTERS.entries()) {
    const n = i + 1, url = `${base}/${n}`;
    const qr = await QR.toString(url, { type: "svg", errorCorrectionLevel: "Q", margin: 0, color: { dark: "#174C35", light: "#FFFFFF" } });
    fs.writeFileSync(path.join(out, `poster-${n}.html`), `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"DM Sans";font-weight:100 1000;src:url(${font("dm-sans-latin-wght-normal.woff2")}) format("woff2")}
*{box-sizing:border-box;margin:0}
html,body{width:827px;height:1169px;overflow:hidden}
body{background:#174C35;color:#FFFFFF;font:400 24px/1.35 "DM Sans";padding:56px 66px 50px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.logo{display:flex;align-items:center;gap:20px}.logo svg{width:92px;height:auto;display:block}
.logo div{text-align:center}.logo b{display:block;font-size:36px;line-height:1.1;font-weight:700}.logo span{font-size:23px;letter-spacing:.1em}
.tag{font-size:21px;font-weight:600;letter-spacing:.05em;text-align:right}
.slogan{margin-top:auto;text-align:center;font-size:27px;font-weight:600;letter-spacing:.06em}
.bubble{background:#FFFFFF;color:#174C35;border-radius:40px;padding:40px 50px;margin-top:36px;font-size:${quote.length > 44 ? 48 : 54}px;line-height:1.18;font-weight:700;letter-spacing:-.015em}
.reply{border:2.5px solid #8BA65A;border-radius:999px;padding:20px 34px;margin-top:26px;font-size:28px}
h1{white-space:nowrap;font-size:64px;line-height:1.05;font-weight:700;letter-spacing:-.025em;margin-top:38px}
.row{display:flex;gap:6px;margin-top:auto;padding-top:20px;color:#8BA65A}
.row svg{width:100%;height:auto}.row .hi{color:#FFFFFF}
.scan{display:flex;align-items:center;gap:40px;margin-top:30px}
.qr{flex:none;background:#FFFFFF;border-radius:28px;padding:34px;width:304px;height:304px}
.qr svg{width:100%;height:100%;display:block}
.cta b{display:block;font-size:46px;line-height:1.1;font-weight:600;letter-spacing:-.015em}
.cta p{margin-top:14px}
</style></head><body>
<div class="top"><div class="logo">${emblem}<div><b>EMPTY SEAT</b><span>YEDİTEPE</span></div></div><p class="tag">0${n} /<br>${tag}</p></div>
<div class="bubble">${quote}</div>
<div class="reply">Your reply…</div>
<h1>What would you say?</h1>
<div class="row">${Array.from({ length: 12 }, (_, k) => chair(k === 7)).join("")}</div>
<div class="scan"><div class="qr">${qr}</div><div class="cta"><b>Scan to practise.</b><p>Open your phone camera and point it at the code.</p></div></div>
<p class="slogan">YOUR PLACE IS STILL HERE.</p>
</body></html>`);
  }
})();
