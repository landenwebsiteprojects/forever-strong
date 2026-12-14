// Decorative, self-contained dashboard artwork. No network or device API.
// Lettering outlined from DM Sans Bold and Cormorant Garamond Bold Italic.
(() => {
 const host=document.getElementById('holiday-card');
 if (!host || !host.attachShadow) return;
 const view=host.attachShadow({mode:'open'});
 view.innerHTML=`<style>
:host {display:block;--radius:20px;container-type:inline-size}
* {box-sizing:border-box}
svg {display:block}
h1 {margin:0}
button {padding:0;cursor:pointer;touch-action:manipulation}
.icon {stroke:currentColor;stroke-linecap:round;fill:none}
.scene {
  position:relative;isolation:isolate;overflow:hidden;direction:ltr;
  background:#092d32;border-radius:var(--radius);aspect-ratio:3.04;contain:paint;
  box-shadow:0 12px 42px #0002;color:#ffedc7;
}
.scene::after {position:absolute;inset:0;content:'';border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px #ffeac442;z-index:5}
.sky,.hills,.weather {position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.sky {background:radial-gradient(ellipse at 74% 81%,#7fa49955,transparent 51%),linear-gradient(170deg,#041c27 3%,#104448 54%,#79b3aa 99%)}
.sky,.hills {filter:hue-rotate(var(--hue,0deg))}
.moon {position:absolute;top:14%;left:60%;width:5.1%;aspect-ratio:1;border-radius:50%;background:linear-gradient(#fff2ca,#ffc984);box-shadow:0 0 22px #ffde8e66,0 0 80px 19px #ffde8e30}
.tree {position:absolute;height:98%;width:34%;right:3%;bottom:0;pointer-events:none}
.tree>svg {height:100%;width:100%;overflow:visible}
.greeting {position:absolute;top:40%;left:31%;width:42%;transform:translate(-50%,-50%);color:#fff1ce;filter:drop-shadow(0 3px 6px #02162277);text-align:center}
.merry {display:flex;align-items:center;justify-content:center;gap:4.6%;color:#ffdf9e;margin-bottom:2.8%}
.merry svg {width:31%}
.merry::before,.merry::after {content:"";height:1px;width:16%;background:linear-gradient(90deg,transparent,#edca87)}
.merry::after {transform:scaleX(-1)}
.greeting>svg {width:100%}
.greeting>.ornament {width:30%;margin:3% auto 0;color:#ffda91}
.weather {overflow:hidden}
.flurry {width:100%;height:200%;position:absolute;top:0;left:0;animation:drift var(--time) linear infinite;will-change:transform}
.twinkle {animation:shine 2.8s ease-in-out infinite alternate}
.twinkle:nth-of-type(even) {animation-delay:-1.5s;animation-duration:3.7s}
@keyframes drift {from {transform:translate3d(0,-50%,0)} to {transform:translate3d(0,0,0)}}
@keyframes shine {from {opacity:.24} to {opacity:1}}
.still .twinkle {animation:none}
.stopped .flurry,.stopped .twinkle {animation-play-state:paused;will-change:auto}
.pause {
  position:absolute;bottom:14px;left:14px;z-index:3;display:grid;place-items:center;
  height:44px;width:44px;border-radius:50%;background:#051e2fc9;border:1px solid #f2fcff55;color:white
}
.pause:focus-visible {outline:3px solid white;outline-offset:2px}
.pause .icon {height:18px;width:18px;stroke-width:2.6}
.pause:disabled {display:none}

@container (max-width:790px) {
 .scene {aspect-ratio:2.25}
 .tree {right:0;width:38%;height:88%}
 .greeting {width:49%;left:31%;top:39%}
 .moon {width:6%}
}
@container (max-width:510px) {
 .scene {aspect-ratio:1.62}
 .tree {width:47%;height:auto;bottom:-1%;right:-4%}
 .greeting {width:53%;left:30.7%;top:35%}
 .moon {left:60%;top:12%;width:7%}
 .merry svg {width:39%}
 .greeting>.ornament {width:38%;margin-top:5%}
 .pause {bottom:8px;left:8px}
}
@media (prefers-reduced-motion:reduce) {
 .twinkle,.flurry {animation:none}
}
:host([data-quiet]) :is(.twinkle,.flurry) {animation:none;will-change:auto}
</style>  <section class="scene" id="scene" aria-labelledby="greeting">
    <div class="sky" aria-hidden="true"></div>
    <div class="moon" aria-hidden="true"></div>
    <svg class="hills" aria-hidden="true" viewBox="0 0 1080 360" preserveAspectRatio="none">
      <defs>
        <linearGradient id="bank" x2=".3" y2="1"><stop stop-color="#e4f4ef"/><stop offset=".4" stop-color="#9fcdd1"/><stop offset="1" stop-color="#568e9e"/></linearGradient>
        <linearGradient id="shore" x2=".12" y2="1"><stop stop-color="#e4f5f2"/><stop offset="1" stop-color="#6ba6b9"/></linearGradient>
        <linearGradient id="alps" x2=".06" y2=".94"><stop stop-color="#a4d6ce"/><stop offset="1" stop-color="#366e78"/></linearGradient>
        <radialGradient id="glow"><stop stop-color="#ffce67" stop-opacity=".85"/><stop offset="1" stop-color="#f99c3c" stop-opacity="0"/></radialGradient>
        <path id="glint" fill="#ffe7aa" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10Z"/>
        <g id="pine">
          <path fill="currentColor" d="M0-92l-9 23 5-2-12 18 8-3-12 18 7-2-12 17 10-2-14 18 9-1-4 5 21-4v9h6v-9l22 4-5-5 9 1-14-18 9 2-10-16 6 1-13-19 9 4-12-18 5 2Z"/>
          <path d="M0-92-9-69l8-7 7 4-6-6zm-6 28-10 11 10-3 4-6 5 4-3-8zm-5 19-9 7 9-1 12-8-10 2 5-8zm17 5 14 2-9-8-8-4zm-16 9-15 8 10-1 11-7 8 5-7-11zm17 3 9 6 8-1-11-8-3-7zM-17-18-29-7l17-5 10-6-11 2 4-6zm24-1 12 10 10 2-17-15 2 5z" fill="#bfdfdb" opacity=".75"/>
        </g>
        <g id="cabin">
          <path fill="#704140" d="M2 5v-44l33-28 31 28v44z"/>
          <path fill="#452f33" d="M66 5v-46h56v46z"/>
          <path fill="#303439" d="M35-68h59l34 31H63Z"/>
          <path fill="#824e41" d="M86-74h13v25H86Z"/>
          <path fill="#e9f4ea" d="M83-71v-6h18v6ZM-9-37l42-38 60 1 37 34q2 6-7 4L63-37 34-62 0-32q-11 4-9-5Z"/>
          <path fill="#abcad1" d="M35-73 64-40l64 1-34-33-8 1 18 20-26-20Z"/>
          <path d="M0-33 34-63l30 26" stroke="#d9873f" stroke-width="2" fill="none"/>
          <path fill="#ffc561" d="M12-28h14v16H12Zm31 0h14v16H43Zm34 0h13v16H77Zm23 0h13v16h-13Z"/><circle cx="34" cy="-43" r="5" fill="#ffdf82"/>
          <path stroke="#673430" stroke-width="1.8" d="M19-28v16m31-16v16m33-16v16m24-16v16M9-21h110"/>
          <ellipse cx="32" cy="-21" rx="47" ry="29" fill="url(#glow)" opacity=".6"/>
          <ellipse cx="94" cy="-21" rx="35" ry="29" fill="url(#glow)" opacity=".42"/>
          <path d="M-6 6Q20-2 43 0T91-1t42 4V9H-6Z" fill="#e1f1e9"/>
        </g>
      </defs>
      <g id="stars"></g>
      <g class="twinkle"><use href="#glint" x="97" y="65"/><use href="#glint" x="579" y="126"/><use href="#glint" x="746" y="43"/><use href="#glint" x="988" y="83"/><use href="#glint" x="204" y="204"/></g>
      <path fill="url(#alps)" d="M0 144 80 224l26-12 76 32 58-13 72 32 62-11 31 6 74-36 16 5 68-47 23 11 87-64 29 27 15-8 81 61 88-61 35 20 93-61 66 43v196H0Z"/>
      <path fill="#c5e1d7" opacity=".91" d="m580 205 93-78 29 27 15-8 81 61-86-40-9 17-27-36-14 24-16-4-44 33 36-35zm330-25 104-75 66 43-47-18 13 22-26-21-10 19-8-14-45 28 21-30zm-435 58 88-58 23 11 17 21-42-18-18 27 7-21z"/>
      <path fill="#275e67" d="M0 187Q92 205 214 258Q290 284 400 271T612 219T845 243L1080 158v202H0Z"/>
      <g id="forest-far"></g>
      <path fill="#417c82" d="M0 213Q190 301 439 271T725 231 1080 195V360H0Z"/>
      <g id="forest-mid"></g>
      <path fill="url(#bank)" d="M0 264Q88 247 255 287T599 267Q795 226 1080 251v109H0Z"/>
      <use href="#cabin" transform="translate(356 293) scale(.41)"/>
      <use href="#cabin" transform="translate(475 287) scale(.55)"/>
      <use href="#cabin" transform="translate(601 282) scale(.93)"/>
      <g id="forest-near"></g>
      <path fill="url(#shore)" d="M0 283Q81 265 223 304T473 302Q560 277 654 290T854 276Q946 249 1080 278v82H0Z"/>
      <path fill="#6899ab" opacity=".58" d="M163 294q154 31 271 11l-94 29zM566 293q69 1 160 32l-140-24-78 3z"/>
      <path fill="url(#bank)" d="M0 302Q106 279 268 320T550 322Q692 269 831 309T1080 283v77H0Z"/>
      <path fill="url(#shore)" d="M0 346Q113 319 294 339T639 332 1080 325v35H0Z"/>
      <path fill="#edf6ef" opacity=".85" d="M430 349q191-51 302-42-158 7-269 43zm-321-49q78 0 203 28-149-27-203-28z"/>
      <g color="#0e4047">
        <use href="#pine" transform="translate(121 300) scale(.82)"/><use href="#pine" transform="translate(74 312) scale(1.4)"/>
        <use href="#pine" transform="translate(22 330) scale(2.15)"/><use href="#pine" transform="translate(1042 293) scale(1.48)"/>
        <use href="#pine" transform="translate(1080 324) scale(2.42)"/>
      </g>
    </svg>
    <div class="tree" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 320 360" fill="none" aria-hidden="true">
<defs>
<linearGradient id="firPine" x1="0" x2=".22" y1="0" y2="1"><stop stop-color="#5fa994"/><stop offset=".55" stop-color="#207365"/><stop offset="1" stop-color="#074642"/></linearGradient>
<linearGradient id="firSnow" x2=".18" y2="1"><stop stop-color="#fffcde"/><stop offset=".55" stop-color="#c4e7de"/><stop offset="1" stop-color="#72b8bd"/></linearGradient>
<linearGradient id="firGold" x1=".2" y1=".05" x2=".8" y2=".95"><stop stop-color="#fffada"/><stop offset=".3" stop-color="#ffde76"/><stop offset=".75" stop-color="#e49233"/><stop offset="1" stop-color="#fcbe51"/></linearGradient>
<radialGradient id="firRed" cx=".31" cy=".19" r=".83"><stop stop-color="#ffa079"/><stop offset=".45" stop-color="#eb443d"/><stop offset=".8" stop-color="#b0172d"/><stop offset="1" stop-color="#791727"/></radialGradient>
<radialGradient id="firGlow"><stop stop-color="#ffd980" stop-opacity=".97"/><stop offset=".22" stop-color="#ffb534" stop-opacity=".58"/><stop offset="1" stop-color="#ffb32a" stop-opacity="0"/></radialGradient>
<radialGradient id="firGround"><stop stop-color="#e5f3ea"/><stop offset=".57" stop-color="#a5d3d3"/><stop offset="1" stop-color="#b6edec" stop-opacity="0"/></radialGradient>
<g id="firBough">
<path fill="#063e3a" d="M0 0 Q27 2 42 13T108 17L94 24L101 26Q93 30 77 29L80 33L63 32L66 36Q54 39 41 36L44 42L30 39L30 44L11 40L0 44Z"/>
<path fill="url(#firPine)" d="M0 0 Q21 4 33 9Q67 28 106 16L88 24L94 25L71 27L76 29Q65 33 49 30L55 34L34 32L38 36L22 34L21 40L0 36Z"/>
<path fill="#61a794" opacity=".72" d="M18 19Q36 32 52 29L41 29L44 32Q26 30 18 19M58 23Q75 26 96 21L81 26L81 24Q65 29 58 23M6 22L26 34L14 31L16 34Z"/>
<path fill="url(#firSnow)" d="M0 1Q9 -6 20 3Q30 4 36 9Q48 9 54 13Q66 18 71 15Q77 14 82 16Q97 16 102 12Q108 10 106 15Q102 20 91 20Q88 26 82 21Q69 24 61 20Q59 27 54 23Q49 18 40 19Q34 26 30 19Q19 18 11 13L0 15Z"/>
<path fill="#fffce9" d="M3 1Q11 -3 20 4Q29 4 36 10Q44 9 55 14Q32 13 29 10Q20 11 3 1M63 16Q71 15 85 16L99 14Q94 18 75 18Z"/>
</g>
<g id="firLight"><circle r="9" fill="url(#firGlow)"/><circle r="1.75" fill="#fff7b9"/></g>
<g id="firGift">
<path fill="#a02236" d="M-22 1H22V34H-22Z"/><path d="M-22 1H12V34H-22Z" fill="#dd3740"/><path fill="#801634" opacity=".5" d="M-22 3H22V11H-22Z"/><rect x="-24" width="48" height="8" rx="1.7" fill="#f45142"/><path d="M-8 0H-1V34H-8Z" fill="url(#firGold)"/><path stroke="#ffd468" stroke-width="2.7" d="M-4 0Q-11 -15 -17 -9T-4 0Q5 -15 10 -9T-4 0Z"/><path stroke="#fff4b9" stroke-width="1.1" d="M-23 1H11M-7 1V33"/><path stroke="#fb9580" d="M-17 15V19M-19 17H-15M5 23V28M3 25H7"/>
</g></defs>
<ellipse cx="160" cy="328" rx="158" ry="31" fill="url(#firGround)"/>
<ellipse cx="160" cy="323" rx="106" ry="13" fill="#084246" opacity=".5"/>
<path fill="#522f2a" d="M151 269H169L175 320H145Z"/><path fill="#bc7749" d="M151 273H156L154 316L148 318Z"/>
<path fill="#073c39" d="M160 32L51 290Q154 326 271 290Z"/>
<use xlink:href="#firBough" transform="translate(160 268) scale(-1.14 1.12) rotate(-2)"/>
<use xlink:href="#firBough" transform="translate(160 267) scale(1.14 1.12) rotate(8)"/>
<use xlink:href="#firBough" transform="translate(160 271) scale(0.78 0.87) rotate(23)"/>
<use xlink:href="#firBough" transform="translate(160 271) scale(-0.78 0.87) rotate(16)"/>
<use xlink:href="#firBough" transform="translate(160 250) scale(-1.04 1.07) rotate(-2)"/>
<use xlink:href="#firBough" transform="translate(160 247) scale(1.00 1.07) rotate(7)"/>
<use xlink:href="#firBough" transform="translate(160 250) scale(0.72 0.84) rotate(17)"/>
<use xlink:href="#firBough" transform="translate(160 250) scale(-0.72 0.84) rotate(19)"/>
<use xlink:href="#firBough" transform="translate(160 227) scale(-0.95 1.02) rotate(7)"/>
<use xlink:href="#firBough" transform="translate(160 226) scale(0.96 1.02) rotate(6)"/>
<use xlink:href="#firBough" transform="translate(160 229) scale(0.66 0.81) rotate(21)"/>
<use xlink:href="#firBough" transform="translate(160 229) scale(-0.66 0.81) rotate(23)"/>
<use xlink:href="#firBough" transform="translate(160 207) scale(-0.87 0.97) rotate(8)"/>
<use xlink:href="#firBough" transform="translate(160 207) scale(0.85 0.97) rotate(3)"/>
<use xlink:href="#firBough" transform="translate(160 208) scale(0.60 0.78) rotate(22)"/>
<use xlink:href="#firBough" transform="translate(160 208) scale(-0.60 0.78) rotate(21)"/>
<use xlink:href="#firBough" transform="translate(160 184) scale(-0.73 0.92) rotate(5)"/>
<use xlink:href="#firBough" transform="translate(160 183) scale(0.74 0.92) rotate(-1)"/>
<use xlink:href="#firBough" transform="translate(160 188) scale(0.54 0.75) rotate(18)"/>
<use xlink:href="#firBough" transform="translate(160 188) scale(-0.54 0.75) rotate(16)"/>
<use xlink:href="#firBough" transform="translate(160 165) scale(-0.64 0.87) rotate(7)"/>
<use xlink:href="#firBough" transform="translate(160 163) scale(0.66 0.87) rotate(6)"/>
<use xlink:href="#firBough" transform="translate(160 167) scale(0.48 0.72) rotate(23)"/>
<use xlink:href="#firBough" transform="translate(160 167) scale(-0.48 0.72) rotate(22)"/>
<use xlink:href="#firBough" transform="translate(160 146) scale(-0.59 0.82) rotate(8)"/>
<use xlink:href="#firBough" transform="translate(160 144) scale(0.55 0.82) rotate(5)"/>
<use xlink:href="#firBough" transform="translate(160 146) scale(0.41 0.69) rotate(20)"/>
<use xlink:href="#firBough" transform="translate(160 146) scale(-0.41 0.69) rotate(18)"/>
<use xlink:href="#firBough" transform="translate(160 120) scale(-0.49 0.77) rotate(4)"/>
<use xlink:href="#firBough" transform="translate(160 124) scale(0.49 0.77) rotate(5)"/>
<use xlink:href="#firBough" transform="translate(160 125) scale(0.35 0.66) rotate(19)"/>
<use xlink:href="#firBough" transform="translate(160 125) scale(-0.35 0.66) rotate(22)"/>
<use xlink:href="#firBough" transform="translate(160 103) scale(-0.40 0.72) rotate(-1)"/>
<use xlink:href="#firBough" transform="translate(160 104) scale(0.39 0.72) rotate(1)"/>
<use xlink:href="#firBough" transform="translate(160 104) scale(0.29 0.63) rotate(18)"/>
<use xlink:href="#firBough" transform="translate(160 104) scale(-0.29 0.63) rotate(18)"/>
<use xlink:href="#firBough" transform="translate(160 80) scale(-0.31 0.67) rotate(10)"/>
<use xlink:href="#firBough" transform="translate(160 81) scale(0.31 0.67) rotate(7)"/>
<use xlink:href="#firBough" transform="translate(160 84) scale(0.23 0.60) rotate(23)"/>
<use xlink:href="#firBough" transform="translate(160 84) scale(-0.23 0.60) rotate(21)"/>
<use xlink:href="#firBough" transform="translate(160 60) scale(-0.24 0.62) rotate(5)"/>
<use xlink:href="#firBough" transform="translate(160 61) scale(0.23 0.62) rotate(4)"/>
<use xlink:href="#firBough" transform="translate(160 63) scale(0.17 0.57) rotate(21)"/>
<use xlink:href="#firBough" transform="translate(160 63) scale(-0.17 0.57) rotate(17)"/>
<use xlink:href="#firBough" transform="translate(160 42) scale(-0.15 0.57) rotate(3)"/>
<use xlink:href="#firBough" transform="translate(160 42) scale(0.15 0.57) rotate(7)"/>
<use xlink:href="#firBough" transform="translate(160 42) scale(0.11 0.54) rotate(19)"/>
<use xlink:href="#firBough" transform="translate(160 42) scale(-0.11 0.54) rotate(16)"/>
<path fill="url(#firSnow)" d="M160 34Q158 48 146 61Q151 60 156 56Q154 62 157 65Q159 61 161 56Q165 62 174 62Q164 53 160 34Z"/>
<g transform="translate(148 83) scale(0.97)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(169 83) scale(1.00)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(133 118) scale(1.05)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(154 118) scale(1.01)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(176 126) scale(1.03)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(124 155) scale(0.98)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(143 153) scale(1.15)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(166 157) scale(1.15)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(196 156) scale(0.80)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(110 189) scale(0.90)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(130 196) scale(0.87)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(161 192) scale(0.88)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(183 198) scale(1.08)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(206 197) scale(0.88)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(98 235) scale(1.11)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(114 236) scale(0.77)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(143 231) scale(0.90)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(171 228) scale(0.86)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(196 228) scale(0.89)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(220 231) scale(0.91)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(74 266) scale(1.02)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(111 277) scale(0.97)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(127 269) scale(1.03)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(161 275) scale(0.88)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(185 266) scale(0.80)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(209 268) scale(0.81)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firGold)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<g transform="translate(238 266) scale(0.81)"><path stroke="#c5944b" d="M0 -5V-11"/><circle cy="1" r="5.9" fill="#053b36" opacity=".48"/><circle r="5.4" fill="url(#firRed)"/><ellipse cx="-1.9" cy="-2.5" rx="1.4" ry="1" fill="#fffde6"/><path d="M-1.6 -6H1.6" stroke="#ffc96c" stroke-width="2"/></g>
<path d="M145.74 68Q155.66 109 174.26 84" stroke="#735329" stroke-width="2.3"/><path d="M145.74 68Q155.66 109 174.26 84" stroke="#ffc766" stroke-width="1.35"/>
<use xlink:href="#firLight" x="145.7" y="68.0"/>
<use xlink:href="#firLight" x="150.1" y="81.8"/>
<use xlink:href="#firLight" x="155.1" y="90.2"/>
<use xlink:href="#firLight" x="160.8" y="93.4"/>
<use xlink:href="#firLight" x="167.2" y="91.4"/>
<use xlink:href="#firLight" x="174.3" y="84.0"/>
<path d="M190.41 107Q165.39 148 129.59 123" stroke="#735329" stroke-width="2.3"/><path d="M190.41 107Q165.39 148 129.59 123" stroke="#ffc766" stroke-width="1.35"/>
<use xlink:href="#firLight" x="190.4" y="107.0"/>
<use xlink:href="#firLight" x="184.0" y="116.2"/>
<use xlink:href="#firLight" x="177.2" y="123.4"/>
<use xlink:href="#firLight" x="170.1" y="128.5"/>
<use xlink:href="#firLight" x="162.7" y="131.5"/>
<use xlink:href="#firLight" x="154.9" y="132.5"/>
<use xlink:href="#firLight" x="146.8" y="131.4"/>
<use xlink:href="#firLight" x="138.4" y="128.2"/>
<use xlink:href="#firLight" x="129.6" y="123.0"/>
<path d="M116.32 146Q154.54 187 203.68 162" stroke="#735329" stroke-width="2.3"/><path d="M116.32 146Q154.54 187 203.68 162" stroke="#ffc766" stroke-width="1.35"/>
<use xlink:href="#firLight" x="116.3" y="146.0"/>
<use xlink:href="#firLight" x="123.4" y="152.9"/>
<use xlink:href="#firLight" x="130.6" y="158.7"/>
<use xlink:href="#firLight" x="138.0" y="163.5"/>
<use xlink:href="#firLight" x="145.6" y="167.1"/>
<use xlink:href="#firLight" x="153.3" y="169.6"/>
<use xlink:href="#firLight" x="161.3" y="171.1"/>
<use xlink:href="#firLight" x="169.4" y="171.5"/>
<use xlink:href="#firLight" x="177.7" y="170.7"/>
<use xlink:href="#firLight" x="186.2" y="168.9"/>
<use xlink:href="#firLight" x="194.8" y="166.0"/>
<use xlink:href="#firLight" x="203.7" y="162.0"/>
<path d="M219.45 185Q165.74 226 100.55 201" stroke="#735329" stroke-width="2.3"/><path d="M219.45 185Q165.74 226 100.55 201" stroke="#ffc766" stroke-width="1.35"/>
<use xlink:href="#firLight" x="219.4" y="185.0"/>
<use xlink:href="#firLight" x="211.7" y="190.5"/>
<use xlink:href="#firLight" x="203.9" y="195.4"/>
<use xlink:href="#firLight" x="195.9" y="199.5"/>
<use xlink:href="#firLight" x="187.8" y="203.0"/>
<use xlink:href="#firLight" x="179.6" y="205.9"/>
<use xlink:href="#firLight" x="171.3" y="208.0"/>
<use xlink:href="#firLight" x="162.9" y="209.5"/>
<use xlink:href="#firLight" x="154.3" y="210.3"/>
<use xlink:href="#firLight" x="145.7" y="210.4"/>
<use xlink:href="#firLight" x="136.9" y="209.9"/>
<use xlink:href="#firLight" x="128.0" y="208.7"/>
<use xlink:href="#firLight" x="118.9" y="206.8"/>
<use xlink:href="#firLight" x="109.8" y="204.2"/>
<use xlink:href="#firLight" x="100.6" y="201.0"/>
<path d="M83.46 224Q153.98 265 236.54 240" stroke="#735329" stroke-width="2.3"/><path d="M83.46 224Q153.98 265 236.54 240" stroke="#ffc766" stroke-width="1.35"/>
<use xlink:href="#firLight" x="83.5" y="224.0"/>
<use xlink:href="#firLight" x="91.8" y="228.6"/>
<use xlink:href="#firLight" x="100.2" y="232.7"/>
<use xlink:href="#firLight" x="108.7" y="236.4"/>
<use xlink:href="#firLight" x="117.3" y="239.6"/>
<use xlink:href="#firLight" x="126.0" y="242.4"/>
<use xlink:href="#firLight" x="134.7" y="244.7"/>
<use xlink:href="#firLight" x="143.6" y="246.6"/>
<use xlink:href="#firLight" x="152.5" y="248.0"/>
<use xlink:href="#firLight" x="161.5" y="248.9"/>
<use xlink:href="#firLight" x="170.6" y="249.4"/>
<use xlink:href="#firLight" x="179.8" y="249.4"/>
<use xlink:href="#firLight" x="189.0" y="249.0"/>
<use xlink:href="#firLight" x="198.4" y="248.1"/>
<use xlink:href="#firLight" x="207.8" y="246.8"/>
<use xlink:href="#firLight" x="217.3" y="245.0"/>
<use xlink:href="#firLight" x="226.9" y="242.7"/>
<use xlink:href="#firLight" x="236.5" y="240.0"/>
<path d="M256.00 263Q166.37 304 63.99 279" stroke="#735329" stroke-width="2.3"/><path d="M256.00 263Q166.37 304 63.99 279" stroke="#ffc766" stroke-width="1.35"/>
<use xlink:href="#firLight" x="256.0" y="263.0"/>
<use xlink:href="#firLight" x="247.0" y="266.9"/>
<use xlink:href="#firLight" x="238.0" y="270.5"/>
<use xlink:href="#firLight" x="228.8" y="273.8"/>
<use xlink:href="#firLight" x="219.6" y="276.8"/>
<use xlink:href="#firLight" x="210.4" y="279.4"/>
<use xlink:href="#firLight" x="201.1" y="281.7"/>
<use xlink:href="#firLight" x="191.7" y="283.6"/>
<use xlink:href="#firLight" x="182.3" y="285.2"/>
<use xlink:href="#firLight" x="172.8" y="286.5"/>
<use xlink:href="#firLight" x="163.2" y="287.5"/>
<use xlink:href="#firLight" x="153.6" y="288.1"/>
<use xlink:href="#firLight" x="143.9" y="288.4"/>
<use xlink:href="#firLight" x="134.1" y="288.4"/>
<use xlink:href="#firLight" x="124.3" y="288.1"/>
<use xlink:href="#firLight" x="114.4" y="287.4"/>
<use xlink:href="#firLight" x="104.4" y="286.4"/>
<use xlink:href="#firLight" x="94.4" y="285.0"/>
<use xlink:href="#firLight" x="84.3" y="283.3"/>
<use xlink:href="#firLight" x="74.2" y="281.3"/>
<use xlink:href="#firLight" x="64.0" y="279.0"/>
<circle cx="160" cy="28" r="28" fill="url(#firGlow)"/>
<path d="M160 6L166 21L183 22L170 33L174 49L160 40L146 49L150 33L137 22L154 21Z" fill="url(#firGold)" stroke="#fff2a0" stroke-linejoin="round" stroke-width="1.5"/>
<path d="M160 6V28L154 21ZM160 28L183 22L170 33ZM160 28L160 40L146 49ZM160 28L137 22L150 33Z" fill="#fff8bf"/>
<path d="M160 28L174 49L160 40Z" fill="#df923e"/>
<g class="twinkle"><circle cx="145.7" cy="68.0" r="13" fill="url(#firGlow)"/><circle cx="160.8" cy="93.4" r="13" fill="url(#firGlow)"/><circle cx="190.4" cy="107.0" r="13" fill="url(#firGlow)"/><circle cx="170.1" cy="128.5" r="13" fill="url(#firGlow)"/><circle cx="146.8" cy="131.4" r="13" fill="url(#firGlow)"/><circle cx="116.3" cy="146.0" r="13" fill="url(#firGlow)"/><circle cx="138.0" cy="163.5" r="13" fill="url(#firGlow)"/><circle cx="161.3" cy="171.1" r="13" fill="url(#firGlow)"/><circle cx="186.2" cy="168.9" r="13" fill="url(#firGlow)"/><circle cx="219.4" cy="185.0" r="13" fill="url(#firGlow)"/><circle cx="195.9" cy="199.5" r="13" fill="url(#firGlow)"/><circle cx="171.3" cy="208.0" r="13" fill="url(#firGlow)"/><circle cx="145.7" cy="210.4" r="13" fill="url(#firGlow)"/><circle cx="118.9" cy="206.8" r="13" fill="url(#firGlow)"/><circle cx="83.5" cy="224.0" r="13" fill="url(#firGlow)"/><circle cx="108.7" cy="236.4" r="13" fill="url(#firGlow)"/><circle cx="134.7" cy="244.7" r="13" fill="url(#firGlow)"/><circle cx="161.5" cy="248.9" r="13" fill="url(#firGlow)"/><circle cx="189.0" cy="249.0" r="13" fill="url(#firGlow)"/><circle cx="217.3" cy="245.0" r="13" fill="url(#firGlow)"/><circle cx="256.0" cy="263.0" r="13" fill="url(#firGlow)"/><circle cx="228.8" cy="273.8" r="13" fill="url(#firGlow)"/><circle cx="201.1" cy="281.7" r="13" fill="url(#firGlow)"/><circle cx="172.8" cy="286.5" r="13" fill="url(#firGlow)"/><circle cx="143.9" cy="288.4" r="13" fill="url(#firGlow)"/><circle cx="114.4" cy="287.4" r="13" fill="url(#firGlow)"/><circle cx="84.3" cy="283.3" r="13" fill="url(#firGlow)"/><circle cx="160" cy="27" r="25" fill="url(#firGlow)"/><path fill="#fff" d="M160 15L162 25L170 27L162 29L160 37L158 29L150 27L158 25Z"/></g>
<g transform="translate(89 293) rotate(-5)"><use xlink:href="#firGift"/></g>
<g transform="translate(52 307) scale(.78) rotate(6)"><use xlink:href="#firGift"/></g>
<g transform="translate(236 292) rotate(5) scale(1.12)"><use xlink:href="#firGift"/></g>
<g transform="translate(203 312) rotate(-5) scale(.67)"><use xlink:href="#firGift"/></g>
<ellipse cx="127" cy="330" rx="93" ry="7.5" fill="url(#firGround)"/><ellipse cx="253" cy="334" rx="55" ry="6" fill="url(#firGround)"/>
</svg></div>
    <h1 class="greeting" id="greeting" aria-label="Merry Christmas" lang="en">
      <span class="merry"><svg aria-hidden="true" viewBox="59 -710 5103 720" fill="currentColor"><path d="M69 0V-700H230L444 -263L656 -700H817V0H682V-470L497 -98H390L204 -470V0ZM1405 0V-700H1865V-591H1540V-408H1835V-303H1540V-109H1865V0ZM2438 0V-700H2699Q2784 -700 2839.0 -671.0Q2894 -642 2921.0 -593.5Q2948 -545 2948 -486Q2948 -430 2922.0 -381.5Q2896 -333 2840.5 -303.5Q2785 -274 2698 -274H2573V0ZM2801 0 2657 -308H2803L2955 0ZM2573 -372H2691Q2752 -372 2781.0 -402.0Q2810 -432 2810 -481Q2810 -530 2781.5 -558.5Q2753 -587 2691 -587H2573ZM3519 0V-700H3780Q3865 -700 3920.0 -671.0Q3975 -642 4002.0 -593.5Q4029 -545 4029 -486Q4029 -430 4003.0 -381.5Q3977 -333 3921.5 -303.5Q3866 -274 3779 -274H3654V0ZM3882 0 3738 -308H3884L4036 0ZM3654 -372H3772Q3833 -372 3862.0 -402.0Q3891 -432 3891 -481Q3891 -530 3862.5 -558.5Q3834 -587 3772 -587H3654ZM4781 0V-246L4545 -700H4698L4863 -354H4836L5000 -700H5152L4916 -246V0Z"/></svg></span>
      <svg aria-hidden="true" viewBox="43.93939393939394 -735.6666666666666 3540.360606060606 758.6666666666666" fill="currentColor"><path d="M320 12Q231 12 175.0 -17.5Q119 -47 91.0 -95.0Q63 -143 56.5 -200.0Q50 -257 60 -313Q74 -390 110.5 -450.0Q147 -510 199.0 -551.5Q251 -593 312.0 -614.5Q373 -636 436 -636Q477 -636 519.5 -627.5Q562 -619 585 -607Q592 -603 593.0 -599.0Q594 -595 593 -584L577 -450Q577 -447 572.0 -447.0Q567 -447 566 -450Q549 -524 504.5 -566.5Q460 -609 395 -609Q338 -609 291.5 -577.5Q245 -546 214.5 -487.5Q184 -429 172 -346Q162 -278 168.0 -217.0Q174 -156 194.0 -109.0Q214 -62 247.5 -35.0Q281 -8 326 -8Q376 -8 428.0 -45.0Q480 -82 538 -160Q541 -164 545.5 -161.5Q550 -159 549 -157L522 -42Q519 -30 516.0 -25.5Q513 -21 504 -19Q454 -2 406.5 5.0Q359 12 320 12ZM633 8Q614 8 607.0 5.5Q600 3 600 0Q600 -4 605.5 -26.0Q611 -48 615 -74L709 -589Q717 -637 704.5 -647.0Q692 -657 651 -637Q647 -636 645.0 -642.0Q643 -648 647 -649L802 -725Q807 -727 811.0 -723.0Q815 -719 814 -717L689 -12Q684 8 633 8ZM892 9Q859 9 849.5 -16.0Q840 -41 849 -89L878 -248Q887 -296 879.5 -319.0Q872 -342 851 -342Q823 -342 792.0 -304.0Q761 -266 734.0 -192.5Q707 -119 689 -12L671 -13Q691 -132 725.5 -218.5Q760 -305 805.5 -352.0Q851 -399 902 -399Q944 -399 961.0 -367.0Q978 -335 966 -267L933 -89Q928 -61 932.5 -51.5Q937 -42 946 -42Q957 -42 970.0 -52.0Q983 -62 999 -77Q1002 -81 1006.5 -77.0Q1011 -73 1007 -69Q976 -32 949.0 -11.5Q922 9 892 9ZM1146 -12 1136 -13Q1146 -66 1159.0 -120.5Q1172 -175 1187.5 -224.0Q1203 -273 1222.0 -311.5Q1241 -350 1263.0 -372.5Q1285 -395 1310 -395Q1326 -395 1343.0 -386.5Q1360 -378 1371.0 -364.0Q1382 -350 1379 -333Q1378 -320 1366.0 -306.0Q1354 -292 1335 -292Q1320 -292 1309.0 -299.5Q1298 -307 1288.5 -314.5Q1279 -322 1268 -322Q1257 -322 1243.0 -300.5Q1229 -279 1214.5 -244.0Q1200 -209 1186.5 -167.5Q1173 -126 1162.5 -85.0Q1152 -44 1146 -12ZM1090 8Q1071 8 1064.0 5.5Q1057 3 1057 0Q1057 -4 1063.0 -26.0Q1069 -48 1073 -74L1114 -297Q1117 -314 1116.0 -324.5Q1115 -335 1110.5 -340.5Q1106 -346 1098 -346Q1089 -346 1074.5 -336.0Q1060 -326 1041 -306Q1037 -302 1033.0 -306.5Q1029 -311 1033 -315Q1069 -358 1098.0 -376.5Q1127 -395 1155 -395Q1177 -395 1188.0 -385.0Q1199 -375 1201.5 -356.0Q1204 -337 1199 -309L1146 -12Q1143 8 1090 8ZM1460 9Q1427 9 1417.0 -16.0Q1407 -41 1417 -89L1458 -297Q1468 -346 1443 -346Q1433 -346 1418.5 -336.0Q1404 -326 1386 -306Q1382 -302 1378.0 -306.5Q1374 -311 1377 -315Q1413 -358 1442.0 -376.5Q1471 -395 1499 -395Q1531 -395 1541.0 -372.5Q1551 -350 1543 -309L1501 -89Q1496 -61 1501.0 -51.5Q1506 -42 1514 -42Q1525 -42 1538.0 -52.0Q1551 -62 1567 -77Q1571 -81 1575.0 -77.0Q1579 -73 1575 -69Q1544 -32 1517.0 -11.5Q1490 9 1460 9ZM1527 -499Q1501 -499 1485.5 -514.0Q1470 -529 1470 -557Q1470 -581 1485.5 -596.0Q1501 -611 1527 -611Q1553 -611 1567.5 -596.0Q1582 -581 1582 -557Q1582 -499 1527 -499ZM1694 11Q1649 11 1618.0 -10.0Q1587 -31 1591 -61Q1594 -81 1607.0 -91.5Q1620 -102 1636 -102Q1656 -102 1667.0 -90.0Q1678 -78 1687.0 -62.5Q1696 -47 1708.0 -35.0Q1720 -23 1742 -23Q1760 -23 1768.0 -33.0Q1776 -43 1779 -63Q1783 -95 1768.5 -117.5Q1754 -140 1730.5 -158.5Q1707 -177 1684.0 -196.0Q1661 -215 1648.0 -238.5Q1635 -262 1641 -295Q1646 -319 1666.0 -342.5Q1686 -366 1718.0 -381.0Q1750 -396 1790 -396Q1837 -396 1864.0 -380.0Q1891 -364 1888 -336Q1885 -316 1871.0 -305.5Q1857 -295 1843 -295Q1819 -295 1809.0 -306.0Q1799 -317 1793.5 -331.5Q1788 -346 1779.0 -357.0Q1770 -368 1747 -368Q1729 -368 1721.0 -358.0Q1713 -348 1711 -337Q1706 -309 1720.5 -287.0Q1735 -265 1759.0 -246.5Q1783 -228 1806.0 -208.0Q1829 -188 1843.0 -164.0Q1857 -140 1851 -108Q1847 -83 1826.0 -55.0Q1805 -27 1771.5 -8.0Q1738 11 1694 11ZM2013 12Q1989 12 1968.0 4.0Q1947 -4 1937.0 -27.0Q1927 -50 1935 -94L1974 -306Q1980 -339 1974.0 -349.0Q1968 -359 1940 -359Q1936 -359 1936.5 -367.0Q1937 -375 1940 -375Q1988 -375 2018.5 -402.0Q2049 -429 2067 -463Q2069 -467 2078.0 -465.5Q2087 -464 2086 -460L2024 -111Q2018 -76 2030.0 -59.5Q2042 -43 2073 -43Q2093 -43 2113.5 -52.0Q2134 -61 2157 -80Q2159 -82 2163.5 -78.0Q2168 -74 2165 -71Q2119 -27 2083.5 -7.5Q2048 12 2013 12ZM2165 -337Q2164 -337 2145.5 -340.0Q2127 -343 2100.5 -346.0Q2074 -349 2046 -349L2048 -378Q2082 -378 2110.0 -380.0Q2138 -382 2159.0 -384.0Q2180 -386 2191 -386Q2196 -386 2197.5 -382.0Q2199 -378 2198 -374Q2197 -366 2186.5 -351.5Q2176 -337 2165 -337ZM2723 9Q2689 9 2680.0 -16.0Q2671 -41 2679 -89L2709 -248Q2717 -296 2711.0 -319.0Q2705 -342 2685 -342Q2661 -342 2632.0 -305.5Q2603 -269 2576.0 -196.0Q2549 -123 2531 -12L2513 -13Q2533 -135 2567.0 -221.5Q2601 -308 2645.0 -353.5Q2689 -399 2737 -399Q2776 -399 2792.5 -367.0Q2809 -335 2796 -267L2764 -89Q2759 -61 2763.5 -51.5Q2768 -42 2777 -42Q2788 -42 2800.5 -52.0Q2813 -62 2829 -77Q2833 -81 2837.0 -77.0Q2841 -73 2837 -69Q2806 -32 2779.0 -11.5Q2752 9 2723 9ZM2253 8Q2234 8 2227.0 5.5Q2220 3 2220 0Q2220 -4 2225.5 -26.0Q2231 -48 2235 -74L2276 -297Q2285 -346 2261 -346Q2251 -346 2236.5 -336.0Q2222 -326 2203 -306Q2200 -302 2196.0 -306.5Q2192 -311 2195 -315Q2231 -358 2260.0 -376.5Q2289 -395 2317 -395Q2349 -395 2359.0 -372.5Q2369 -350 2361 -309L2309 -12Q2304 8 2253 8ZM2475 8Q2456 8 2449.0 5.5Q2442 3 2442 0Q2442 -4 2447.5 -26.0Q2453 -48 2457 -74L2490 -250Q2499 -299 2491.0 -320.5Q2483 -342 2463 -342Q2437 -342 2407.5 -303.0Q2378 -264 2352.0 -190.5Q2326 -117 2309 -12L2291 -13Q2310 -132 2343.5 -218.5Q2377 -305 2421.5 -352.0Q2466 -399 2516 -399Q2554 -399 2571.5 -368.0Q2589 -337 2577 -269L2531 -12Q2528 8 2475 8ZM2926 13Q2892 13 2872.5 -11.5Q2853 -36 2861 -91Q2868 -142 2895.5 -195.5Q2923 -249 2963.5 -295.5Q3004 -342 3049.5 -370.5Q3095 -399 3137 -399Q3157 -399 3178.0 -391.5Q3199 -384 3214.5 -367.5Q3230 -351 3232 -324L3172 -357Q3189 -359 3207.5 -373.0Q3226 -387 3239 -407Q3241 -410 3246.5 -408.0Q3252 -406 3251 -404L3193 -89Q3184 -42 3204 -42Q3214 -42 3228.0 -51.5Q3242 -61 3258 -77Q3261 -80 3265.0 -76.0Q3269 -72 3266 -69Q3235 -32 3207.5 -11.5Q3180 9 3154 9Q3122 9 3110.5 -14.5Q3099 -38 3107 -89L3132 -229L3153 -246Q3129 -164 3091.0 -106.0Q3053 -48 3010.0 -17.5Q2967 13 2926 13ZM2990 -60Q3014 -60 3038.0 -79.0Q3062 -98 3082.5 -128.0Q3103 -158 3117.5 -191.5Q3132 -225 3137 -253Q3145 -298 3131.0 -324.0Q3117 -350 3087 -350Q3059 -350 3032.0 -327.0Q3005 -304 2984.0 -264.0Q2963 -224 2954 -172Q2944 -109 2956.0 -84.5Q2968 -60 2990 -60ZM3380 11Q3335 11 3304.0 -10.0Q3273 -31 3277 -61Q3280 -81 3293.0 -91.5Q3306 -102 3322 -102Q3342 -102 3353.0 -90.0Q3364 -78 3373.0 -62.5Q3382 -47 3394.0 -35.0Q3406 -23 3428 -23Q3446 -23 3454.0 -33.0Q3462 -43 3465 -63Q3469 -95 3454.5 -117.5Q3440 -140 3416.5 -158.5Q3393 -177 3370.0 -196.0Q3347 -215 3334.0 -238.5Q3321 -262 3327 -295Q3332 -319 3352.0 -342.5Q3372 -366 3404.0 -381.0Q3436 -396 3476 -396Q3523 -396 3550.0 -380.0Q3577 -364 3574 -336Q3571 -316 3557.0 -305.5Q3543 -295 3529 -295Q3505 -295 3495.0 -306.0Q3485 -317 3479.5 -331.5Q3474 -346 3465.0 -357.0Q3456 -368 3433 -368Q3415 -368 3407.0 -358.0Q3399 -348 3397 -337Q3392 -309 3406.5 -287.0Q3421 -265 3445.0 -246.5Q3469 -228 3492.0 -208.0Q3515 -188 3529.0 -164.0Q3543 -140 3537 -108Q3533 -83 3512.0 -55.0Q3491 -27 3457.5 -8.0Q3424 11 3380 11Z"/></svg>
      <svg class="ornament" aria-hidden="true" viewBox="0 0 160 23" fill="currentColor">
        <path d="M0 12 63 11v1ZM160 12l-63-1v1ZM80 0q1 10 9 11.5-8 1-9 11.5-1-10-9-11.5Q79 10 80 0Z"/>
        <circle cx="66" cy="11.5" r="1.9"/><circle cx="94" cy="11.5" r="1.9"/>
      </svg>
    </h1>
    <div class="weather" aria-hidden="true"></div>
    <button class="pause" id="pause" aria-label="Pause animation">
      <svg aria-hidden="true" viewBox="0 0 24 24" class="icon"><path d="M8 5v14m8-14v14"/></svg>
    </button>
  </section>
`;
 const byId=id=>view.getElementById(id);
 const scene=byId('scene');
// The same seed gives each scene a consistent silhouette, even after a reload.
let seed = 251226;
function random() {
  seed = (Math.imul(seed,1664525)+1013904223)>>>0;
  return seed/4294967296;
}
const ns = 'http://www.w3.org/2000/svg';
function shape(parent,tag,attrs) {
  const node = document.createElementNS(ns,tag);
  for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
  parent.appendChild(node);
  return node;
}
function landscape() {
  for (let i=0; i<88; i++) {
    const x = Math.floor(random()*1080), y = Math.floor(random()*200);
    if (x>85 && x<560 && y>55) continue;
    shape(byId('stars'),'circle',{cx:x,cy:y,r:(.45+random()*1.22).toFixed(2),fill:'#ffefc7',opacity:(.32+random()*.64).toFixed(2)});
  }
  function forest(name,start,end,pace,ground,lo,hi,color) {
    const layer = byId('forest-'+name);
    for (let x=start; x<end; x+=pace*(.6+random()*.75)) {
      const size = lo+random()*(hi-lo);
      const y = ground(x) + random()*6;
      shape(layer,'use',{href:'#pine',color,transform:'translate('+Math.round(x)+' '+Math.round(y)+') scale('+size.toFixed(2)+')'});
    }
  }
  forest('far',-5,1090,12,x=>246-38*Math.cos(x/127),.21,.5,'#326d71');
  forest('mid',-5,1078,17,x=>274-22*Math.cos(x/128),.29,.58,'#215961');
  for (const [left,right,y,low,high] of [[15,210,292,.48,.87],[216,338,310,.32,.56],
    [415,459,309,.34,.57],[553,586,294,.38,.76],[738,1075,289,.56,1.22]]) {
    forest('near',left,right,23,()=>y,low,high,'#103f47');
  }
}

// Duplicate the snow field so the two composited layers loop without a seam.
const snowFields = [];
function makeWeather() {
  const weather = scene.querySelector('.weather');
  for (let layer=0; layer<2; layer++) {
    const sheet = shape(weather,'svg',{viewBox:'0 0 1080 720',preserveAspectRatio:'none',class:'flurry'});
    sheet.style.setProperty('--time',layer?'13s':'23s');
    const field = shape(sheet,'g',{id:'flakes-'+layer,fill:'#fffdf3'});
    shape(sheet,'use',{href:'#flakes-'+layer,y:360});
    const groups = [];
    for (let i=0; i<20; i++) {
      const cluster=shape(field,'g',{});
      groups.push(cluster);
      for (let j=0; j<(layer?3:7); j++) {
        const radius = (layer ? 1.55 : .72)+random()*(layer?1.52:1.13);
        const x = Math.floor(random()*1080);
        shape(cluster,'circle',{cx:x,cy:(4+random()*352).toFixed(1),r:radius.toFixed(2),
          opacity:(.28+random()*(x>85&&x<600?.24:.57)).toFixed(2)});
      }
    }
    snowFields.push(groups);
  }
}


 const play=byId('pause');
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const snow=document.getElementById('holiday-snow');
 const lights=document.getElementById('holiday-lights');
 const amount=document.getElementById('holiday-amount');
 const storageKey='fs-holiday-display-1';
 let visible=true, paused=false;
 try {
   const saved=JSON.parse(window.fsTheme.storage.read(storageKey));
   if (saved && typeof saved.lights==='boolean') lights.checked=saved.lights;
   if (saved && Number.isInteger(saved.snow)) snow.value=saved.snow;
   paused=saved?.paused===true;
 } catch { /* Retain visual defaults if host storage is unavailable. */ }

 function render(){
   const quiet=preference.matches || document.body.classList.contains('reduce-motion');
   host.toggleAttribute('data-quiet',quiet);
   scene.classList.toggle('stopped',paused || !visible || document.hidden || quiet);
   scene.classList.toggle('still',!lights.checked);
   play.disabled=quiet || (!lights.checked && snow.valueAsNumber===0);
   play.title=paused?'Play animation':'Pause animation';
   play.setAttribute('aria-label',play.title);
   play.querySelector('path').setAttribute('d',paused?'M7 4L19 12L7 20Z':'M8 5v14m8-14v14');
   amount.value=snow.value+'%';
   snow.setAttribute('aria-valuetext',amount.value);
   scene.querySelector('.weather').hidden=snow.valueAsNumber===0;
   for(const layer of snowFields)layer.forEach((group,i)=>{
     group.style.display=i<snow.valueAsNumber/5?'':'none';
   });
 }
 function save(){
   render();
   window.fsTheme.storage.write(storageKey, JSON.stringify({snow:snow.valueAsNumber, lights:lights.checked, paused}));
 }
 function matchSky(){
   const accent=window.fsTheme?.read().accent;
   scene.style.setProperty('--hue',accent==='#a4deff'?'36deg':accent==='#ffb4bb'?'141deg':'0deg');
 }
 document.addEventListener('fs-theme-change',matchSky);
 matchSky();
 landscape();
 makeWeather();
 lights.addEventListener('change',save);
 // Show the live density while dragging, then persist the final value once.
 snow.addEventListener('input',render);
 snow.addEventListener('change',save);
 play.addEventListener('click',()=>{paused=!paused;save();});
 document.getElementById('reset-appearance').addEventListener('click',()=>{
   paused=false;lights.checked=true;snow.value=60;save();
 });
 new MutationObserver(render).observe(document.body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',render);
 if (preference.addEventListener) preference.addEventListener('change',render);
 else preference.addListener(render);
 if ('IntersectionObserver' in window) {
   new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;render();}).observe(host);
 }
 render();
})();
