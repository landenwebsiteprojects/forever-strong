'use strict';
// Export just the Christmas scene and appearance settings as an offline HTML file.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.resolve(__dirname, '../module/webroot', name), 'utf8');

function renderPreview() {
  const html = read('index.html');
  const panel = html.match(/<!-- appearance:start -->([\s\S]+?)<!-- appearance:end -->/)?.[1];
  const scene = html.match(/<div id="holiday-card">.*?<\/div>/)?.[0];
  const css = read('forever.css').split('/* Christmas appearance */')[1];
  if (!scene || !panel || !css || /<(script|iframe|object|embed)\b/i.test(panel)) {
    throw Error('Missing or invalid Christmas presentation markup');
  }
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="theme-color" content="#081915">
<title>ForeverStrong 1.3 · Christmas appearance</title>
<style>
*{box-sizing:border-box}
:root{background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
body{margin:0;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
main{max-width:1000px;margin:0 auto;padding:0 clamp(14px,3vw,28px) 32px}
header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:22px 0}
.identity{display:flex;align-items:center;gap:10px;font-weight:760;letter-spacing:-.045em;font-size:clamp(16px,3vw,22px)}
.identity b,header svg{color:var(--accent)}
header svg{width:1.45em;height:1.45em;flex:none}
.edition{font-size:10px;letter-spacing:.14em;font-weight:650;color:var(--muted)}
#holiday-card{margin-bottom:20px;position:sticky;top:0;z-index:2;background:var(--bg);border-radius:20px}
#appearance{border-radius:20px;border:1px solid var(--line);background:var(--panel);padding:24px}
h2{margin:0 0 16px;font-size:21px;font-weight:700;letter-spacing:-.03em}
button,input{font:inherit}
button{cursor:pointer;color:var(--text);background:var(--surface);border:1px solid var(--line);border-radius:12px;display:flex;min-height:46px;align-items:center;justify-content:center;font-weight:620;touch-action:manipulation;min-width:0}
button:hover{background:var(--accent-soft);border-color:var(--accent)}
.theme-swatches{margin-bottom:10px}
.theme-swatch{display:block;border-radius:50%;background:var(--swatch);border:1px solid #ffffff70}
.setting{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}
.setting small{display:block;color:var(--muted);margin-top:3px}
.setting input[type=color]{width:56px;height:44px;flex:none;padding:4px;border-radius:10px;background:var(--bg);border:1px solid var(--line)}
.appearance-actions{width:100%;margin:20px 0 0;font-size:14px}
@media(min-width:740px){
 #appearance{display:grid;grid-template-columns:1fr 1fr;column-gap:32px}
 #appearance h2,.theme-swatches,#appearance-note,.appearance-actions{grid-column:1/-1}
 #appearance .holiday-density{grid-column:1/-1}
 #appearance .appearance-actions{justify-self:center;max-width:330px}
}
@media(max-width:440px){header{padding:16px 0}.identity{gap:6px}.edition{font-size:9px;letter-spacing:.08em}#holiday-card{margin-bottom:14px}}
@media(max-height:610px),(min-width:740px){#holiday-card{position:relative}}
${css}
</style><script>${read('theme.js')}</script></head>
<body class="app"><main>
<header><div class="identity">
<svg viewBox="0 0 32 32" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">
<path id="arm" d="M16 2v28m-4-25 4 4 4-4m-8 22 4-4 4 4"/><use href="#arm" transform="rotate(60 16 16)"/><use href="#arm" transform="rotate(-60 16 16)"/></svg>
<span>ForeverStrong <b>1.3</b></span></div><span class="edition">UI PREVIEW</span></header>
${scene}<section id="settings">${panel}</section></main>
<script>${read('appearance.js')}</script><script>${read('christmas.js')}</script></body></html>\n`;
}
module.exports = renderPreview;
if (require.main === module) process.stdout.write(renderPreview());
