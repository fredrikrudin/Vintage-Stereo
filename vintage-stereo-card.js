/*!
 * Vintage Stereo Card for Home Assistant
 * A late-80s hi-fi receiver style Lovelace card for Spotify and internet radio.
 * https://github.com/fredrikrudin/Vintage-Stereo
 * License: CC BY-NC 4.0
 */

const VS_VERSION = "2.1.0";

/* ------------------------------------------------------------------ */
/*  Seven-segment renderer                                             */
/* ------------------------------------------------------------------ */

const SEG_MAP = {
  "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc",
  "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg",
  "-": "g", " ": "", "_": "d",
  A: "abcefg", b: "cdefg", C: "adef", c: "deg", d: "bcdeg", E: "adefg",
  F: "aefg", H: "bcefg", h: "cefg", L: "def", n: "ceg", o: "cdeg",
  P: "abefg", r: "eg", S: "afgcd", t: "defg", U: "bcdef", u: "cde", y: "bcdfg",
};

function hSeg(x1, x2, cy) {
  return `${x1},${cy} ${x1 + 1.6},${cy - 1.6} ${x2 - 1.6},${cy - 1.6} ${x2},${cy} ${x2 - 1.6},${cy + 1.6} ${x1 + 1.6},${cy + 1.6}`;
}
function vSeg(cx, y1, y2) {
  return `${cx},${y1} ${cx + 1.6},${y1 + 1.6} ${cx + 1.6},${y2 - 1.6} ${cx},${y2} ${cx - 1.6},${y2 - 1.6} ${cx - 1.6},${y1 + 1.6}`;
}
const SEG_POLY = {
  a: hSeg(3.5, 16.5, 2), g: hSeg(3.5, 16.5, 18), d: hSeg(3.5, 16.5, 34),
  f: vSeg(2, 3.5, 16.5), b: vSeg(18, 3.5, 16.5),
  e: vSeg(2, 19.5, 32.5), c: vSeg(18, 19.5, 32.5),
};

/** Render a string such as "99.30", "12:45" or "P3" as an SVG seven-segment display. */
function segmentSVG(text, digits) {
  const cells = [];
  for (const ch of String(text)) {
    if (ch === "." && cells.length && cells[cells.length - 1].type === "d") {
      cells[cells.length - 1].dp = true;
    } else if (ch === ":") {
      cells.push({ type: "colon" });
    } else {
      cells.push({ type: "d", ch, dp: false });
    }
  }
  // Left-pad with blank digits to a fixed width so the display does not jump.
  const digitCount = cells.filter((c) => c.type === "d").length;
  if (digits && digitCount < digits) {
    for (let i = 0; i < digits - digitCount; i++) cells.unshift({ type: "d", ch: " ", dp: false });
  }
  let x = 0;
  let out = "";
  for (const c of cells) {
    if (c.type === "colon") {
      out += `<g transform="translate(${x},0)"><circle cx="3" cy="11" r="1.7" class="on"/><circle cx="3" cy="25" r="1.7" class="on"/></g>`;
      x += 7;
      continue;
    }
    const lit = SEG_MAP[c.ch] ?? SEG_MAP[c.ch.toUpperCase()] ?? SEG_MAP[c.ch.toLowerCase()] ?? "";
    let g = "";
    for (const s of "abcdefg") {
      g += `<polygon points="${SEG_POLY[s]}" class="${lit.includes(s) ? "on" : "off"}"/>`;
    }
    g += `<circle cx="21.5" cy="34" r="1.6" class="${c.dp ? "on" : "off"}"/>`;
    out += `<g transform="translate(${x},0)">${g}</g>`;
    x += 25;
  }
  return `<svg viewBox="-2 0 ${x + 2} 36" preserveAspectRatio="xMinYMid meet"><g transform="skewX(-7) translate(4,0)">${out}</g></svg>`;
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */

const STYLE = `
:host { display:block; }
* { box-sizing:border-box; }

.theme-technics {
  --key1:#e4e5e8; --key2:#a3a6ab; --key-side:#55585d; --key-text:#18191b; --key-down1:#c4c6ca; --key-down2:#8d9095;
  --face1:#2c2c30; --face2:#121214; --label:#c9ccd1; --label-dim:#80858c;
  --vfd:#7cecff; --vfd2:#ffb04a; --glass:#03090c; --led:#ff3a2a;
  --btn1:#3b3b40; --btn2:#18181b; --btn-text:#d4d7db; --trim:#5b5e63;
  --knob1:#e9eaec; --knob2:#8d9096; --knob3:#c5c7cb; --knob-ring:#0b0b0c;
}
.theme-onkyo {
  --key1:#37332e; --key2:#1b1916; --key-side:#050404; --key-text:#d8bd84; --key-down1:#2a2723; --key-down2:#121110;
  --face1:#1f1c19; --face2:#0c0b0a; --label:#d8bd84; --label-dim:#8c7955;
  --vfd:#ffaa33; --vfd2:#ff5f3a; --glass:#0d0602; --led:#ff7b22;
  --btn1:#2f2b27; --btn2:#151311; --btn-text:#dcc28c; --trim:#6a5a3c;
  --knob1:#3d3935; --knob2:#141210; --knob3:#2a2724; --knob-ring:#000;
}
.theme-silver {
  --key1:#f4f4f6; --key2:#c3c5c9; --key-side:#7d8086; --key-text:#1b1c1e; --key-down1:#dcdde0; --key-down2:#aeb0b4;
  --face1:#e3e4e6; --face2:#a7a9ad; --label:#1b1c1e; --label-dim:#55585d;
  --vfd:#6ff2d4; --vfd2:#ffb04a; --glass:#020d0a; --led:#ff3a2a;
  --btn1:#f0f0f2; --btn2:#b9bbbf; --btn-text:#1e1f22; --trim:#7d8086;
  --knob1:#ffffff; --knob2:#9a9da2; --knob3:#d6d7da; --knob-ring:#5a5c60;
}
.theme-champagne {
  --key1:#f1e8cf; --key2:#c3b186; --key-side:#7a6a48; --key-text:#2b2316; --key-down1:#ddd0ae; --key-down2:#ad9a6e;
  --face1:#e0d2ae; --face2:#ae9a6c; --label:#2b2316; --label-dim:#5e5136;
  --vfd:#8ef3ff; --vfd2:#ffb04a; --glass:#030b0e; --led:#ff3a2a;
  --btn1:#eadfc3; --btn2:#b9a67a; --btn-text:#2b2316; --trim:#857452;
  --knob1:#f7efd9; --knob2:#a8956a; --knob3:#d9cba7; --knob-ring:#6e5f3f;
}

ha-card { display:block; contain:inline-size; min-width:0;
  overflow:hidden; border-radius:var(--ha-card-border-radius, 12px);
  background:#000; padding:0;
}
.unit {
  container-type:inline-size;
  position:relative; padding:14px 16px 12px;
  color:var(--label);
  font-family:"Helvetica Neue", Helvetica, Arial, sans-serif;
  background:
    repeating-linear-gradient(0deg, rgba(255,255,255,.035) 0 1px, rgba(0,0,0,.035) 1px 2px),
    linear-gradient(180deg, var(--face1), var(--face2));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.18), inset 0 -2px 0 rgba(0,0,0,.4);
}
.unit::before, .unit::after { /* rack-style end cheeks */
  content:""; position:absolute; top:0; bottom:0; width:6px;
  background:linear-gradient(90deg, rgba(0,0,0,.45), rgba(255,255,255,.08), rgba(0,0,0,.45));
}
.unit::before { left:0; } .unit::after { right:0; }

/* --- header strip ------------------------------------------------ */
.head { display:flex; align-items:baseline; justify-content:space-between; gap:12px;
  padding:0 4px 8px; border-bottom:1px solid color-mix(in srgb, var(--label) 18%, transparent); }
.brand { font-weight:800; letter-spacing:.32em; font-size:15px; text-transform:uppercase; }
.model { font-size:10px; letter-spacing:.18em; color:var(--label-dim); text-transform:uppercase; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.model b { color:var(--label); font-weight:700; margin-left:8px; letter-spacing:.12em; }

/* --- main row ---------------------------------------------------- */
.main { display:grid; grid-template-columns:auto 1fr; grid-template-areas:"power vfd";
  gap:14px; align-items:center; padding:12px 4px 10px; }
.power-col { grid-area:power; } .vfd { grid-area:vfd; }
[hidden] { display:none !important; }

.power-col { display:flex; flex-direction:column; align-items:center; gap:10px; }
.phones { width:20px; height:20px; border-radius:50%;
  background:radial-gradient(circle, #000 0 30%, #777 32% 46%, #222 50% 100%);
  box-shadow: inset 0 1px 2px rgba(0,0,0,.8), 0 1px 0 rgba(255,255,255,.15); }
.tiny { font-size:8px; letter-spacing:.16em; color:var(--label-dim); text-transform:uppercase; text-align:center; line-height:1.3; }

/* --- cassette deck piano keys ------------------------------------ */
.deck { display:flex; padding:3px 3px 7px; border-radius:4px;
  background:linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.35));
  box-shadow:inset 0 2px 4px rgba(0,0,0,.85), 0 1px 0 rgba(255,255,255,.12); }
.key { all:unset; cursor:pointer; position:relative; width:46px; height:40px; -webkit-tap-highlight-color:transparent;
  display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px;
  background:linear-gradient(180deg, var(--key1), var(--key2));
  border-left:1px solid rgba(0,0,0,.55);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(0,0,0,.25), 0 4px 0 var(--key-side), 0 6px 4px rgba(0,0,0,.45);
  transition:transform .06s, box-shadow .06s, background .06s; }
.key:first-child { border-left:none; border-radius:3px 0 0 3px; }
.key:last-child { border-radius:0 3px 3px 0; }
.key svg { width:14px; height:10px; fill:var(--key-text); }
.key .kl { font-size:6.5px; font-weight:700; letter-spacing:.16em; color:var(--key-text); opacity:.85; }
.key:active, .key.pressed, .key.down {
  transform:translateY(3px);
  background:linear-gradient(180deg, var(--key-down1), var(--key-down2));
  box-shadow:inset 0 1px 2px rgba(0,0,0,.35), 0 1px 0 var(--key-side), 0 2px 2px rgba(0,0,0,.4); }
.key.down::after { content:""; position:absolute; top:4px; right:5px; width:4px; height:4px; border-radius:50%;
  background:var(--led); box-shadow:0 0 4px var(--led); }
.key[data-key="play"].down::after { background:#3cff6b; box-shadow:0 0 4px #3cff6b; }
.key:focus-visible { outline:1px solid var(--vfd); outline-offset:1px; z-index:1; }
.deck-wrap .group-title { margin-bottom:2px; }

/* --- knob row ----------------------------------------------------- */
/* INPUT and VOLUME side by side (narrow: first row; wide: at the right like an amplifier) */
.knobrow { display:grid; width:100%; grid-template-columns:1fr 1fr; justify-items:center; align-items:end; gap:10px 6px; }
.knobrow [data-el="in-sel"] { order:1; } .knobrow .knob-col { order:2; }
.knobrow [data-el="spk-sel"] { order:3; } .knobrow [data-el="fn-sel"] { order:4; }
@container (min-width: 700px) {
  .knobrow { display:flex; flex-wrap:nowrap; justify-content:space-between; }
  .knobrow [data-el="spk-sel"] { order:1; } .knobrow [data-el="fn-sel"] { order:2; }
  .knobrow [data-el="in-sel"] { order:3; } .knobrow .knob-col { order:4; }
}
/* SPEAKERS buttons: green LED = main speaker, red = joined */
.spk-group .btn.spk .cap { min-width:26px; }
.spk-group .btn.spk .lbl { max-width:64px; }
.spk-group .btn.spk.master .lbl { color:var(--label); font-weight:700; }
.spk-group .btn.spk.master .led.on { background:#3cff6b; box-shadow:0 0 4px #3cff6b, 0 0 8px #3cff6b; }

/* --- compact layout ---------------------------------------------- */
.unit.compact { padding:8px 10px 8px; }
.compact .head { padding:0 2px 5px; }
.compact .brand { font-size:11px; letter-spacing:.26em; }
.compact .model { font-size:8px; }
.compact .model span { display:none; }
.compact .main { grid-template-columns:1fr; grid-template-areas:"vfd"; padding:7px 2px 5px; }
.compact .power-col { display:none; }
.compact .vfd { padding:5px 8px; }
.compact .ind { font-size:7px; gap:2px 7px; }
.compact .mid { margin:3px 0 2px; gap:8px; }
.compact .seg { height:22px; }
.compact .line1 { font-size:12px; }
.compact .line2 { font-size:9px; }
.compact .lower { gap:8px; margin-top:2px; }
.compact .spectrum { height:18px; gap:1px; }
.compact .bar { width:3px; }
.compact .scale { height:22px; }
.compact .scale .nums { font-size:7px; }
.compact .times { font-size:8px; }
.compact .progress { height:4px; }
.compact .controls { padding:6px 2px 0; gap:6px 12px; }
.compact .knobrow { display:flex; width:100%; justify-content:space-around; align-items:flex-end; gap:4px; flex-wrap:wrap; }
.compact .knobrow .rsel { zoom:.62; }
.compact .knobrow .knob-col { zoom:.62; }
.compact .knob-minmax { display:none; }
.unit.compact .knob-col { flex-direction:column; gap:2px; }
.compact .key { width:34px; height:28px; gap:2px; }
.compact .key svg { width:11px; height:8px; }
.compact .key .kl { font-size:5.5px; }
.compact .deck { padding:2px 2px 5px; }
.compact .group-title { font-size:7px; }
.compact .btn .cap { height:13px; min-width:24px; font-size:8px; padding:0 4px; }
.compact .btn .lbl { font-size:6.5px; max-width:46px; }
.compact .footer { display:none; }
.compact .br-list { min-height:120px; }
.compact .jog { width:84px; height:84px; }

/* --- micro layout (display only) --------------------------------- */
.unit.micro { padding:6px; }
.micro .head, .micro .controls, .micro .footer, .micro .power-col, .micro .knob-col { display:none !important; }
.micro .main { padding:0; grid-template-columns:1fr; grid-template-areas:"vfd"; }
.micro .vfd { -webkit-user-select:none; user-select:none; -webkit-touch-callout:none; touch-action:manipulation;
  transition:color .25s, box-shadow .25s, transform .08s; }
.micro .vfd.hold { transform:scale(.985); }
.micro .vfd.flash { color:var(--vfd2); animation:vs-flash .38s ease-out; }
@keyframes vs-flash {
  0% { box-shadow:inset 0 2px 6px rgba(0,0,0,.9), 0 0 0 1px var(--vfd2), 0 0 18px var(--vfd2); }
  100% { box-shadow:inset 0 2px 6px rgba(0,0,0,.9), inset 0 0 0 1px rgba(0,0,0,.8), 0 1px 0 rgba(255,255,255,.12); }
}
.micro .vfd.flash .ind .alt, .micro .vfd.flash .bar .peak { color:var(--vfd); }

/* --- analog design ------------------------------------------------ */
.analog-style .vfd:not(.br-list) { display:none; }
.analog { grid-area:vfd; display:flex; flex-direction:column; gap:10px; min-width:0; }
.dial { display:flex; gap:0; border-radius:3px; overflow:hidden;
  box-shadow: inset 0 2px 5px rgba(0,0,0,.85), 0 1px 0 rgba(255,255,255,.35); }
.dial-glass { position:relative; flex:1; height:74px; min-width:0;
  background:
    linear-gradient(180deg, rgba(255,255,255,.07), rgba(255,255,255,0) 35%),
    radial-gradient(120% 90% at 50% 40%, #26302b 0%, #121614 70%);
  transition:filter .6s; }
.dial-band, .dial-unit { position:absolute; font-size:9px; font-weight:700; letter-spacing:.08em; color:#cfd8d2; opacity:.75; }
.dial-band { left:8px; } .dial-unit { right:8px; }
.dial-band.fm, .dial-unit.fm { top:14px; } .dial-band.am, .dial-unit.am { top:50px; font-size:8px; }
.dial-track { position:absolute; left:34px; right:42px; top:6px; bottom:6px; }
.dial-row { position:absolute; left:0; right:0; font-size:10px; color:#dfe7e2; text-shadow:0 0 4px rgba(200,255,220,.25); }
.dial-row span { position:absolute; transform:translateX(-50%); }
.dial-row.fm { top:6px; font-weight:600; } .dial-row.am { top:42px; font-size:8px; opacity:.7; }
.dial-ticks { position:absolute; left:0; right:0; top:26px; height:12px;
  background:
    repeating-linear-gradient(90deg, rgba(223,231,226,.7) 0 1px, transparent 1px calc(100% / 41)),
    linear-gradient(transparent 5px, rgba(223,231,226,.5) 5px 6px, transparent 6px);
  -webkit-mask:linear-gradient(transparent 0 2px, #000 2px); }
.dial-needle { position:absolute; top:-4px; bottom:-4px; width:3px; margin-left:-1.5px; border-radius:1px;
  background:linear-gradient(180deg, #f4fff8, #c9ffe0 60%, #f4fff8);
  box-shadow:0 0 6px #bfffd8, 0 0 16px rgba(150,255,200,.7), 0 0 30px rgba(150,255,200,.35);
  transition:left 1.4s cubic-bezier(.25,.9,.3,1), opacity .5s; }
.dial-meter { width:110px; flex:none; display:grid; grid-template-columns:auto 1fr; align-content:center; gap:4px 6px; padding:6px 10px;
  background:radial-gradient(120% 90% at 50% 40%, #1e2622, #0f1211 75%); border-left:1px solid rgba(0,0,0,.6); }
.dial-meter small { font-size:7px; letter-spacing:.12em; color:#aeb8b2; align-self:center; }
.sig { display:flex; gap:3px; } .sig i { width:9px; height:4px; border-radius:1px; background:#3b2a12; }
.sig i.on { background:#ffb347; box-shadow:0 0 5px #ffb347; }
.lamps { display:contents; }
.lamp { width:7px; height:7px; border-radius:50%; background:#2a1a1a; justify-self:center; }
.lamp.tuned.on { background:#47ff7d; box-shadow:0 0 6px #47ff7d, 0 0 12px #47ff7d; }
.lamp.stereo.on { background:#ff3b5c; box-shadow:0 0 6px #ff3b5c, 0 0 12px #ff3b5c; }
.analog.lamp-off .dial-glass { filter:brightness(.45) saturate(.5); }
.analog.lamp-off .dial-needle { opacity:.25; }
.analog:not(.tuner) .dial-needle { opacity:.55; }

.ampwin { display:flex; align-items:center; gap:16px; padding:7px 12px; border-radius:3px;
  background:linear-gradient(180deg, #151817, #0c0e0d);
  box-shadow: inset 0 2px 5px rgba(0,0,0,.85), 0 1px 0 rgba(255,255,255,.35); }
.vus { flex:1; min-width:0; display:grid; gap:3px; }
.vu { display:flex; align-items:center; gap:6px; }
.vu b { font-size:8px; color:#aeb8b2; width:8px; }
.vu-bar { flex:1; display:grid; grid-template-columns:repeat(16, 1fr); gap:2px; }
.vu-bar i { height:6px; border-radius:1px; background:#14261a; }
.vu-bar i:nth-child(n+11) { background:#2c2410; } .vu-bar i:nth-child(n+14) { background:#2c1212; }
.vu-bar i.on { background:#3dff7a; box-shadow:0 0 4px #3dff7a; }
.vu-bar i:nth-child(n+11).on { background:#ffb02e; box-shadow:0 0 4px #ffb02e; }
.vu-bar i:nth-child(n+14).on { background:#ff3b2f; box-shadow:0 0 4px #ff3b2f; }
.vu-scale { display:flex; justify-content:space-between; padding-left:14px; font-size:7px; color:#8d978f; }
.fnlamps { flex:none; display:flex; flex-direction:column; gap:4px; align-items:flex-start; }
.fnlamps small { font-size:7px; letter-spacing:.18em; color:#8d978f; }
.fnlamps div { display:flex; gap:10px; }
.fnlamps span { position:relative; font-size:8px; letter-spacing:.08em; color:#aeb8b2; padding-bottom:9px; }
.fnlamps span i { position:absolute; left:50%; bottom:0; width:10px; height:3px; margin-left:-5px; border-radius:1px; background:#2c1212; }
.fnlamps span.on { color:#e8eee9; }
.fnlamps span.on i { background:#ff2d55; box-shadow:0 0 5px #ff2d55, 0 0 10px #ff2d55; }

.tape { display:flex; align-items:stretch; gap:10px; }
.tape .label { flex:1; min-width:0; padding:5px 10px; border-radius:2px;
  background:repeating-linear-gradient(180deg, transparent 0 13px, rgba(120,90,60,.18) 13px 14px), linear-gradient(180deg, #f3ead2, #e6dabb);
  box-shadow:0 1px 2px rgba(0,0,0,.5), inset 0 0 0 1px rgba(0,0,0,.15);
  color:#2b3a78; font-family:"Bradley Hand", "Segoe Print", "Comic Sans MS", cursive; }
.tape .label .line { white-space:nowrap; overflow:hidden; }
.tape .t1 { font-size:14px; line-height:17px; font-weight:700; }
.tape .t2 { font-size:11px; line-height:14px; opacity:.85; }
.tape .t1 > span, .tape .t2 > span { display:inline-block; }
.tape .t1.scroll > span, .tape .t2.scroll > span { padding-left:100%; animation:vs-marquee var(--dur, 12s) linear infinite; }
.counter { flex:none; display:flex; align-items:center; gap:2px; padding:4px 8px; border-radius:2px; position:relative;
  background:linear-gradient(180deg, var(--btn1), var(--btn2)); box-shadow:inset 0 1px 2px rgba(0,0,0,.4); }
.counter b { width:13px; height:20px; display:flex; align-items:center; justify-content:center; border-radius:2px;
  background:linear-gradient(180deg, #000 0%, #2a2a2a 45%, #2a2a2a 55%, #000 100%); color:#f2f2f2;
  font:700 13px/1 "Courier New", monospace; box-shadow:inset 0 0 2px rgba(0,0,0,.9); }
.counter small { position:absolute; bottom:-11px; left:0; right:0; text-align:center; font-size:6.5px; letter-spacing:.16em; color:var(--label-dim); }
.analog.lamp-off .tape .label { opacity:.75; }

/* compact / narrow analog */
.compact .dial-glass { height:58px; }
.compact .dial-row.fm { font-size:8.5px; top:4px; } .compact .dial-ticks { top:20px; } .compact .dial-row.am { top:33px; }
.compact .dial-band.am, .compact .dial-unit.am { top:40px; } .compact .dial-band.fm, .compact .dial-unit.fm { top:10px; }
.compact .dial-meter { width:104px; padding:4px 8px; gap:3px 5px; }
.compact .dial-meter small { font-size:6px; letter-spacing:.06em; }
.compact .ampwin { padding:5px 10px; } .compact .tape .t1 { font-size:12px; }
.micro .analog { gap:6px; }
@container (max-width: 560px) {
  .dial-meter { width:30px; padding:6px 4px; grid-template-columns:1fr; justify-items:center; gap:7px; }
  .dial-meter small { display:none; }
  .sig { flex-direction:column-reverse; gap:2px; } .sig i { width:12px; height:3px; }
  .dial-track { left:30px; right:44px; }
  .dial-unit { right:5px; }
  .dial-row.fm span:nth-child(even) { display:none; }
  .dial-row.am span:nth-child(2), .dial-row.am span:nth-child(3), .dial-row.am span:nth-child(5), .dial-row.am span:nth-child(7) { display:none; }
  .ampwin { flex-direction:column; align-items:stretch; gap:8px; }
  .fnlamps div { gap:8px; flex-wrap:wrap; }
}

/* --- cassette deck design (early-80s silver deck) ----------------- */
.cassette-style .head, .cassette-style .main, .cassette-style .controls, .cassette-style .footer { display:none; }
.cdeck { display:grid; grid-template-columns:64px minmax(250px, 1.4fr) auto minmax(250px, 1.25fr);
  grid-template-areas:"left well keys right" "spk spk spk spk"; gap:12px 20px; align-items:start; padding:6px 2px 2px; }
.cdeck small { font-size:8px; letter-spacing:.08em; color:var(--label); text-transform:uppercase; white-space:nowrap; font-weight:600; }
.cd-led { display:inline-block; width:16px; height:4px; border-radius:1px; background:#173a22; box-shadow:inset 0 1px 1px rgba(0,0,0,.6); }
.cd-led.on { background:#46ff83; box-shadow:0 0 5px #46ff83, 0 0 10px #46ff83; }
.cd-led.red { background:#3d1512; } .cd-led.red.on { background:#ff4a3a; box-shadow:0 0 5px #ff4a3a, 0 0 10px #ff4a3a; }
.cd-led.green.on { background:#7dff4a; box-shadow:0 0 5px #7dff4a, 0 0 10px #7dff4a; }

.cd-left { grid-area:left; display:flex; flex-direction:column; align-items:center; gap:5px; padding-top:10px; }
.cd-left .gap { margin-top:14px; }
.cd-power { all:unset; cursor:pointer; width:52px; height:15px; border-radius:2px;
  background:linear-gradient(180deg, #ecebe6, #b9b7ae); box-shadow:inset 0 0 0 2px rgba(120,110,60,.5), 0 2px 0 rgba(0,0,0,.35); }
.cd-power.on { transform:translateY(1px); box-shadow:inset 0 0 0 2px rgba(120,110,60,.5), 0 1px 0 rgba(0,0,0,.35); }
.cd-onoff { display:grid; grid-template-columns:auto auto; gap:1px 8px; font-size:7px; color:var(--label); align-items:center; }
.cd-onoff i { width:6px; height:4px; background:var(--label); clip-path:polygon(0 100%, 30% 0, 70% 0, 100% 100%); }
.cd-onoff i.lo { height:2px; }
.cd-left .phones { width:26px; height:26px; background:radial-gradient(circle, #000 0 32%, #6d6440 36% 46%, #1b1b1b 52% 100%); }
.cd-badge { margin-top:18px; padding:2px 5px; background:#6fc3e6; color:rgba(255,255,255,.75); font:900 11px/1 "Arial Black", Arial, sans-serif;
  letter-spacing:.02em; box-shadow:inset 0 0 0 2px #4fa9d0; text-shadow:0 0 1px #3a8fb5; }

.cd-well { grid-area:well; }
.cd-door { border-radius:2px; background:linear-gradient(180deg, #f3f3f1, #cfd0ce);
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.2), 0 2px 3px rgba(0,0,0,.35); overflow:hidden; }
.cd-series { padding:5px 0 4px; text-align:center; color:#15171a; font:700 italic 15px/1 "Old English Text MT", "UnifrakturMaguntia", "Georgia", serif;
  background:linear-gradient(180deg, #fafaf8, #dcdcd9); border-bottom:1px solid rgba(0,0,0,.25); }
.cd-glass { margin:0 8px; padding:8px 22px; background:linear-gradient(180deg, #8d9194, #6f7477); box-shadow:inset 0 2px 6px rgba(0,0,0,.55); }
.cassette { position:relative; max-width:520px; margin:0 auto; border-radius:3px; padding:6px 10px 6px;
  background:linear-gradient(180deg, #141414, #232323 50%, #161616); box-shadow:0 0 0 1px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.08); }
.cassette::after { content:""; position:absolute; inset:0; border-radius:3px; pointer-events:none;
  background:linear-gradient(165deg, rgba(255,255,255,.14), rgba(255,255,255,0) 35%, rgba(255,255,255,0) 70%, rgba(255,255,255,.06)); }
.cs-window { position:relative; height:66px; display:flex; justify-content:space-around; align-items:center; }
.cs-lamp { position:absolute; left:50%; top:4px; bottom:4px; width:44px; margin-left:-22px; border-radius:50%;
  background:radial-gradient(ellipse at 50% 45%, rgba(255,214,150,.85), rgba(255,170,70,.35) 35%, rgba(255,150,40,0) 70%); filter:blur(1px); }
.cdeck.off .cs-lamp { opacity:.15; }
.reel { position:relative; width:62px; height:62px; z-index:1; }
.reel .pack { position:absolute; left:50%; top:50%; width:var(--pack, 75%); height:var(--pack, 75%); transform:translate(-50%,-50%); border-radius:50%;
  background:radial-gradient(circle, #2a1d14 0 52%, #3b2a1d 53%, #2c1f15 70%, #20160f); box-shadow:0 0 0 1px rgba(0,0,0,.5); transition:width 1s, height 1s; }
.reel .hub { position:absolute; inset:17px; border-radius:50%; background:radial-gradient(circle, #1a1a1a 0 34%, #e9e9e6 36% 100%);
  box-shadow:0 0 0 2px #cfcfcb, 0 0 0 3px rgba(0,0,0,.45); }
.reel .hub i { position:absolute; left:50%; top:50%; width:3px; height:5px; margin:-2.5px 0 0 -1.5px; background:#e9e9e6; border-radius:1px; }
.reel .hub i:nth-child(1) { transform:rotate(0deg) translateY(-5px); } .reel .hub i:nth-child(2) { transform:rotate(60deg) translateY(-5px); }
.reel .hub i:nth-child(3) { transform:rotate(120deg) translateY(-5px); } .reel .hub i:nth-child(4) { transform:rotate(180deg) translateY(-5px); }
.reel .hub i:nth-child(5) { transform:rotate(240deg) translateY(-5px); } .reel .hub i:nth-child(6) { transform:rotate(300deg) translateY(-5px); }
.reel.run .hub { animation:vs-reel 1.8s linear infinite; }
@keyframes vs-reel { to { transform:rotate(360deg); } }
.cs-label { position:relative; z-index:2; text-align:center; margin-top:-2px; color:#c9b45a; font-family:"Georgia", serif; }
.cs-label .cs-t1, .cs-label .cs-t2 { white-space:nowrap; overflow:hidden; }
.cs-label .cs-t1 > span, .cs-label .cs-t2 > span { display:inline-block; }
.cs-label .scroll > span { padding-left:100%; animation:vs-marquee var(--dur, 12s) linear infinite; }
.cs-t1 { font-size:13px; line-height:16px; font-style:italic; font-weight:700; } .cs-t2 { font-size:9px; line-height:12px; letter-spacing:.1em; text-transform:uppercase; min-height:12px; }
.cd-plate { position:relative; display:flex; align-items:center; gap:12px; padding:10px 14px 12px; margin-top:2px;
  background:linear-gradient(180deg, #f1f1ef, #d4d5d2); border-top:1px solid rgba(255,255,255,.6); }
.cd-plate .screw { width:18px; height:18px; border-radius:50%; flex:none;
  background:radial-gradient(circle at 40% 35%, #fff, #c9c9c6 55%, #8d8d8a); box-shadow:0 1px 2px rgba(0,0,0,.45); }
.cd-plate .screw:last-child { margin-left:auto; }
.cd-plate b { font:italic 900 20px/1 "Times New Roman", Georgia, serif; color:#101113; letter-spacing:-.01em; }
.cd-model { font-size:9px; letter-spacing:.06em; color:#1d1f22; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

.cd-keys { grid-area:keys; display:flex; flex-direction:column; gap:6px; padding-top:4px; }
.cd-row { display:flex; gap:10px; align-items:flex-end; }
.cd-k { display:flex; flex-direction:column; align-items:center; gap:3px; }
.cd-bracket { height:6px; margin:0 20px -2px; border:1px solid var(--label); border-top:none; opacity:.6; }
.pkey { all:unset; cursor:pointer; position:relative; width:42px; height:58px; box-sizing:border-box; border-radius:2px;
  background:linear-gradient(90deg, #d8cd9c, #efe6bf 30%, #efe6bf 70%, #d1c591);
  box-shadow:inset 0 0 0 1px rgba(110,95,40,.45), 0 1px 0 rgba(255,255,255,.5); -webkit-tap-highlight-color:transparent; }
.pkey::after { content:""; position:absolute; left:50%; top:20px; bottom:4px; width:12px; margin-left:-6px; background:#1d1a14; border-radius:1px; }
.pkey .cap { position:absolute; left:3px; right:3px; top:3px; height:20px; z-index:1; border-radius:2px 2px 1px 1px;
  background:linear-gradient(180deg, #c9c4b6, #a8a295 60%, #8e897d);
  box-shadow:0 3px 0 #6f6a5f, 0 4px 3px rgba(0,0,0,.35); transition:transform .08s; }
.pkey:active .cap, .pkey.pressed .cap { transform:translateY(6px); }
.pkey.down .cap { transform:translateY(30px); box-shadow:0 1px 0 #6f6a5f, 0 2px 2px rgba(0,0,0,.35); }
.pkey:focus-visible, .flat:focus-visible, .mini:focus-visible { outline:1px solid var(--vfd); outline-offset:2px; }
.cd-counter { display:flex; flex-direction:column; align-items:center; gap:4px; }
.cd-counter .counter { padding:2px; background:#050505; border-radius:1px; gap:1px; }
.cd-counter .counter b { background:linear-gradient(180deg, #000, #1b1b1b 45%, #2a2a2a 50%, #1b1b1b 55%, #000); color:#f4f4f4; width:14px; height:22px; font-size:14px; }
.mini { all:unset; cursor:pointer; width:22px; height:18px; border-radius:2px; background:linear-gradient(180deg, #3a3a3c, #121213);
  box-shadow:0 2px 0 #000, inset 0 1px 0 rgba(255,255,255,.2); }
.mini.big { width:26px; height:20px; }
.mini:active { transform:translateY(2px); box-shadow:none; }

.cd-right { grid-area:right; display:flex; flex-direction:column; gap:14px; min-width:0; }
.cd-top { display:flex; gap:14px; align-items:flex-start; }
.cd-memory { display:flex; flex-direction:column; align-items:center; gap:4px; }
.cd-meter { flex:1; min-width:0; display:grid; gap:6px; padding:14px 14px; border-radius:2px;
  background:linear-gradient(180deg, #120b07, #050302); box-shadow:inset 0 0 0 3px #2b2b2b, inset 0 3px 8px rgba(0,0,0,.9), 0 1px 0 rgba(255,255,255,.4); }
.cd-ch { display:flex; align-items:center; gap:8px; }
.cd-tag { flex:none; font-size:8px; letter-spacing:.06em; color:#f4efe4; border:1px solid #f4efe4; padding:0 3px; line-height:11px; }
.cd-bar { flex:1; display:flex; gap:2px; align-items:stretch; height:11px; }
.cdeck .cd-bar i, .cdeck .cd-bar i:nth-child(n) { background:#3a1f0c; border-radius:0; box-shadow:none; }
.cd-bar i.t { width:3px; } .cd-bar i.w { flex:1; margin-left:1px; }
.cdeck .cd-bar i.on { background:#ffb347; box-shadow:0 0 4px #ff9a2e; }
.cd-scale { display:flex; justify-content:space-between; padding-left:46px; font:700 9px/1 "Helvetica Neue", Arial, sans-serif; color:#ffb347; text-shadow:0 0 4px rgba(255,150,40,.6); }
.cd-bottom { display:flex; gap:16px; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; }
.cd-flat { display:flex; gap:8px; }
@container (min-width: 821px) { .cd-flat small:not(.sub) { font-size:7px; } .flat { width:46px; } .cd-knobs .rsel { zoom:.72; } .cd-knobs .knob-col { zoom:.7; } }
.cd-flat > div { display:flex; flex-direction:column; align-items:center; gap:4px; }
.cd-flat small { text-align:center; } .cd-flat small.sub { font-size:7px; color:var(--label-dim); }
.flat { all:unset; cursor:pointer; width:52px; height:15px; border-radius:2px;
  background:linear-gradient(180deg, #ece3bd, #c9bd8e); box-shadow:inset 0 0 0 2px rgba(110,95,40,.45), 0 2px 0 rgba(0,0,0,.35); }
.flat:active { transform:translateY(1px); box-shadow:inset 0 0 0 2px rgba(110,95,40,.45); }
.cd-knobs { display:flex; align-items:flex-end; gap:6px; }
.cd-knobs .rsel { zoom:.85; } .cd-knobs .knob-col { zoom:.85; }
.cd-knobs .knob-minmax { display:none; }
.cd-mic { display:flex; flex-direction:column; align-items:center; gap:6px; }
.cd-mic .phones { width:24px; height:24px; background:radial-gradient(circle, #000 0 32%, #6d6440 36% 46%, #1b1b1b 52% 100%); }
.cd-speakers { grid-area:spk; }
.cd-speakers .spk-group { border-top:1px solid color-mix(in srgb, var(--label) 14%, transparent); padding-top:8px; }

@container (max-width: 820px) {
  .cdeck { grid-template-columns:auto 1fr; grid-template-areas:"left well" "keys right" "spk spk"; }
  .cd-mic { display:none; }
}
@container (max-width: 560px) {
  /* level meter on top, above the cassette */
  .cdeck { grid-template-columns:1fr; grid-template-areas:"meter" "well" "keys" "mem" "bottom" "left" "spk"; }
  .cd-right, .cd-top { display:contents; }
  .cd-meter { grid-area:meter; } .cd-memory { grid-area:mem; } .cd-bottom { grid-area:bottom; }
  .cd-keys { align-items:center; }
  .cd-top { flex-direction:column-reverse; align-items:stretch; }
  .cd-memory { flex-direction:row; justify-content:center; }
  .cd-memory .cd-onoff { display:none; }
  .cd-bottom { justify-content:center; }
  .cd-left { flex-direction:row; flex-wrap:wrap; justify-content:center; gap:8px; padding-top:0; }
  .cd-left .gap { margin-top:0; } .cd-badge { margin-top:0; }
  .cd-scale span:nth-child(even) { visibility:hidden; }
  .cd-glass { padding:8px 10px; } .reel { width:54px; height:54px; } .reel .hub { inset:15px; }
}
.compact .cs-window { height:50px; } .compact .reel { width:46px; height:46px; } .compact .reel .hub { inset:13px; }
.compact .pkey { width:34px; height:46px; } .compact .pkey.down .cap { transform:translateY(22px); }

.micro .cdeck { grid-template-columns:1fr; grid-template-areas:"well"; padding:0; }
.micro .cdeck > :not(.cd-well) { display:none; }
.micro .cd-plate { display:none; }

/* --- memory scan browser popup ----------------------------------- */
.browser { position:absolute; inset:0; z-index:5; display:flex; flex-direction:column; gap:10px; padding:14px 16px 12px;
  background:
    repeating-linear-gradient(0deg, rgba(255,255,255,.035) 0 1px, rgba(0,0,0,.035) 1px 2px),
    linear-gradient(180deg, var(--face1), var(--face2));
  animation:vs-pop .18s ease-out; }
@keyframes vs-pop { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:none; } }
.br-head { display:flex; justify-content:space-between; align-items:baseline; gap:10px; padding:0 4px 8px;
  border-bottom:1px solid color-mix(in srgb, var(--label) 18%, transparent); }
.br-title { font-weight:800; letter-spacing:.3em; font-size:12px; }
.br-sub { font-size:9px; letter-spacing:.16em; color:var(--label-dim); text-transform:uppercase; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.br-body { flex:1; min-height:0; display:grid; grid-template-columns:1fr auto; gap:16px; align-items:stretch; padding:0 4px; }
.br-list { grid-area:auto; display:flex; flex-direction:column; min-height:170px; padding:8px 10px; cursor:default; }
.br-rows { flex:1; display:flex; flex-direction:column; justify-content:center; }
.br-row { display:flex; align-items:center; gap:6px; height:19px; font-family:"Courier New", Courier, monospace; font-weight:700;
  font-size:13px; letter-spacing:.1em; text-transform:uppercase; white-space:nowrap; cursor:pointer; opacity:.38; }
.br-row .t { overflow:hidden; text-overflow:ellipsis; flex:1; min-width:0; }
.br-row .m { width:12px; flex:none; }
.br-row .k { flex:none; font-size:10px; opacity:.8; }
.br-row.sel { opacity:1; text-shadow:0 0 3px currentColor, 0 0 10px color-mix(in srgb, currentColor 60%, transparent); }
.br-row.sel .m::before { content:"▶"; font-size:10px; color:var(--vfd2); text-shadow:0 0 5px var(--vfd2); }
.br-row:hover { opacity:.75; } .br-row.sel:hover { opacity:1; }
.br-status { display:flex; justify-content:space-between; font-size:9px; font-weight:700; letter-spacing:.12em; padding-top:4px;
  border-top:1px solid color-mix(in srgb, var(--vfd) 20%, transparent); }
.br-ctl { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; }
.jog { position:relative; width:112px; height:112px; touch-action:none; cursor:grab; outline:none; }
.jog .knob-skirt { inset:0; }
.jog .knob { inset:5px; }
.jog .knob-dimple { inset:5px; transition:none; transform:none; }
.jog .knob-dimple::after { width:16px; height:16px; margin-left:-8px; top:12px;
  background:radial-gradient(circle at 40% 35%, rgba(0,0,0,.55), rgba(0,0,0,.2) 70%);
  box-shadow:inset 0 1px 2px rgba(0,0,0,.5), 0 1px 0 rgba(255,255,255,.35); }
.br-btns { display:flex; gap:6px; margin-top:4px; }
.btn.browse-open .cap { min-width:46px; }

@container (max-width: 420px) {
  .br-body { grid-template-columns:1fr; grid-template-rows:1fr auto; }
  .br-ctl { flex-direction:row; flex-wrap:wrap; gap:12px; }
}

/* --- rotary selector knobs (input / speakers) ------------------- */
.rsel { display:flex; flex-direction:column; align-items:center; gap:0; }
.rsel-wrap { position:relative; width:150px; height:96px; outline:none; }
.rsel-wrap:focus-visible { filter:drop-shadow(0 0 4px var(--vfd)); }
.rsel-knob { position:absolute; left:52px; top:44px; width:46px; height:46px; touch-action:none; cursor:grab; }
.rsel-knob .knob-skirt { inset:0; }
.rsel-knob .knob { inset:3px; }
.rsel-pointer { position:absolute; inset:3px; border-radius:50%; transition:transform .25s cubic-bezier(.3,1.4,.5,1); }
.rsel-pointer::after { content:""; position:absolute; left:50%; top:2px; width:3px; height:12px; margin-left:-1.5px; border-radius:1px;
  background:rgba(0,0,0,.7); box-shadow:0 1px 0 rgba(255,255,255,.35); }
.theme-onkyo .rsel-pointer::after { background:var(--led); box-shadow:0 0 5px var(--led); }
.rsel-opt { position:absolute; width:0; height:0; }
.rsel-dot { position:absolute; width:5px; height:5px; margin:-2.5px 0 0 -2.5px; border-radius:50%; background:var(--label-dim); opacity:.7; }
.rsel-opt.on .rsel-dot { background:var(--led); opacity:1; box-shadow:0 0 4px var(--led), 0 0 8px var(--led); }
.rsel-lbl { position:absolute; white-space:nowrap; max-width:72px; overflow:hidden; text-overflow:ellipsis; cursor:pointer;
  font-size:7.5px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--label-dim); padding:2px 1px; }
.rsel-opt.on .rsel-lbl { color:var(--label); }
.rsel-lbl:hover { color:var(--label); }

/* --- VFD --------------------------------------------------------- */
.vfd {
  position:relative; min-width:0; border-radius:4px; padding:8px 12px 8px;
  background:radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--vfd) 9%, var(--glass)), var(--glass) 70%);
  box-shadow: inset 0 2px 6px rgba(0,0,0,.9), inset 0 0 0 1px rgba(0,0,0,.8), 0 1px 0 rgba(255,255,255,.12);
  color:var(--vfd); overflow:hidden; user-select:none;
}
.vfd::after { /* mesh grid + glass glare */
  content:""; position:absolute; inset:0; pointer-events:none;
  background:
    linear-gradient(165deg, rgba(255,255,255,.08) 0%, rgba(255,255,255,0) 38%),
    repeating-linear-gradient(0deg, rgba(0,0,0,.28) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(90deg, rgba(0,0,0,.28) 0 1px, transparent 1px 3px);
}
.glow { text-shadow:0 0 3px currentColor, 0 0 10px color-mix(in srgb, currentColor 60%, transparent); }
.ghost { opacity:.13; text-shadow:none; }
.unit.standby .vfd .dim-standby { opacity:.13; text-shadow:none; }

.ind { display:flex; flex-wrap:wrap; gap:4px 10px; font-size:9px; font-weight:700; letter-spacing:.12em; }
.ind span { transition:opacity .2s; }
.ind .alt { color:var(--vfd2); }

.mid { display:grid; grid-template-columns:auto 1fr; gap:12px; align-items:center; margin:6px 0 4px; }
.seg { height:36px; display:flex; align-items:flex-end; gap:4px; }
.seg svg { height:100%; width:auto; overflow:visible; }
.seg .on { fill:currentColor; filter:drop-shadow(0 0 2px currentColor); }
.seg .off { fill:currentColor; opacity:.09; }
.unitlbl { font-size:9px; font-weight:700; letter-spacing:.1em; padding-bottom:2px; }
.seg.small { height:20px; }

.texts { min-width:0; }
.line { white-space:nowrap; overflow:hidden; font-family:"Courier New", Courier, monospace; font-weight:700; text-transform:uppercase; letter-spacing:.14em; }
.line1 { font-size:17px; line-height:1.25; }
.line2 { font-size:11px; line-height:1.3; opacity:.85; }
.line > span { display:inline-block; }
.line.scroll > span { padding-left:100%; animation:vs-marquee var(--dur, 12s) linear infinite; }
@keyframes vs-marquee { from { transform:translateX(0); } to { transform:translateX(-100%); } }

.lower { display:grid; grid-template-columns:auto 1fr; gap:12px; align-items:end; margin-top:4px; }
.spectrum { display:flex; gap:2px; height:30px; align-items:flex-end; }
.bar { position:relative; width:5px; height:100%;
  background:repeating-linear-gradient(0deg, currentColor 0 2px, transparent 2px 3px); opacity:1; }
.bar::before { content:""; position:absolute; inset:0;
  background:repeating-linear-gradient(0deg, var(--glass) 0 2px, transparent 2px 3px); opacity:.87; }
.bar .lit { position:absolute; left:0; right:0; bottom:0; height:0%;
  background:repeating-linear-gradient(0deg, currentColor 0 2px, transparent 2px 3px);
  filter:drop-shadow(0 0 2px currentColor); }
.bar .peak { position:absolute; left:0; right:0; height:2px; bottom:0; background:var(--vfd2); box-shadow:0 0 4px var(--vfd2); }
.bar.hi .lit { background:repeating-linear-gradient(0deg, currentColor 0 2px, transparent 2px 3px); }

.scale { position:relative; height:30px; min-width:0; }
.scale .ticks { position:absolute; left:0; right:0; bottom:9px; height:8px;
  background:repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px calc(100% / 41));
  opacity:.55; }
.scale .ticks.major { height:12px; background:repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px calc(100% / 5.125)); opacity:.8; }
.scale .nums { position:absolute; left:0; right:0; bottom:0; height:9px; font-size:8px; font-weight:700; }
.scale .nums span { position:absolute; transform:translateX(-50%); }
.scale .needle { position:absolute; top:0; bottom:8px; width:2px; margin-left:-1px; background:var(--vfd2);
  box-shadow:0 0 6px var(--vfd2); transition:left .9s cubic-bezier(.3,.9,.3,1); }
.scale .band { position:absolute; top:0; left:0; font-size:8px; font-weight:700; letter-spacing:.1em; }
.progress { display:flex; gap:2px; height:6px; margin-bottom:4px; }
.progress i { flex:1; background:currentColor; opacity:.12; }
.progress i.on { opacity:1; box-shadow:0 0 4px currentColor; }
.times { display:flex; justify-content:space-between; font-size:9px; font-weight:700; letter-spacing:.1em; margin-bottom:2px; }
.scalewrap { min-width:0; }

/* --- knob -------------------------------------------------------- */
.knob-col { display:flex; flex-direction:column; align-items:center; gap:4px; }
.knob-wrap { position:relative; width:118px; height:118px; touch-action:none; cursor:grab; outline:none; }
.knob-wrap:focus-visible { filter:drop-shadow(0 0 4px var(--vfd)); }
.knob-ticks { position:absolute; inset:0; border-radius:50%;
  background:repeating-conic-gradient(from -150deg, var(--label) 0 1.2deg, transparent 1.2deg 15deg);
  -webkit-mask:radial-gradient(circle, transparent 0 53px, #000 54px 58px, transparent 59px);
          mask:radial-gradient(circle, transparent 0 53px, #000 54px 58px, transparent 59px);
  opacity:.6; }
.knob-ticks::after { content:""; position:absolute; inset:0; border-radius:50%;
  background:conic-gradient(from 150deg, var(--face2) 0 60deg, transparent 60deg); }
.knob-skirt { position:absolute; inset:11px; border-radius:50%;
  background:var(--knob-ring);
  box-shadow:0 6px 10px rgba(0,0,0,.55), 0 2px 3px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.2); }
.knob { position:absolute; inset:15px; border-radius:50%;
  background:
    radial-gradient(circle at 50% 50%, transparent 0 60%, rgba(0,0,0,.25) 61%, transparent 63%),
    conic-gradient(from 0deg, var(--knob1), var(--knob2) 12%, var(--knob3) 25%, var(--knob1) 38%, var(--knob2) 50%, var(--knob3) 63%, var(--knob1) 75%, var(--knob2) 88%, var(--knob1));
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.35), inset 0 -3px 6px rgba(0,0,0,.3), inset 0 3px 5px rgba(255,255,255,.35); }
.knob-dimple { position:absolute; inset:15px; border-radius:50%; transform:rotate(-150deg); transition:transform .12s linear; }
.knob-dimple::after { content:""; position:absolute; left:50%; top:9px; width:8px; height:8px; margin-left:-4px; border-radius:50%;
  background:radial-gradient(circle at 40% 35%, rgba(0,0,0,.65), rgba(0,0,0,.25) 70%);
  box-shadow: 0 1px 0 rgba(255,255,255,.35); }
.theme-onkyo .knob-dimple::after { background:var(--led); box-shadow:0 0 5px var(--led); }
.knob-label { font-size:9px; font-weight:700; letter-spacing:.3em; }
.knob-minmax { display:flex; justify-content:space-between; width:96px; margin-top:-16px; font-size:7px; letter-spacing:.1em; color:var(--label-dim); pointer-events:none; }

/* --- buttons ----------------------------------------------------- */
.controls { display:flex; flex-wrap:wrap; gap:10px 18px; align-items:flex-end; justify-content:space-between;
  padding:10px 4px 2px; border-top:1px solid color-mix(in srgb, var(--label) 14%, transparent); }
.group { display:flex; flex-direction:column; gap:4px; }
.group-title { font-size:8px; letter-spacing:.24em; color:var(--label-dim); text-transform:uppercase; }
.btns { display:flex; gap:6px; flex-wrap:wrap; }
.btn { all:unset; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px; -webkit-tap-highlight-color:transparent; }
.btn .cap { min-width:34px; height:15px; padding:0 6px; border-radius:2px; display:flex; align-items:center; justify-content:center;
  background:linear-gradient(180deg, var(--btn1), var(--btn2));
  box-shadow: 0 2px 0 rgba(0,0,0,.6), 0 3px 4px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.22);
  color:var(--btn-text); font-size:9px; font-weight:700; letter-spacing:.06em; transition:transform .05s, box-shadow .05s; }
.btn:active .cap, .btn.pressed .cap { transform:translateY(2px); box-shadow:0 0 0 rgba(0,0,0,.6), 0 1px 2px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.12); }
.btn:focus-visible .cap { outline:1px solid var(--vfd); outline-offset:2px; }
.btn .cap svg { width:12px; height:10px; fill:currentColor; }
.btn .lbl { font-size:7.5px; letter-spacing:.12em; color:var(--label); text-transform:uppercase; max-width:56px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.led { width:5px; height:5px; border-radius:50%; background:#2a0a07; box-shadow:inset 0 1px 1px rgba(0,0,0,.6); }
.led.on { background:var(--led); box-shadow:0 0 4px var(--led), 0 0 8px var(--led); }
.preset .cap { min-width:26px; }
.power .cap { min-width:30px; height:22px; }
.power .led.on { background:#3cff6b; box-shadow:0 0 4px #3cff6b, 0 0 8px #3cff6b; }
.unit.standby .power .led { background:var(--led); box-shadow:0 0 4px var(--led); }

.footer { display:flex; justify-content:space-between; padding:6px 4px 0; font-size:7px; letter-spacing:.24em; color:var(--label-dim); text-transform:uppercase; }

/* --- narrow layouts --------------------------------------------- */
@container (max-width: 560px) {
  .main { grid-template-columns:1fr; grid-template-areas:"vfd"; }
  .power-col { display:none; }
  .knob-wrap { width:96px; height:96px; }
  .knob-ticks { -webkit-mask:radial-gradient(circle, transparent 0 42px, #000 43px 47px, transparent 48px);
                        mask:radial-gradient(circle, transparent 0 42px, #000 43px 47px, transparent 48px); }
  .knob-skirt { inset:9px; } .knob, .knob-dimple { inset:12px; }
  .knob-dimple::after { top:7px; }
  .knob-minmax { width:80px; }
  .line1 { font-size:15px; }
  .brand { font-size:13px; letter-spacing:.24em; }
}
@container (max-width: 420px) {
  .main { grid-template-columns:1fr; grid-template-areas:"vfd"; }
  .knob-minmax { display:none; }
  .model span { display:none; }
}
`;

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */

const ICON = {
  prev: '<svg viewBox="0 0 12 10"><path d="M1 0h1.6v10H1zM12 0v10L3.5 5z"/></svg>',
  next: '<svg viewBox="0 0 12 10"><path d="M9.4 0H11v10H9.4zM0 0v10l8.5-5z"/></svg>',
  play: '<svg viewBox="0 0 12 10"><path d="M0 0v10l6-5zM7 0h2v10H7zM10 0h2v10h-2z"/></svg>',
  stop: '<svg viewBox="0 0 12 10"><path d="M1.5 0.5h9v9h-9z"/></svg>',
  rew: '<svg viewBox="0 0 14 10"><path d="M7 0v10L0 5zM14 0v10L7 5z"/></svg>',
  ff: '<svg viewBox="0 0 14 10"><path d="M0 0v10l7-5zM7 0v10l7-5z"/></svg>',
  playOnly: '<svg viewBox="0 0 12 10"><path d="M2 0v10l8-5z"/></svg>',
  pause: '<svg viewBox="0 0 12 10"><path d="M2 0h3v10H2zM7 0h3v10H7z"/></svg>',
};

/* ------------------------------------------------------------------ */
/*  Rotary selector knob (used for input and speakers)                 */
/* ------------------------------------------------------------------ */

class RotarySelector {
  constructor(host, title, onSelect) {
    this.host = host;
    this.onSelect = onSelect;
    this.options = [];
    this.angles = [];
    this.idx = -1;
    this.drag = null;
    this.key = null;
    host.innerHTML = `
      <div class="rsel-wrap" tabindex="0" role="listbox">
        <div class="rsel-pos"></div>
        <div class="rsel-knob" title="Turn or click to change">
          <div class="knob-skirt"></div><div class="knob"></div><div class="rsel-pointer"></div>
        </div>
      </div>
      <div class="knob-label"></div>`;
    this.titleEl = host.querySelector(".knob-label");
    this.setTitle(title);
    host.querySelector(".rsel-wrap").setAttribute("aria-label", title);
    this.pos = host.querySelector(".rsel-pos");
    this.knob = host.querySelector(".rsel-knob");
    this.pointer = host.querySelector(".rsel-pointer");
    this._bind(host.querySelector(".rsel-wrap"));
  }

  setTitle(title) {
    const t = String(title).toUpperCase();
    if (this.titleEl.textContent !== t) this.titleEl.textContent = t;
    this.host.querySelector(".rsel-wrap").setAttribute("aria-label", title);
  }

  setOptions(opts) {
    const key = opts.map((o) => `${o.id}\u0001${o.label}`).join("\u0000");
    this.host.hidden = opts.length < 2;
    if (key === this.key) return;
    this.key = key;
    this.options = opts;
    const n = opts.length;
    const span = n === 2 ? 45 : Math.min(115, 28 * (n - 1));
    this.angles = opts.map((_, i) => (n > 1 ? -span + (i * 2 * span) / (n - 1) : 0));
    const cx = 75, cy = 67; // knob centre inside .rsel-wrap
    this.pos.innerHTML = "";
    opts.forEach((o, i) => {
      const rad = (this.angles[i] * Math.PI) / 180;
      const sin = Math.sin(rad), cos = Math.cos(rad);
      const opt = document.createElement("div");
      opt.className = "rsel-opt";
      opt.style.left = `${cx + 30 * sin}px`;
      opt.style.top = `${cy - 30 * cos}px`;
      opt.innerHTML = '<div class="rsel-dot"></div>';
      const lbl = document.createElement("div");
      lbl.className = "rsel-lbl";
      lbl.textContent = o.label;
      lbl.title = o.label;
      lbl.style.left = `${8 * sin}px`;
      lbl.style.top = `${-8 * cos}px`;
      lbl.style.transform = `translate(${-50 + 50 * sin}%, ${-50 - 45 * cos}%)`;
      lbl.addEventListener("click", () => this.onSelect(i));
      opt.appendChild(lbl);
      this.pos.appendChild(opt);
    });
    this.idx = -2; // force redraw
  }

  setValue(idx, dim) {
    if (this.drag != null) idx = this.drag;
    this.idx = idx;
    const ang = idx >= 0 ? this.angles[idx] : (this.angles[0] ?? 0) - 30;
    this.pointer.style.transform = `rotate(${ang}deg)`;
    [...this.pos.children].forEach((o, i) => o.classList.toggle("on", i === idx && !dim));
  }

  _bind(wrap) {
    const k = this.knob;
    let start = null, moved = false;
    const nearest = (ev) => {
      const r = k.getBoundingClientRect();
      const ang = (Math.atan2(ev.clientX - (r.left + r.width / 2), -(ev.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
      let best = 0, bd = Infinity;
      this.angles.forEach((a, i) => { const d = Math.abs(a - ang); if (d < bd) { bd = d; best = i; } });
      return best;
    };
    k.addEventListener("pointerdown", (ev) => {
      if (!this.options.length) return;
      k.setPointerCapture(ev.pointerId);
      k.style.cursor = "grabbing";
      start = { x: ev.clientX, y: ev.clientY };
      moved = false;
    });
    k.addEventListener("pointermove", (ev) => {
      if (!start) return;
      if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
      moved = true;
      const i = nearest(ev);
      if (i !== this.drag) { this.drag = i; this.setValue(i, false); }
    });
    const end = (cancel) => {
      if (!start) return;
      start = null;
      k.style.cursor = "";
      const n = this.options.length;
      const target = moved ? this.drag : (Math.max(-1, this.idx) + 1) % n; // click = next position
      this.drag = null;
      if (!cancel && target != null) this.onSelect(target);
    };
    k.addEventListener("pointerup", () => end(false));
    k.addEventListener("pointercancel", () => end(true));
    const step = (d) => {
      const n = this.options.length;
      if (!n) return;
      const i = Math.min(n - 1, Math.max(0, (this.idx < 0 ? 0 : this.idx) + d));
      if (i !== this.idx) this.onSelect(i);
    };
    let wheelT = 0;
    wrap.addEventListener("wheel", (ev) => {
      ev.preventDefault();
      const now = Date.now();
      if (now - wheelT < 350) return; // one detent per notch
      wheelT = now;
      step(ev.deltaY > 0 ? 1 : -1);
    }, { passive: false });
    wrap.addEventListener("keydown", (ev) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
      if (d == null) return;
      ev.preventDefault();
      step(d);
    });
  }
}

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  Sveriges Radio stations – official streams on live1.sr.se          */
/*  (https://om.sverigesradio.se/lankar-till-ljudstrommar-for-alla-kanaler) */
/* ------------------------------------------------------------------ */

const SR_BASE = "https://live1.sr.se/";
const SR_NATIONAL = [
  { name: "P1", slug: "p1" },
  { name: "P2", slug: "p2" },
  { name: "P3", slug: "p3" },
];
// Local P4 stations with the approximate position of each station's home town.
const SR_P4 = [
  { name: "P4 Blekinge", slug: "p4blek", lat: 56.16, lon: 15.59 },
  { name: "P4 Dalarna", slug: "p4dala", lat: 60.61, lon: 15.63 },
  { name: "P4 Gotland", slug: "p4gotl", lat: 57.64, lon: 18.30 },
  { name: "P4 Gävleborg", slug: "p4gavl", lat: 60.67, lon: 17.14 },
  { name: "P4 Göteborg", slug: "p4gbg", lat: 57.71, lon: 11.97 },
  { name: "P4 Halland", slug: "p4hall", lat: 56.67, lon: 12.86 },
  { name: "P4 Jämtland", slug: "p4jmtl", lat: 63.18, lon: 14.64 },
  { name: "P4 Jönköping", slug: "p4jkpg", lat: 57.78, lon: 14.16 },
  { name: "P4 Kalmar", slug: "p4kalm", lat: 56.66, lon: 16.36 },
  { name: "P4 Kristianstad", slug: "p4krist", lat: 56.03, lon: 14.16 },
  { name: "P4 Kronoberg", slug: "p4kron", lat: 56.88, lon: 14.81 },
  { name: "P4 Malmöhus", slug: "p4malm", lat: 55.60, lon: 13.00 },
  { name: "P4 Norrbotten", slug: "p4nbtn", lat: 65.58, lon: 22.15 },
  { name: "P4 Sjuhärad", slug: "p4sju", lat: 57.72, lon: 12.94 },
  { name: "P4 Skaraborg", slug: "p4skbg", lat: 58.39, lon: 13.85 },
  { name: "P4 Stockholm", slug: "p4sth", lat: 59.33, lon: 18.07 },
  { name: "P4 Sörmland", slug: "p4sorm", lat: 59.37, lon: 16.51 },
  { name: "P4 Uppland", slug: "p4uppl", lat: 59.86, lon: 17.64 },
  { name: "P4 Värmland", slug: "p4vrml", lat: 59.40, lon: 13.51 },
  { name: "P4 Väst", slug: "p4vast", lat: 58.35, lon: 11.94 },
  { name: "P4 Västerbotten", slug: "p4vbtn", lat: 63.83, lon: 20.26 },
  { name: "P4 Västernorrland", slug: "p4vnrl", lat: 62.39, lon: 17.31 },
  { name: "P4 Västmanland", slug: "p4vstm", lat: 59.61, lon: 16.55 },
  { name: "P4 Örebro", slug: "p4oreb", lat: 59.27, lon: 15.21 },
  { name: "P4 Östergötland", slug: "p4ostg", lat: 58.41, lon: 15.62 },
];
const SR_EXTRA = [
  { name: "P4 Plus", slug: "p4plus" },
  { name: "P6", slug: "p6" },
  { name: "Ekot sänder direkt", slug: "ekotdirekt" },
  { name: "P3 Din gata", slug: "dingata" },
  { name: "Sameradion", slug: "sameradion" },
  { name: "SR Finska", slug: "finska" },
  { name: "Radioapans knattekanal", slug: "knattekanalen" },
];
const SR_QUALITIES = ["aac-320", "aac-128", "aac-32", "mp3-96"];
let SR_QUALITY = "aac-128";
const srUrl = (slug, q = SR_QUALITY) => `${SR_BASE}${slug}-${SR_QUALITIES.includes(q) ? q : "aac-128"}`;
const srPreset = (st, q) => ({ name: st.name, url: srUrl(st.slug, q), media_content_type: "music", sr: true });

function kmBetween(lat1, lon1, lat2, lon2) {
  const r = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * r) / 2) ** 2 +
    Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

/* Cassette deck design, modelled on an early-80s silver front-loading deck. */
const REEL = `<div class="reel"><div class="pack"></div><div class="hub"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`;
const CD_THIN = 20, CD_WIDE = 10; // level meter: thin ticks up to 0 dB, wide blocks above
const cdBar = () => `<div class="vu-bar cd-bar">${Array.from({ length: CD_THIN + CD_WIDE }, (_, i) => `<i class="${i < CD_THIN ? "t" : "w"}"></i>`).join("")}</div>`;
const cdKey = (label, act, key, title) =>
  `<div class="cd-k"><small>${label}</small><button class="pkey" data-act="${act}"${key ? ` data-key="${key}"` : ""} title="${title}"><span class="cap"></span></button></div>`;
const CASSETTE_DECK = () => `
          <div class="cdeck">
            <div class="cd-left">
              <small>TAPE RUN</small><span class="cd-led" data-el="taperun"></span>
              <small class="gap">POWER</small>
              <button class="cd-power" data-act="power" title="Power / standby"></button>
              <div class="cd-onoff"><span>OFF</span><i></i><span>ON</span><i class="lo"></i></div>
              <small class="gap">PHONES</small><div class="phones"></div>
              <div class="cd-badge">METAL</div>
            </div>
            <div class="cd-well">
              <div class="cd-door">
                <div class="cd-series"></div>
                <div class="cd-glass">
                  <div class="cassette">
                    <div class="cs-window">${REEL}<div class="cs-lamp"></div>${REEL}</div>
                    <div class="cs-label">
                      <div class="cs-t1" data-el="tape1"><span></span></div>
                      <div class="cs-t2" data-el="tape2"><span></span></div>
                    </div>
                  </div>
                </div>
                <div class="cd-plate"><span class="screw"></span><b class="cd-brand"></b><span class="cd-model">STEREO CASSETTE DECK <span class="cd-mno"></span></span><span class="screw"></span></div>
              </div>
            </div>
            <div class="cd-keys">
              <div class="cd-row">
                ${cdKey("EJECT", "browse", "", "Eject – choose a playlist or station")}
                <div class="cd-counter"><small>COUNTER</small><div class="counter"><b>0</b><b>0</b><b>0</b></div></div>
                <div class="cd-k"><small>RESET</small><button class="mini" data-act="counter-reset" title="Reset counter"></button></div>
              </div>
              <div class="cd-row">
                ${cdKey("● REC", "rec", "", "Record")}
                ${cdKey("► PLAY", "play", "play", "Play")}
                ${cdKey("❚❚ PAUSE", "pause", "pause", "Pause")}
              </div>
              <div class="cd-bracket"></div>
              <div class="cd-row">
                ${cdKey("◄◄ REW", "prev", "", "Rewind / previous")}
                ${cdKey("■ STOP", "stop", "stop", "Stop")}
                ${cdKey("►► F.F", "next", "", "Fast forward / next")}
              </div>
            </div>
            <div class="cd-right">
              <div class="cd-top">
                <div class="cd-memory"><small>MEMORY</small><button class="mini big" data-act="browse" title="Memory – playlists, sources and stations"></button>
                  <div class="cd-onoff"><span>OFF</span><i></i><span>ON</span><i class="lo"></i></div><small>REC</small><span class="cd-led red" data-el="recled"></span></div>
                <div class="cd-meter">
                  <div class="cd-ch"><span class="cd-tag">LEFT</span>${cdBar()}</div>
                  <div class="cd-scale">${["-20", "15", "10", "7", "5", "3", "2", "1", "0", "1", "2", "3", "5", "8+"].map((n) => `<span>${n}</span>`).join("")}</div>
                  <div class="cd-ch"><span class="cd-tag">RIGHT</span>${cdBar()}</div>
                </div>
              </div>
              <div class="cd-bottom">
                <div class="cd-flat">
                  <div><span class="cd-led green" data-cd="shuffle"></span><small>DOLBY NR</small><button class="flat" data-act="shuffle" title="Random"></button><small class="sub">RANDOM</small></div>
                  <div><span class="cd-led red" data-cd="mute"></span><small>REC MUTE</small><button class="flat" data-act="mute" title="Muting"></button><small class="sub">MUTING</small></div>
                  <div><span class="cd-led" style="visibility:hidden"></span><small>INPUT SELECTOR</small><button class="flat" data-act="input-next" title="Next input"></button><small class="sub" data-el="cd-input">INPUT</small></div>
                </div>
                <div class="cd-knobs"><div data-slot="input"></div><div data-slot="volume"></div></div>
                <div class="cd-mic"><div class="phones"></div><small>MIC</small><div class="phones"></div></div>
              </div>
            </div>
            <div class="cd-speakers" data-slot="speakers"></div>
          </div>`;

const SPECTRUM_BARS = 14;
const VU_SEGS = 16;
const FM_MARKS = [88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108];
const AM_MARKS = [530, 600, 700, 800, 1000, 1200, 1400, 1600];
const fmPos = (f) => ((f - 87.5) / (108 - 87.5)) * 100;
const amPos = (k) => ((k - 522) / (1620 - 522)) * 100;
/* Analog design: dial-window tuner, LED VU meters, function lamps and a tape counter – no digital displays. */
const ANALOG_PANEL = `
            <div class="analog">
              <div class="dial">
                <div class="dial-glass">
                  <span class="dial-band fm">FM</span><span class="dial-band am">AM</span>
                  <div class="dial-track">
                    <div class="dial-row fm">${FM_MARKS.map((n) => `<span style="left:${fmPos(n)}%">${n}</span>`).join("")}</div>
                    <div class="dial-ticks"></div>
                    <div class="dial-row am">${AM_MARKS.map((n) => `<span style="left:${amPos(n)}%">${n}</span>`).join("")}</div>
                    <div class="dial-needle"></div>
                  </div>
                  <span class="dial-unit fm">MHz</span><span class="dial-unit am">kHz</span>
                </div>
                <div class="dial-meter">
                  <div class="sig">${Array.from({ length: 5 }, () => "<i></i>").join("")}</div>
                  <small>SIGNAL</small>
                  <div class="lamps"><span class="lamp tuned"></span><small>TUNED</small></div>
                  <div class="lamps"><span class="lamp stereo"></span><small>FM STEREO</small></div>
                </div>
              </div>
              <div class="ampwin">
                <div class="vus">
                  <div class="vu"><b>L</b><div class="vu-bar">${Array.from({ length: VU_SEGS }, () => "<i></i>").join("")}</div></div>
                  <div class="vu"><b>R</b><div class="vu-bar">${Array.from({ length: VU_SEGS }, () => "<i></i>").join("")}</div></div>
                  <div class="vu-scale"><span>-20</span><span>-10</span><span>-5</span><span>0</span><span>+3</span></div>
                </div>
                <div class="fnlamps">
                  <small>FUNCTION</small>
                  <div><span data-fn="streamer">STREAMER<i></i></span><span data-fn="sonos">SONOS<i></i></span><span data-fn="radio">TUNER<i></i></span><span data-fn="mute">MUTING<i></i></span></div>
                </div>
              </div>
              <div class="tape">
                <div class="label">
                  <div class="t1" data-el="tape1"><span></span></div>
                  <div class="t2" data-el="tape2"><span></span></div>
                </div>
                <div class="counter"><b>0</b><b>0</b><b>0</b><small>COUNTER</small></div>
              </div>
            </div>`;
const PROGRESS_SEGS = 32;
const OFF_STATES = ["off", "unavailable", "unknown", "standby"];
const FEAT = { PAUSE: 1, TURN_ON: 128, TURN_OFF: 256, PLAY_MEDIA: 512, SELECT_SOURCE: 2048, PLAY: 16384 };
// Feature bit each media_player service needs (MediaPlayerEntityFeature).
const SERVICE_FEATURE = {
  media_play: 16384, media_pause: 1, media_play_pause: 16384 | 1, media_stop: 4096,
  media_next_track: 32, media_previous_track: 16, volume_set: 4, volume_mute: 8,
  shuffle_set: 32768, repeat_set: 262144, play_media: 512, select_source: 2048,
  turn_on: 128, turn_off: 256, join: 524288, unjoin: 524288,
};
// Commands that may need an inactive Spotify to be woken up (moved to a speaker) first.
const WAKE_SERVICES = ["media_play", "media_play_pause", "play_media", "media_next_track", "media_previous_track",
  "shuffle_set", "repeat_set", "volume_set"];

class VintageStereoCard extends HTMLElement {
  static getStubConfig() {
    // Everything is detected automatically: Spotify (main), Sonos rooms, and the radio speaker is asked for.
    return { theme: "technics", tuner_source: "local" };
  }

  static getConfigForm() {
    const labels = {
      entity: "Streamer (optional – WiiM/LinkPlay or Cast is found automatically)",
      spotify_entity: "Spotify account (adds Spotify to Playlists, played on the streamer)",
      radio_entity: "Radio player (speaker that plays the streams)",
      spotify_speaker: "Spotify Connect speaker to play on",
      sonos_entity: "Sonos rooms (optional – found automatically)",
      tuner_source: "Tuner stations",
      local_p4_count: "Number of nearby P4 stations",
      sr_quality: "Sveriges Radio stream quality",
      sonos_label: "Name of the Sonos input",
      streamer_label: "Name of the streamer input",
      theme: "Finish",
      brand: "Brand text",
      model: "Model text",
      show_spectrum: "Show spectrum analyser",
      transport_style: "Transport buttons",
      layout: "Layout",
      style: "Design",
      width: "Design width",
      show_clock: "Show clock in standby",
      spotify_label: "Name of the Spotify input",
      tuner_label: "Name of the tuner input",
      input_title: "Title of the input knob",
      speakers_title: "Title of the speaker knob",
      source_title: "Title of the source knob",
      speaker_labels: "Speaker names (original: new name)",
      speaker_mode: "Speaker knob",
      spotify_browse: "Spotify playlists & browsing",
    };
    return {
      schema: [
        { name: "entity", selector: { entity: { domain: "media_player" } } },
        { name: "spotify_entity", selector: { entity: { domain: "media_player", integration: "spotify" } } },
        { name: "radio_entity", selector: { entity: { domain: "media_player" } } },
        {
          name: "tuner_source",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "manual", label: "Manual (presets in YAML)" },
                { value: "local", label: "Local – Sveriges Radio near my home location" },
              ],
            },
          },
        },
        { name: "local_p4_count", selector: { number: { min: 1, max: 6, mode: "box" } } },
        {
          name: "sr_quality",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "aac-128", label: "AAC 128 kbps (default)" },
                { value: "aac-320", label: "AAC 320 kbps" },
                { value: "mp3-96", label: "MP3 96 kbps (most compatible)" },
                { value: "aac-32", label: "HE-AAC 32 kbps (low bandwidth)" },
              ],
            },
          },
        },
        { name: "sonos_entity", selector: { entity: { domain: "media_player", integration: "sonos", multiple: true } } },
        {
          name: "theme",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "technics", label: "Black, blue display" },
                { value: "onkyo", label: "Black & gold, amber display" },
                { value: "silver", label: "Silver, green display" },
                { value: "champagne", label: "Champagne, blue display" },
              ],
            },
          },
        },
        { type: "grid", name: "", schema: [
          { name: "brand", selector: { text: {} } },
          { name: "model", selector: { text: {} } },
        ] },
        { type: "grid", name: "", schema: [
          { name: "tuner_label", selector: { text: {} } },
          { name: "sonos_label", selector: { text: {} } },
          { name: "streamer_label", selector: { text: {} } },
          { name: "input_title", selector: { text: {} } },
          { name: "speakers_title", selector: { text: {} } },
          { name: "source_title", selector: { text: {} } },
        ] },
        {
          name: "width",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "auto", label: "Auto (follows the card width)" },
                { value: "wide", label: "Full-width design (scaled to fit)" },
                { value: "narrow", label: "Narrow / stacked design" },
              ],
            },
          },
        },
        {
          name: "style",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "digital", label: "Digital – VFD display (late 80s)" },
                { value: "analog", label: "Analog – dial, LED VU meters (early 80s)" },
                { value: "cassette", label: "Cassette deck – tape, reels and piano keys" },
              ],
            },
          },
        },
        {
          name: "layout",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "standard", label: "Standard" },
                { value: "compact", label: "Compact (half height)" },
                { value: "micro", label: "Micro (display only – tap play/pause, hold for controls)" },
              ],
            },
          },
        },
        {
          name: "transport_style",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "cassette", label: "Cassette deck piano keys" },
                { value: "buttons", label: "Small receiver buttons" },
              ],
            },
          },
        },
        {
          name: "speaker_mode",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "auto", label: "Auto (Spotify Connect devices only)" },
                { value: "source", label: "Always use the player's source list" },
                { value: "off", label: "Hide the speaker knob" },
              ],
            },
          },
        },
        {
          name: "spotify_browse",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "auto", label: "Auto – hide if the Spotify integration can't browse" },
                { value: "on", label: "Always show" },
                { value: "off", label: "Never show" },
              ],
            },
          },
        },
        { name: "speaker_labels", selector: { object: {} } },
        { type: "grid", name: "", schema: [
          { name: "show_spectrum", selector: { boolean: {} } },
          { name: "show_clock", selector: { boolean: {} } },
        ] },
      ],
      computeLabel: (s) => labels[s.name] ?? s.name,
      computeHelper: (s) =>
        s.name === "radio_entity"
          ? "Optional. If empty, the card asks which speaker to use the first time you play radio (change it later in ☰ MEMORY → Radio speaker)."
          : s.name === "spotify_speaker"
          ? "Optional. Spotify is moved to this speaker before playing. Matched by name against Spotify's device list; if empty, the main player's name is used."
          : s.name === "spotify_entity"
          ? "Optional – found automatically. Adds 'Spotify' (your playlists) to Memory scan, played on the main player via Spotify Connect."
          : s.name === "tuner_source"
          ? "Local fills the TUNER presets with P1, P2, P3 and the nearest P4 stations based on your Home Assistant home location (Sweden only). Manual presets are added after them."
          : s.name === "speaker_labels"
          ? "Rename speakers on the knob, e.g.  Living Room Speaker: Vardagsrum"
          : undefined,
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._mode = "streamer";
    this._flash = null;
    this._dragVol = null;
    this._pendingVol = null;
    this._levels = new Array(SPECTRUM_BARS).fill(0);
    this._peaks = new Array(SPECTRUM_BARS).fill(0);
  }

  setConfig(config) {
    if (!config) throw new Error("vintage-stereo-card: invalid configuration");
    this._keyBase = config.entity || "auto";
    const norm = (list, kind) =>
      (Array.isArray(list) ? list : []).slice(0, 10).map((p, i) => {
        if (typeof p === "string") p = kind === "radio" ? { url: p } : { uri: p };
        return { ...p, _i: i };
      });
    this._config = {
      theme: config.style === "analog" || config.style === "cassette" ? "silver" : "technics",
      brand: "Vintage",
      model: "VS-880",
      show_spectrum: true,
      transport_style: "cassette",
      show_clock: true,
      ...config,
      _raw: config,
      manual_presets: norm(config.presets, "radio"),
      spotify_presets: norm(config.spotify_presets, "spotify"),
      sonos_presets: (Array.isArray(config.sonos_presets) ? config.sonos_presets : []).slice(0, 10)
        .map((p, i) => ({ ...(typeof p === "string" ? { source: p } : p), _i: i })),
      sonos_cfg: config.sonos_entity === false ? false
        : [config.sonos_entity, ...(Array.isArray(config.sonos_entities) ? config.sonos_entities : [])]
          .flat().filter((e, i, arr) => typeof e === "string" && e && arr.indexOf(e) === i),
    };
    // Main entity and Sonos rooms are resolved from Home Assistant when not configured.
    const userEntity = config.entity;
    Object.defineProperty(this._config, "entity", { get: () => userEntity || this._autoMainEntity(), enumerable: false });
    Object.defineProperty(this._config, "sonos", { get: () => this._sonosList(), enumerable: false });
    try {
      let saved = localStorage.getItem(this._storeKey("mode"));
      if (saved === "spotify" || saved === "device") saved = "streamer"; // modes before v2
      if (["radio", "sonos", "streamer"].includes(saved)) this._mode = saved;
    } catch (e) { /* storage unavailable */ }
    // `presets` is computed: manual stations, or Sveriges Radio stations near the home location.
    Object.defineProperty(this._config, "presets", { get: () => this._tunerPresets(), enumerable: false });
    this._tunerCache = null;
    if (this._mode === "radio" && !this._config.presets.length) this._mode = "streamer";
    this._built = false;
    if (this.isConnected) this._build();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._build();
    this._update();
  }

  getCardSize() { return this._config?.layout === "micro" ? 2 : this._config?.layout === "compact" ? 4 : 6; }
  getGridOptions() {
    return this._config?.layout === "micro"
      ? { columns: 6, min_columns: 3, rows: "auto" }
      : { columns: 12, min_columns: 6, rows: "auto" };
  }

  connectedCallback() {
    if (this._config && !this._built) this._build();
    else if (this._built) this._applyWidth();
    this._tick = setInterval(() => this._update(true), 1000);
    if (this._hass) this._update();
  }

  disconnectedCallback() {
    this._ro?.disconnect();
    this._popupHost?.remove();
    this._popupHost = null;
    this._popupCard = null;
    clearInterval(this._tick);
    this._stopSpectrum();
  }

  /* ---------------- helpers ---------------- */

  _storeKey(k) { return `vintage-stereo:${this._keyBase}:${k}`; }

  _tunerPresets() {
    const c = this._config;
    if ((c.tuner_source || "manual") !== "local") return c.manual_presets;
    const lat = Number(c.tuner_latitude ?? this._hass?.config?.latitude ?? 59.33);
    const lon = Number(c.tuner_longitude ?? this._hass?.config?.longitude ?? 18.07);
    const count = Math.max(1, Math.min(6, Number(c.local_p4_count) || 3));
    const q = c.sr_quality || "aac-128";
    const key = `${lat},${lon},${count},${c.manual_presets.length},${q}`;
    if (this._tunerCache?.key === key) return this._tunerCache.list;
    const near = SR_P4
      .map((st) => ({ st, d: kmBetween(lat, lon, st.lat, st.lon) }))
      .sort((x, y) => x.d - y.d)
      .slice(0, count)
      .map(({ st }) => srPreset(st, q));
    const list = [...SR_NATIONAL.map((st) => srPreset(st, q)), ...near, ...c.manual_presets]
      .slice(0, 10)
      .map((p, i) => ({ ...p, _i: i }));
    this._tunerCache = { key, list };
    return list;
  }

  _sonosRoom() {
    const list = this._config.sonos;
    let id = null;
    try { id = localStorage.getItem(this._storeKey("sonos_room")); } catch (e) { /* ignore */ }
    return list.includes(id) ? id : list[0];
  }

  /** True when the main entity is a plain speaker and a separate Spotify account player exists. */
  _platform(id) { return this._hass?.entities?.[id]?.platform; }

  _mediaPlayers() {
    return Object.keys(this._hass?.states || {}).filter((id) => id.startsWith("media_player."));
  }

  /**
   * No `entity` configured: pick a network streamer (WiiM/LinkPlay first, then Cast and other
   * players that can play media). Spotify accounts and Sonos rooms have their own inputs.
   */
  _autoMainEntity() {
    if (!this._hass) return undefined;
    const ids = this._mediaPlayers().filter((id) => {
      const st = this._hass.states[id];
      const pf = this._platform(id);
      return st && st.state !== "unavailable" && pf !== "sonos" && !this._isSpotifyEntity(id)
        && ((st.attributes.supported_features || 0) & FEAT.PLAY_MEDIA);
    });
    const rank = (id) => ({ linkplay: 0, wiim: 0, cast: 1, bluesound: 2, squeezebox: 2, dlna_dmr: 3 }[this._platform(id)] ?? 4);
    return ids.sort((x, y) => rank(x) - rank(y))[0];
  }

  _hasStreamer() { return !!this._config.entity && !!this._hass?.states?.[this._config.entity]; }

  /** Sonos rooms: configured list, `false` to disable, otherwise every Sonos player in HA. */
  _sonosList() {
    const cfg = this._config.sonos_cfg;
    if (cfg === false) return [];
    if (cfg.length) return cfg;
    if (!this._hass) return [];
    return this._mediaPlayers().filter((id) => this._platform(id) === "sonos" && this._hass.states[id]?.state !== "unavailable");
  }

  /** Player for radio streams: radio_entity, the speaker picked on the card, or a non-Spotify main player. */
  _radioEntity() {
    const c = this._config;
    if (c.radio_entity) return c.radio_entity;
    let picked = null;
    try { picked = localStorage.getItem(this._storeKey("radio_player")); } catch (e) { /* ignore */ }
    if (picked && this._hass?.states?.[picked]) return picked;
    const main = c.entity;
    if (main && this._hass?.states?.[main] && !this._isSpotifyEntity(main)) return main;
    return null;
  }

  /** Players that can play a stream URL (for the radio speaker picker). */
  _radioCandidates() {
    return this._mediaPlayers()
      .filter((id) => !this._isSpotifyEntity(id))
      .filter((id) => { const st = this._hass.states[id]; return st && st.state !== "unavailable" && ((st.attributes.supported_features || 0) & FEAT.PLAY_MEDIA); })
      .sort((x, y) => String(this._hass.states[x].attributes.friendly_name || x).localeCompare(this._hass.states[y].attributes.friendly_name || y, "sv"));
  }

  /** List items for choosing the radio speaker; the choice is saved, then `then` runs. */
  _radioSpeakerItems(then) {
    const ids = this._radioCandidates();
    const cur = this._radioEntity();
    return ids.map((id) => ({
      title: `${id === cur ? "● " : ""}${this._hass.states[id].attributes.friendly_name || id}`,
      play: true,
      run: () => {
        try { localStorage.setItem(this._storeKey("radio_player"), id); } catch (e) { /* ignore */ }
        this._flashMsg("RADIO SPEAKER", this._hass.states[id].attributes.friendly_name || id, 1600);
        if (then) setTimeout(then, 50);
      },
    }));
  }

  /** Ask which speaker should play radio (first time, when no radio_entity is set). */
  _pickRadioSpeaker(then) {
    const items = this._radioSpeakerItems(then);
    if (!items.length) { this._flashMsg("NO SPEAKER", "NO PLAYER CAN PLAY RADIO", 3500); return; }
    const cur = this._radioEntity();
    this._showList("Choose radio speaker", items, Math.max(0, this._radioCandidates().indexOf(cur)));
  }

  /** Open the Memory scan panel with a ready-made list (no menus). */
  _showList(title, items, sel = 0) {
    this._br = { stack: [{ items: [], sel: 0, title: "Memory scan" }], items, sel, title, rot: 0 };
    this._el.browser.hidden = false;
    this._renderBrowser();
    setTimeout(() => this._el.jog.focus({ preventScroll: true }), 50);
  }

  _deviceLabel() {
    return this._config.streamer_label || this._config.device_label || "Streamer";
  }

  /** Kept for compatibility: the Spotify account is no longer a separate input. */
  _splitSpotify() { return false; }

  _activeEntityId() {
    if (this._mode === "sonos") return this._sonosRoom() || this._config.entity;
    if (this._mode === "radio") return this._radioEntity() || this._config.entity;
    return this._config.entity;
  }
  _stateObj(id = this._activeEntityId()) { return this._hass?.states?.[id]; }

  _call(service, data = {}, entityId = this._activeEntityId(), opts = {}) {
    if (!this._hass) return Promise.resolve();
    // Check the player's supported features first, so unsupported commands never reach HA.
    const bit = SERVICE_FEATURE[service];
    const feats = this._hass.states[entityId]?.attributes?.supported_features;
    if (bit && typeof feats === "number" && feats > 0 && !(feats & bit)) {
      // (media_play_pause: either PLAY or PAUSE is enough)
      const canWake = !opts.noWake && (feats & FEAT.SELECT_SOURCE) && WAKE_SERVICES.includes(service);
      if (canWake) return this._wakeAndRetry(entityId, bit, () => this._call(service, data, entityId, { noWake: true }));
      if (this._config.debug) console.info("vintage-stereo-card: skipped unsupported", service, entityId, feats);
      this._flashMsg("NOT SUPPORTED", service.replace(/^media_/, "").replace(/_/g, " ").toUpperCase(), 1800);
      return Promise.resolve();
    }
    if (this._config.debug) console.info("vintage-stereo-card →", service, entityId, data);
    let p;
    try {
      p = this._hass.callService("media_player", service, { entity_id: entityId, ...data });
    } catch (err) {
      p = Promise.reject(err);
    }
    // Show rejected commands on the display instead of failing silently.
    return Promise.resolve(p).catch((err) => {
      const msg = String(err?.message || err?.code || err || "error");
      console.warn(`vintage-stereo-card: media_player.${service} on ${entityId} failed:`, err);
      this._flashMsg(`ERR ${service.replace(/^media_/, "").toUpperCase()}`, msg, 4000);
    });
  }

  _flashMsg(text, sub = null, ms = 1600) {
    this._flash = { text, sub, until: Date.now() + ms };
    this._update();
    clearTimeout(this._flashT);
    this._flashT = setTimeout(() => { this._flash = null; this._update(); }, ms + 20);
  }

  _presetList() {
    if (this._mode === "radio") return this._config.presets;
    if (this._mode === "sonos") return this._sonosPresets();
    // Spotify playlist presets are hidden while the Spotify integration can't browse/play them.
    if (this._spotifyEntity && this._hass && this._spotifyEntity() && this._spotifyBrowseOk() === false) return [];
    return this._config.spotify_presets;
  }

  /* ---------------- Spotify library health check ---------------- */

  /** true = works, false = broken (hidden), null = not checked yet. Shared by all cards on the page. */
  _spotifyBrowseOk() {
    const mode = this._config.spotify_browse || "auto";
    if (mode === "on") return true;
    if (mode === "off") return false;
    const st = VintageStereoCard._spotifyHealth;
    if (!st || Date.now() - st.t > 15 * 60 * 1000) { this._probeSpotify(); return st ? st.ok : null; }
    return st.ok;
  }

  _setSpotifyBrowse(ok) {
    const prev = VintageStereoCard._spotifyHealth?.ok;
    VintageStereoCard._spotifyHealth = { ok, t: Date.now() };
    if (prev !== ok) {
      if (!ok) console.warn("vintage-stereo-card: Spotify library browsing fails – playlists hidden until it works again");
      this._presetMode = null;
      this._update();
    }
  }

  /** Browse the Spotify root and its first folder (playlists); any error marks the library as broken. */
  async _probeSpotify() {
    if (VintageStereoCard._spotifyProbing || !this._hass) return;
    const spot = this._spotifyEntity();
    if (!spot) return;
    VintageStereoCard._spotifyProbing = true;
    try {
      const root = await this._hass.callWS({ type: "media_player/browse_media", entity_id: spot });
      const first = (root?.children || []).find((c) => c.can_expand);
      if (first) {
        await this._hass.callWS({ type: "media_player/browse_media", entity_id: spot,
          media_content_id: first.media_content_id, media_content_type: first.media_content_type });
      }
      this._setSpotifyBrowse(true);
    } catch (err) {
      if (this._config.debug) console.info("vintage-stereo-card: Spotify probe failed", err);
      this._setSpotifyBrowse(false);
    } finally {
      VintageStereoCard._spotifyProbing = false;
    }
  }

  /** Sonos presets: configured ones, otherwise the room's Sonos favourites (its source_list). */
  _sonosPresets() {
    if (this._config.sonos_presets.length) return this._config.sonos_presets;
    const list = this._stateObj(this._sonosRoom())?.attributes?.source_list || [];
    const max = Number(this._config.sonos_max_favorites) || 8;
    return list.slice(0, Math.min(10, max)).map((src, i) => ({ name: src, source: src, _i: i }));
  }

  _currentSonosPreset() {
    const a = this._stateObj(this._sonosRoom())?.attributes || {};
    return this._sonosPresets().find((p) =>
      (p.source && p.source === a.source) || (p.media_content_id && p.media_content_id === a.media_content_id));
  }

  _currentRadioPreset() {
    const st = this._stateObj(this._radioEntity() || this._config.entity);
    const cid = st?.attributes?.media_content_id;
    const presets = this._config.presets;
    if (cid) {
      const hit = presets.find((p) => (p.media_content_id || p.url) === cid);
      if (hit) return hit;
    }
    let idx = null;
    try { idx = localStorage.getItem(this._storeKey("radio")); } catch (e) { /* ignore */ }
    return idx != null ? presets[Number(idx)] : undefined;
  }

  _currentSpotifyPreset() {
    const st = this._stateObj(this._config.entity);
    const ctx = st?.attributes?.media_playlist || st?.attributes?.media_content_id;
    return this._config.spotify_presets.find((p) => p.uri && (p.uri === ctx || p.name === st?.attributes?.media_playlist));
  }

  _volume(st) {
    if (this._dragVol != null) return this._dragVol;
    const v = st?.attributes?.volume_level;
    if (this._pendingVol != null) {
      if (v != null && Math.abs(v - this._pendingVol.v) < 0.015) this._pendingVol = null;
      else if (Date.now() - this._pendingVol.t > 2500) this._pendingVol = null;
      else return this._pendingVol.v;
    }
    return typeof v === "number" ? v : 0;
  }

  /* ---------------- DOM ---------------- */

  _build() {
    if (!this._config) return;
    const c = this._config;
    const presets = this._presetList();
    const compact = c.layout === "compact" || c.layout === "micro";
    const analog = c.style === "analog";
    const cass = c.style === "cassette";
    const volKnob = `
            <div class="knob-col">
              <div class="knob-wrap" tabindex="0" role="slider" aria-label="Volume" aria-valuemin="0" aria-valuemax="100">
                <div class="knob-ticks"></div>
                <div class="knob-skirt"></div>
                <div class="knob"></div>
                <div class="knob-dimple"></div>
              </div>
              <div class="knob-minmax"><span>MIN</span><span>MAX</span></div>
              <div class="knob-label">VOLUME</div>
            </div>
`;
    this.shadowRoot.innerHTML = `
      <style>${STYLE}</style>
      <ha-card>
        <div class="unit theme-${["technics", "onkyo", "silver", "champagne"].includes(c.theme) ? c.theme : "technics"}${compact ? " compact" : ""}${c.layout === "micro" ? " micro" : ""}${analog ? " analog-style" : ""}${cass ? " cassette-style" : ""}">
          ${cass ? CASSETTE_DECK() : ""}
          <div class="head">
            <div class="brand"></div>
            <div class="model"><span>Quartz Synthesizer Stereo Receiver</span><b></b></div>
          </div>

          <div class="main">
            <div class="power-col">
              <button class="btn power" data-act="power" title="Power / standby">
                <span class="led"></span><span class="cap">POWER</span>
              </button>
              <div class="tiny">ON<br>▬<br>STANDBY</div>
              <div class="phones" title="Phones"></div>
              <div class="tiny">PHONES</div>
            </div>

            <div class="vfd">
              <div class="ind">
                <span data-ind="streamer">STREAMER</span>
                <span data-ind="sonos">SONOS</span>
                <span data-ind="radio">TUNER</span>
                <span data-ind="stereo" class="alt">STEREO</span>
                <span data-ind="play">▶ PLAY</span>
                <span data-ind="pause">❚❚</span>
                <span data-ind="shuffle">RANDOM</span>
                <span data-ind="mute" class="alt">MUTING</span>
                <span data-ind="memory">MEMORY</span>
              </div>
              <div class="mid">
                <div class="seg dim-standby" data-el="seg"></div>
                <div class="texts">
                  <div class="line line1 glow" data-el="l1"><span></span></div>
                  <div class="line line2 glow dim-standby" data-el="l2"><span></span></div>
                </div>
              </div>
              <div class="lower">
                <div class="spectrum dim-standby" data-el="spec">
                  ${Array.from({ length: SPECTRUM_BARS }, (_, i) => `<div class="bar"><div class="lit"></div><div class="peak"></div></div>`).join("")}
                </div>
                <div class="scalewrap dim-standby" data-el="scalewrap"></div>
              </div>
            </div>
            ${analog ? ANALOG_PANEL : ""}

          </div>

          <div class="controls">
            <div class="knobrow">
              <div class="rsel" data-el="in-sel"></div>
              ${volKnob}
              <div class="rsel" data-el="spk-sel"></div>
              <div class="rsel" data-el="fn-sel"></div>
            </div>

            <div class="group spk-group" data-el="spk-group" hidden>
              <div class="group-title">${c.speakers_title || "Speakers"}</div>
              <div class="btns" data-el="spk-btns"></div>
            </div>

            ${cass ? "" : c.transport_style === "buttons" ? `
            <div class="group">
              <div class="group-title" data-el="transport-title">Transport</div>
              <div class="btns">
                <button class="btn" data-act="prev" title="Previous"><span class="led" style="visibility:hidden"></span><span class="cap">${ICON.prev}</span></button>
                <button class="btn" data-act="stop" title="Stop"><span class="led" style="visibility:hidden"></span><span class="cap">${ICON.stop}</span></button>
                <button class="btn" data-act="playpause" title="Play / pause"><span class="led" data-led="play"></span><span class="cap">${ICON.play}</span></button>
                <button class="btn" data-act="next" title="Next"><span class="led" style="visibility:hidden"></span><span class="cap">${ICON.next}</span></button>
              </div>
            </div>` : `
            <div class="group deck-wrap">
              <div class="group-title" data-el="transport-title">Auto reverse · Dolby NR</div>
              <div class="deck">
                <button class="key" data-act="prev" data-key="rew" title="Rewind / previous">${ICON.rew}<span class="kl">REW</span></button>
                <button class="key" data-act="play" data-key="play" title="Play">${ICON.playOnly}<span class="kl">PLAY</span></button>
                <button class="key" data-act="next" data-key="ff" title="Fast forward / next">${ICON.ff}<span class="kl">FF</span></button>
                <button class="key" data-act="stop" data-key="stop" title="Stop">${ICON.stop}<span class="kl">STOP</span></button>
                <button class="key" data-act="pause" data-key="pause" title="Pause">${ICON.pause}<span class="kl">PAUSE</span></button>
              </div>
            </div>`}

            <div class="group" data-el="preset-group">
              <div class="group-title" data-el="preset-title">Station preset</div>
              <div class="btns" data-el="presets"></div>
            </div>


          </div>

          <div class="footer"><span>Direct drive · Class AA</span><span>Stereo integrated system</span></div>

          <div class="browser" hidden tabindex="-1">
            <div class="br-head"><span class="br-title">SOURCE / PLAYLISTS</span><span class="br-sub" data-el="br-sub"></span></div>
            <div class="br-body">
              <div class="vfd br-list">
                <div class="br-rows" data-el="br-rows"></div>
                <div class="br-status glow"><span data-el="br-path"></span><span data-el="br-count"></span></div>
              </div>
              <div class="br-ctl">
                <div class="jog" tabindex="0" role="slider" aria-label="Scroll list">
                  <div class="knob-skirt"></div><div class="knob"></div><div class="knob-dimple"></div>
                </div>
                <div class="knob-label">TUNING</div>
                <div class="br-btns">
                  <button class="btn" data-br="back"><span class="led" style="visibility:hidden"></span><span class="cap">BACK</span></button>
                  <button class="btn" data-br="enter"><span class="led" style="visibility:hidden"></span><span class="cap">ENTER</span></button>
                  <button class="btn" data-br="close"><span class="led" style="visibility:hidden"></span><span class="cap">CLOSE</span></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ha-card>`;

    const $ = (s) => this.shadowRoot.querySelector(s);
    this._el = {
      unit: $(".unit"),
      brand: $(".brand"),
      model: $(".model b"),
      seg: $('[data-el="seg"]'),
      l1: $('[data-el="l1"]'),
      l2: $('[data-el="l2"]'),
      spec: $('[data-el="spec"]'),
      bars: [...this.shadowRoot.querySelectorAll(".bar")],
      scalewrap: $('[data-el="scalewrap"]'),
      knob: $(".knob-wrap"),
      dimple: $(".knob-dimple"),
      presets: $('[data-el="presets"]'),
      browser: $(".browser"),
      brRows: $('[data-el="br-rows"]'),
      brSub: $('[data-el="br-sub"]'),
      brPath: $('[data-el="br-path"]'),
      brCount: $('[data-el="br-count"]'),
      jog: $(".jog"),
      presetGroup: $('[data-el="preset-group"]'),
      presetTitle: $('[data-el="preset-title"]'),
      spkGroup: $('[data-el="spk-group"]'),
      analog: $(".analog"),
      needle: $(".dial-needle"),
      vu: [...this.shadowRoot.querySelectorAll(".vu-bar")].map((b) => [...b.children]),
      tape1: $('[data-el="tape1"]'),
      tape2: $('[data-el="tape2"]'),
      counter: [...this.shadowRoot.querySelectorAll(".counter b")],
      spkBtns: $('[data-el="spk-btns"]'),

    };
    this._el.brand.textContent = c.brand;
    this._el.model.textContent = c.model;
    this._el.spec.style.display = c.show_spectrum ? "" : "none";
    this._scaleMode = null;
    this._lastSeg = null;
    this._presetMode = null;

    this.shadowRoot.querySelectorAll("[data-act]").forEach((b) =>
      b.addEventListener("click", (ev) => this._onAction(b.dataset.act, ev))
    );
    this._bindKnob();
    this._bindBrowser();
    this._applyWidth();
    if (c.layout === "micro") {
      this._bindMicro(cass ? $(".cassette") : analog ? $(".analog") : $(".vfd"));
    } else {
      const tap = analog ? $(".tape .label") : $(".texts");
      tap.addEventListener("click", () => this._openBrowser());
      tap.style.cursor = "pointer";
    }
    if (cass) {
      const deck = $(".cdeck");
      deck.querySelector('[data-slot="input"]').appendChild($('[data-el="in-sel"]'));
      const vol = $(".knob-col");
      vol.querySelector(".knob-label").textContent = "LEVEL";
      deck.querySelector('[data-slot="volume"]').appendChild(vol);
      deck.querySelector('[data-slot="speakers"]').appendChild($('[data-el="spk-group"]'));
      deck.querySelector(".cd-series").textContent = c.series || "Vintage series";
      deck.querySelector(".cd-brand").textContent = c.brand || "Vintage";
      deck.querySelector(".cd-mno").textContent = c.model || "VS-880";
      this._el.cdeck = deck;
      this._el.reels = [...deck.querySelectorAll(".reel")];
      this._el.taperun = deck.querySelector('[data-el="taperun"]');
      this._el.tape1 = deck.querySelector('[data-el="tape1"]');
      this._el.tape2 = deck.querySelector('[data-el="tape2"]');
      this._el.counter = [...deck.querySelectorAll(".counter b")];
      this._el.cdInput = deck.querySelector('[data-el="cd-input"]');
      this._el.vu = [...deck.querySelectorAll(".vu-bar")].map((b) => [...b.children]);
    }
    this._inSel = new RotarySelector($('[data-el="in-sel"]'), c.input_title || "Input", (i) => {
      const id = this._inSel.options[i]?.id;
      if (id && id !== this._mode) this._setMode(id);
    });
    this._fnSel = new RotarySelector($('[data-el="fn-sel"]'), c.function_title || "Function", (i) => this._selectFunction(i));
    this._spkSel = new RotarySelector($('[data-el="spk-sel"]'), c.speakers_title || "Speakers", (i) => this._selectSpeaker(i));
    this._built = true;
  }

  _presetKey() {
    return `${this._mode}|${this._presetList().map((p) => p.short || p.name || p.source || "").join("\u0000")}`;
  }

  /**
   * width: auto   – layout follows the card width (container queries)
   *        wide   – always the full-width receiver design, scaled to fit the card
   *        narrow – always the stacked design, scaled to fill the card
   */
  _applyWidth() {
    this._ro?.disconnect();
    const unit = this._el.unit;
    const mode = this._config.width || "auto";
    if (mode === "auto") { unit.style.width = ""; unit.style.zoom = ""; return; }
    const design = mode === "wide" ? (this._config.layout === "compact" ? 760 : 940) : 400;
    unit.style.width = `${design}px`;
    const card = this.shadowRoot.querySelector("ha-card");
    const fit = () => {
      const w = card.clientWidth;
      if (!w) return;
      const z = mode === "wide" ? Math.min(1, w / design) : Math.min(1.6, w / design);
      unit.style.zoom = String(Math.round(z * 1000) / 1000);
    };
    this._ro = new ResizeObserver(fit);
    this._ro.observe(card);
    fit();
  }

  /* ---------------- micro card ---------------- */

  _bindMicro(vfd) {
    vfd.style.cursor = "pointer";
    vfd.setAttribute("role", "button");
    vfd.setAttribute("tabindex", "0");
    vfd.title = "Tap: play / pause · Hold: controls";
    let timer = null, start = null, long = false;
    const cancel = () => { clearTimeout(timer); timer = null; start = null; };
    vfd.addEventListener("pointerdown", (ev) => {
      if (ev.button > 0) return;
      start = { x: ev.clientX, y: ev.clientY };
      long = false;
      vfd.classList.add("hold");
      timer = setTimeout(() => {
        long = true;
        vfd.classList.remove("hold");
        navigator.vibrate?.(15);
        this._openPopup();
      }, 550);
    });
    vfd.addEventListener("pointermove", (ev) => {
      if (start && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 10) { cancel(); vfd.classList.remove("hold"); }
    });
    vfd.addEventListener("pointerup", () => {
      vfd.classList.remove("hold");
      if (!start) return;
      const wasLong = long;
      cancel();
      if (!wasLong) this._microTap(vfd);
    });
    vfd.addEventListener("pointercancel", () => { cancel(); vfd.classList.remove("hold"); });
    vfd.addEventListener("contextmenu", (ev) => ev.preventDefault());
    vfd.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); this._microTap(vfd); }
      else if (ev.key === "ContextMenu" || (ev.key === "Enter" && ev.shiftKey)) { ev.preventDefault(); this._openPopup(); }
    });
  }

  _microTap(vfd) {
    vfd.classList.remove("flash");
    void vfd.offsetWidth; // restart the animation
    vfd.classList.add("flash");
    clearTimeout(this._flashCls);
    this._flashCls = setTimeout(() => vfd.classList.remove("flash"), 380);
    const st = this._stateObj();
    if (st?.state === "playing") this._call("media_pause");
    else this._startPlayback(st, st?.attributes || {});
  }

  /** Long press on the micro card: the full receiver in a popup over the page. */
  _openPopup() {
    if (this._popupHost) return;
    const host = document.createElement("div");
    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>
        .backdrop { position:fixed; inset:0; z-index:9999; display:flex; align-items:center; justify-content:center;
          padding:16px; background:rgba(0,0,0,.62); backdrop-filter:blur(3px); animation:in .18s ease-out; }
        @keyframes in { from { opacity:0; } to { opacity:1; } }
        .sheet { position:relative; width:min(var(--w), 100%); max-height:100%; overflow:auto; border-radius:12px;
          box-shadow:0 20px 60px rgba(0,0,0,.6); }
        .x { position:fixed; top:14px; right:14px; z-index:10; width:36px; height:36px; border-radius:50%; border:0; cursor:pointer;
          background:rgba(255,255,255,.14); color:#eee; font:18px/36px sans-serif; }
      </style>
      <div class="backdrop"><button class="x" title="Close">✕</button><div class="sheet"></div></div>`;
    const pl = this._config.popup_layout || "standard";
    root.querySelector(".sheet").style.setProperty("--w", pl === "compact" ? "620px" : "940px");
    const card = document.createElement("vintage-stereo-card");
    const { layout, popup_layout, ...rest } = this._config._raw || {};
    card.setConfig({ ...rest, layout: pl === "compact" ? "compact" : "standard" });
    root.querySelector(".sheet").appendChild(card);
    card.hass = this._hass;
    const close = () => {
      document.removeEventListener("keydown", onKey);
      host.remove();
      this._popupHost = null;
      this._popupCard = null;
      this._update();
    };
    const onKey = (ev) => { if (ev.key === "Escape") close(); };
    root.querySelector(".backdrop").addEventListener("click", (ev) => { if (ev.target === ev.currentTarget) close(); });
    root.querySelector(".x").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(host);
    this._popupHost = host;
    this._popupCard = card;
  }

  _renderPresets() {
    const list = this._presetList();

    this._el.presetTitle.textContent =
      this._mode === "radio" ? "Station preset" : this._mode === "sonos" ? "Sonos favorites" : "Playlist memory";
    this._el.presets.innerHTML = "";
    list.forEach((p, i) => {
      const b = document.createElement("button");
      b.className = "btn preset";
      b.title = p.name || p.url || p.uri || `Preset ${i + 1}`;
      b.innerHTML = `<span class="led"></span><span class="cap"></span><span class="lbl"></span>`;
      b.querySelector(".cap").textContent = String(i + 1);
      b.querySelector(".lbl").textContent = p.short || p.name || "";
      b.addEventListener("click", () => this._playPreset(i));
      this._el.presets.appendChild(b);
    });
    // MEMORY scan button sits last in the preset row.
    const mb = document.createElement("button");
    mb.className = "btn preset browse-open";
    mb.title = "Input source / playlists – browse sources, playlists, favorites and stations";
    mb.innerHTML = '<span class="led" style="visibility:hidden"></span><span class="cap">☰</span><span class="lbl">PLAYLISTS</span>';
    mb.addEventListener("click", () => this._openBrowser());
    this._el.presets.appendChild(mb);
    if (!list.length) this._el.presetTitle.textContent = "Input source · Playlists";
    this._presetMode = this._presetKey();
  }

  _renderScale(kind, band) {
    const key = `${kind}:${band}`;
    if (this._scaleMode === key) return;
    this._scaleMode = key;
    const w = this._el.scalewrap;
    if (kind === "radio") {
      const am = band === "AM";
      const nums = am ? [530, 600, 700, 800, 1000, 1200, 1400, 1600] : [88, 92, 96, 100, 104, 108];
      const [lo, hi] = am ? [522, 1620] : [87.5, 108];
      w.innerHTML = `<div class="scale glow">
          <div class="band">${am ? "AM kHz" : "FM MHz"}</div>
          <div class="ticks"></div><div class="ticks major"></div>
          <div class="nums">${nums.map((n) => `<span style="left:${((n - lo) / (hi - lo)) * 100}%">${n}</span>`).join("")}</div>
          <div class="needle"></div>
        </div>`;
      this._scaleRange = [lo, hi];
    } else {
      w.innerHTML = `<div class="times glow"><span data-t="pos">0:00</span><span data-t="dur">0:00</span></div>
        <div class="progress">${Array.from({ length: PROGRESS_SEGS }, () => "<i></i>").join("")}</div>`;
    }
  }

  _setText(lineEl, text) {
    const span = lineEl.firstElementChild;
    const t = text || "";
    if (span.textContent !== t) {
      span.textContent = t;
      lineEl.classList.remove("scroll");
      requestAnimationFrame(() => {
        if (span.scrollWidth > lineEl.clientWidth + 2) {
          lineEl.style.setProperty("--dur", `${Math.max(8, t.length * 0.35)}s`);
          lineEl.classList.add("scroll");
        }
      });
    }
  }

  _setSeg(text, digits) {
    const key = `${text}|${digits}`;
    if (this._lastSeg === key) return;
    this._lastSeg = key;
    this._el.seg.innerHTML = segmentSVG(text, digits);
  }

  _setInd(name, on) {
    const e = this.shadowRoot.querySelector(`[data-ind="${name}"]`);
    if (e) { e.classList.toggle("glow", !!on); e.classList.toggle("ghost", !on); }
  }
  _setLed(name, on) {
    const e = this.shadowRoot.querySelector(`[data-led="${name}"]`);
    if (e) e.classList.toggle("on", !!on);
  }

  /* ---------------- update ---------------- */

  _update(fromTick = false) {
    if (!this._built || !this._hass) return;
    // Valid modes: streamer (main player), tuner (radio), sonos.
    const valid = [];
    if (this._hasStreamer()) valid.push("streamer");
    if (this._config.presets.length) valid.push("radio");
    if (this._config.sonos.length) valid.push("sonos");
    if (valid.length && !valid.includes(this._mode)) this._mode = valid[0];
    if (this._config.layout === "micro") {
      try {
        const m = localStorage.getItem(this._storeKey("mode"));
        if (["radio", "sonos", "streamer"].includes(m) && valid.includes(m)) {
          if (m !== this._mode) { this._mode = m; this._scaleMode = null; }
        }
      } catch (e) { /* ignore */ }
      if (this._popupCard) this._popupCard.hass = this._hass;
    }
    const c = this._config;
    const radio = this._mode === "radio";
    if (!this._probed && this._spotifyEntity()) { this._probed = true; this._spotifyBrowseOk(); }
    if (this._presetMode !== this._presetKey()) this._renderPresets();

    const st = this._stateObj();
    const a = st?.attributes || {};
    const state = st?.state ?? "unavailable";
    const off = OFF_STATES.includes(state);
    const playing = state === "playing";
    const unit = this._el.unit;
    unit.classList.toggle("standby", off);
    this._el.seg.classList.toggle("dim-standby", !(off && c.show_clock));
    this.shadowRoot.querySelector(".power .led").classList.toggle("on", !off);

    // Indicators
    this._setInd("streamer", !off && this._mode === "streamer");
    this._setInd("radio", !off && radio);
    this._setInd("sonos", !off && this._mode === "sonos");
    this._setInd("stereo", !off && playing);
    this._setInd("play", playing);
    this._setInd("pause", state === "paused");
    this._setInd("shuffle", !off && !radio && a.shuffle);
    this._setInd("mute", !off && a.is_volume_muted);

    this._setLed("play", playing);
    this.shadowRoot.querySelector('[data-key="play"]')?.classList.toggle("down", playing || state === "paused");
    this.shadowRoot.querySelector('[data-key="pause"]')?.classList.toggle("down", state === "paused");
    this._setLed("shuffle", !radio && a.shuffle);
    this._updateFunctionKnob(a, off, radio);
    // RANDOM / REPEAT only make sense for Spotify and Sonos (and only if the player supports them).
    const feats = a.supported_features || 0;
    const shuffleBtn = this.shadowRoot.querySelector('[data-act="shuffle"]');
    const repeatBtn = this.shadowRoot.querySelector('[data-act="repeat"]');
    if (shuffleBtn) shuffleBtn.hidden = radio || (feats > 0 && !(feats & 32768));
    if (repeatBtn) repeatBtn.hidden = radio || (feats > 0 && !(feats & 262144));
    this._setLed("repeat", !radio && a.repeat && a.repeat !== "off");
    this._setLed("mute", a.is_volume_muted);
    const inputs = [];
    if (valid.includes("streamer")) inputs.push({ id: "streamer", label: this._deviceLabel() });
    if (valid.includes("sonos")) inputs.push({ id: "sonos", label: c.sonos_label || "Sonos" });
    if (valid.includes("radio")) inputs.push({ id: "radio", label: c.tuner_label || (c.style === "cassette" ? "Radio" : "Tuner") });
    this._inSel.setOptions(inputs);
    this._inSel.setValue(inputs.findIndex((o) => o.id === this._mode), false);
    const labels = c.speaker_labels || {};
    if (this._mode !== "streamer") {
      // Sonos rooms and the radio speaker are chosen with the SPEAKERS buttons.
      this._spkSel.setOptions([]);
    } else {
      const spk = this._speakerList(a).map((src) => ({ id: src, label: labels[src] || src }));
      // The playing source may be missing from source_list (e.g. "Network", "Spotify"): add it, so the knob points at it.
      if (spk.length >= 2 && spk.length < 10 && a.source && !spk.some((o) => o.id === a.source)) {
        spk.push({ id: a.source, label: labels[a.source] || a.source });
      }
      this._spkIsSource = !this._sourcesAreSpeakers(a);
      this._spkSel.setTitle(c.source_title || "Source");
      this._spkSel.setOptions(spk);
      const pend = this._selPending;
      if (pend && (a.source === pend.src || Date.now() - pend.t > 4000)) this._selPending = null;
      const curSrc = this._selPending ? this._selPending.src : a.source;
      this._spkSel.setValue(spk.findIndex((o) => o.id === curSrc), off);
    }

    // Preset LEDs
    const cur = radio ? this._currentRadioPreset()
      : this._mode === "sonos" ? this._currentSonosPreset() : this._currentSpotifyPreset();
    this._updateSpeakers(off);
    this._setInd("memory", !!cur && !off);
    [...this._el.presets.children].forEach((b, i) => b.querySelector(".led").classList.toggle("on", !off && cur?._i === i));

    // Volume knob
    const vol = this._volume(st);
    this._el.dimple.style.transform = `rotate(${vol * 300 - 150}deg)`;
    this._el.knob.setAttribute("aria-valuenow", String(Math.round(vol * 100)));

    // Display text
    let l1 = "", l2 = "";
    if (off) {
      l1 = state === "unavailable" ? "NO SIGNAL" : "STANDBY";
      l2 = "";
      if (c.show_clock) {
        const d = new Date();
        this._setSeg(`${String(d.getHours()).padStart(2, " ")}:${String(d.getMinutes()).padStart(2, "0")}`);
      } else this._setSeg("    ", 4);
      this._renderScale(radio ? "radio" : "spotify", cur?.band || "FM");
    } else if (radio) {
      const band = (cur?.band || "FM").toUpperCase();
      l1 = cur?.name || a.media_title || "TUNER";
      const now = [a.media_artist, a.media_title].filter(Boolean).join(" - ");
      l2 = now && now.toUpperCase() !== (cur?.name || "").toUpperCase() ? now : (cur?.info || a.app_name || "");
      if (cur?.frequency != null && band !== "DAB") {
        const f = Number(cur.frequency);
        this._setSeg(band === "AM" ? String(Math.round(f)) : f.toFixed(2), 5);
      } else {
        this._setSeg(cur ? `P ${cur._i + 1}` : "-- --", 5);
      }
      this._renderScale("radio", band === "AM" ? "AM" : "FM");
      const needle = this._el.scalewrap.querySelector(".needle");
      if (needle) {
        const [lo, hi] = this._scaleRange;
        let pos;
        if (cur?.frequency != null) pos = (Number(cur.frequency) - lo) / (hi - lo);
        else if (cur) pos = (cur._i + 0.5) / Math.max(1, c.presets.length);
        else pos = 0.04;
        needle.style.left = `${Math.min(99.5, Math.max(0.5, pos * 100))}%`;
      }
    } else {
      l1 = a.media_title || (state === "idle" ? "READY" : this._mode === "sonos" ? "SONOS" : this._deviceLabel().toUpperCase());
      l2 = [a.media_artist, a.media_album_name].filter(Boolean).join(" · ") || a.source || "";
      const dur = Number(a.media_duration) || 0;
      let pos = Number(a.media_position) || 0;
      if (playing && a.media_position_updated_at) pos += (Date.now() - Date.parse(a.media_position_updated_at)) / 1000;
      if (dur) pos = Math.min(pos, dur);
      const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
      this._setSeg(fmt(pos), 3);
      this._renderScale("spotify");
      const t = this._el.scalewrap;
      const tp = t.querySelector('[data-t="pos"]');
      if (tp) {
        tp.textContent = fmt(pos);
        t.querySelector('[data-t="dur"]').textContent = dur ? `-${fmt(Math.max(0, dur - pos))}` : "--:--";
        const n = dur ? Math.round((pos / dur) * PROGRESS_SEGS) : 0;
        t.querySelectorAll(".progress i").forEach((seg, i) => seg.classList.toggle("on", i < n));
      }
    }

    if (c.debug) l2 = `${this._activeEntityId()} · ${state} · F${a.supported_features ?? "-"}`;
    if (this._flash && Date.now() < this._flash.until) {
      l1 = this._flash.text;
      if (this._flash.sub != null) l2 = this._flash.sub;
    }
    this._setText(this._el.l1, l1);
    this._setText(this._el.l2, l2);
    if (this._el.analog) this._updateAnalog({ off, radio, playing, cur, l1, l2, a });
    if (this._el.cdeck) this._updateDeck({ off, radio, playing, l1, l2, a, state });

    // Spectrum (also drives the analog VU meters)
    if (c.show_spectrum || this._el.vu?.length) {
      if (playing && !this._specTimer) this._startSpectrum();
      this._specPlaying = playing;
    }
  }

  /* ---------------- analog design ---------------- */

  _updateAnalog({ off, radio, playing, cur, l1, l2, a }) {
    const el = this._el;
    el.analog.classList.toggle("lamp-off", off);
    el.analog.classList.toggle("tuner", radio && !off);
    // Dial needle: the station's frequency (or its preset slot) – it stays put on other inputs.
    if (radio && cur) {
      let pos;
      if (cur.frequency != null && (cur.band || "FM").toUpperCase() === "FM") pos = fmPos(Number(cur.frequency));
      else if (cur.frequency != null && (cur.band || "").toUpperCase() === "AM") pos = amPos(Number(cur.frequency));
      else pos = 4 + ((cur._i + 0.5) / Math.max(1, this._config.presets.length)) * 92;
      this._needlePos = Math.min(99, Math.max(1, pos));
    }
    el.needle.style.left = `${this._needlePos ?? 6}%`;
    const tuned = radio && playing && !off;
    el.analog.querySelector(".lamp.tuned").classList.toggle("on", tuned);
    el.analog.querySelector(".lamp.stereo").classList.toggle("on", tuned);
    const sig = tuned ? 4 + (Math.random() < 0.6 ? 1 : 0) : 0;
    el.analog.querySelectorAll(".sig i").forEach((x, k) => x.classList.toggle("on", k < sig));
    el.analog.querySelectorAll("[data-fn]").forEach((x) => {
      const on = x.dataset.fn === "mute" ? !!a.is_volume_muted : x.dataset.fn === this._mode;
      x.classList.toggle("on", on && !off);
      x.hidden = x.dataset.fn !== "mute" && !this._inSel.options.some((o) => o.id === x.dataset.fn);
    });
    // Tape-label "display" and mechanical counter (elapsed seconds).
    this._setText(el.tape1, off ? "" : l1);
    this._setText(el.tape2, off ? "" : l2);
    let secs = 0;
    if (!radio && !off) {
      secs = Number(a.media_position) || 0;
      if (playing && a.media_position_updated_at) secs += (Date.now() - Date.parse(a.media_position_updated_at)) / 1000;
    }
    const digits = String(Math.floor(secs) % 1000).padStart(3, "0");
    el.counter.forEach((d, k) => { if (d.textContent !== digits[k]) d.textContent = digits[k]; });
  }

  /* ---------------- cassette deck design ---------------- */

  _updateDeck({ off, radio, playing, l1, l2, a, state }) {
    const el = this._el;
    el.cdeck.classList.toggle("off", off);
    el.taperun.classList.toggle("on", playing);
    el.cdeck.querySelector(".cd-power").classList.toggle("on", !off);
    // Reels turn while playing; the tape pack moves from the left to the right reel over the track.
    let p = 0.5, secs = 0;
    if (!radio && !off) {
      secs = Number(a.media_position) || 0;
      if (playing && a.media_position_updated_at) secs += (Date.now() - Date.parse(a.media_position_updated_at)) / 1000;
      const dur = Number(a.media_duration) || 0;
      if (dur) p = Math.min(1, Math.max(0, secs / dur));
    }
    el.reels.forEach((r, i) => {
      r.classList.toggle("run", playing);
      const share = i === 0 ? 1 - p : p;
      r.querySelector(".pack").style.setProperty("--pack", `${(0.55 + share * 0.45) * 100}%`);
    });
    this._setText(el.tape1, off ? "" : l1);
    this._setText(el.tape2, off ? "" : l2);
    const shown = Math.max(0, Math.floor(secs) - (this._counterZero || 0));
    const digits = String(shown % 1000).padStart(3, "0");
    el.counter.forEach((d, k) => { if (d.textContent !== digits[k]) d.textContent = digits[k]; });
    const sh = el.cdeck.querySelector('[data-cd="shuffle"]');
    sh.classList.toggle("on", !!a.shuffle && !radio && !off);
    sh.parentElement.style.opacity = radio ? ".35" : "";
    el.cdeck.querySelector('[data-cd="mute"]').classList.toggle("on", !!a.is_volume_muted && !off);
    const curIn = this._inSel?.options.find((o) => o.id === this._mode);
    if (el.cdInput && curIn) el.cdInput.textContent = curIn.label.toUpperCase();
  }

  /* ---------------- spectrum analyser (decorative) ---------------- */

  _startSpectrum() {
    this._specTimer = setInterval(() => {
      const playing = this._specPlaying;
      let alive = false;
      const t = Date.now() / 1000;
      for (let i = 0; i < SPECTRUM_BARS; i++) {
        let target = 0;
        if (playing) {
          const shape = 0.95 - (i / SPECTRUM_BARS) * 0.5;           // more bass than treble
          const beat = Math.max(0, Math.sin(t * 7.5)) ** 6 * (i < 4 ? 0.35 : 0.1);
          target = Math.min(1, shape * (0.35 + Math.random() * 0.55) + beat);
        }
        const lv = this._levels[i];
        this._levels[i] = target > lv ? lv + (target - lv) * 0.7 : lv * 0.82;
        if (this._levels[i] >= this._peaks[i]) this._peaks[i] = this._levels[i];
        else this._peaks[i] = Math.max(0, this._peaks[i] - 0.025);
        if (this._levels[i] > 0.01 || this._peaks[i] > 0.01) alive = true;
        const bar = this._el.bars[i];
        bar.firstElementChild.style.height = `${this._levels[i] * 100}%`;
        bar.lastElementChild.style.bottom = `calc(${this._peaks[i] * 100}% - 2px)`;
        bar.lastElementChild.style.opacity = this._peaks[i] > 0.02 ? 1 : 0;
      }
      if (this._el.vu?.length) {
        // Both channels follow the same programme level (mean of all bands); each gets a small,
        // slowly wandering stereo difference so L and R move together but not identically.
        const mono = this._levels.reduce((x, y) => x + y, 0) / SPECTRUM_BARS;
        this._vuBal = this._vuBal || [0, 0];
        this._vuLvl = this._vuLvl || [0, 0];
        for (let ch = 0; ch < 2; ch++) {
          this._vuBal[ch] = this._vuBal[ch] * 0.85 + (Math.random() - 0.5) * 0.06;   // ±~4 %
          const target = Math.min(1, mono * 1.3 * (1 + this._vuBal[ch]));
          const cur = this._vuLvl[ch];
          this._vuLvl[ch] = target > cur ? cur + (target - cur) * 0.6 : cur * 0.88;  // fast attack, slow release
          const n = Math.round(this._vuLvl[ch] * this._el.vu[ch].length);
          this._el.vu[ch].forEach((seg, k) => seg.classList.toggle("on", k < n));
        }
      }
      if (!playing && !alive) this._stopSpectrum();
    }, 70);
  }
  _stopSpectrum() { clearInterval(this._specTimer); this._specTimer = null; }

  /* ---------------- volume knob ---------------- */

  _bindKnob() {
    const k = this._el.knob;
    const angleOf = (ev) => {
      const r = k.getBoundingClientRect();
      const dx = ev.clientX - (r.left + r.width / 2);
      const dy = ev.clientY - (r.top + r.height / 2);
      return (Math.atan2(dx, -dy) * 180) / Math.PI; // 0 = top, clockwise positive
    };
    let last = null;
    const send = (v, force) => {
      const now = Date.now();
      if (!force && this._lastSend && now - this._lastSend < 250) {
        clearTimeout(this._sendT);
        this._sendT = setTimeout(() => send(v, true), 250);
        return;
      }
      this._lastSend = now;
      this._call("volume_set", { volume_level: Math.round(v * 100) / 100 });
    };
    const setVol = (v, force) => {
      v = Math.min(1, Math.max(0, v));
      this._dragVol = v;
      this._pendingVol = { v, t: Date.now() };
      this._flashMsg(`VOLUME ${String(Math.round(v * 100)).padStart(2, " ")}`, null, 1200);
      send(v, force);
    };
    k.addEventListener("pointerdown", (ev) => {
      const stNow = this._stateObj()?.state;
      if (!stNow || stNow === "unavailable") return;
      k.setPointerCapture(ev.pointerId);
      k.style.cursor = "grabbing";
      last = this._volume(this._stateObj());
      this._dragVol = last;
    });
    k.addEventListener("pointermove", (ev) => {
      if (last == null) return;
      let ang = angleOf(ev);
      // Dead zone at the bottom: stick to the nearest end instead of jumping.
      if (ang > 150 || ang < -150) ang = last > 0.5 ? 150 : -150;
      const v = (ang + 150) / 300;
      if (Math.abs(v - last) > 0.5) return; // ignore wrap-around jumps
      last = v;
      setVol(v);
    });
    const end = () => {
      if (last == null) return;
      setVol(last, true);
      last = null;
      this._dragVol = null;
      k.style.cursor = "";
    };
    k.addEventListener("pointerup", end);
    k.addEventListener("pointercancel", end);
    k.addEventListener("wheel", (ev) => {
      ev.preventDefault();
      const v = this._volume(this._stateObj()) + (ev.deltaY < 0 ? 0.02 : -0.02);
      setVol(v);
      this._dragVol = null;
    }, { passive: false });
    k.addEventListener("keydown", (ev) => {
      const step = { ArrowUp: 0.02, ArrowRight: 0.02, ArrowDown: -0.02, ArrowLeft: -0.02, PageUp: 0.1, PageDown: -0.1 }[ev.key];
      if (step == null) return;
      ev.preventDefault();
      setVol(this._volume(this._stateObj()) + step, true);
      this._dragVol = null;
    });
  }

  /* ---------------- SPEAKERS buttons (grouping) ---------------- */

  _name(id) {
    const labels = this._config.speaker_labels || {};
    return labels[id] || this._hass?.states?.[id]?.attributes?.friendly_name || id;
  }

  /** Speakers offered for the current input (configurable per input, otherwise found automatically). */
  _speakerCandidates() {
    const c = this._config;
    const ok = (id) => { const st = this._hass.states[id]; return st && st.state !== "unavailable"; };
    let list;
    if (this._mode === "sonos") {
      list = Array.isArray(c.sonos_speakers) ? c.sonos_speakers : c.sonos;
    } else if (this._mode === "radio") {
      list = Array.isArray(c.tuner_speakers) ? c.tuner_speakers : this._radioCandidates();
    } else {
      const main = c.entity;
      const pf = this._platform(main);
      list = Array.isArray(c.streamer_speakers) ? c.streamer_speakers
        : [main, ...this._mediaPlayers().filter((id) => id !== main && pf && this._platform(id) === pf)];
    }
    return list.filter(ok).slice(0, 8);
  }

  /** The player the current input plays on (group leader). */
  _speakerMaster() {
    if (this._mode === "sonos") return this._sonosRoom();
    if (this._mode === "radio") return this._radioEntity();
    return this._config.entity;
  }

  /** Members of the master's group (master first), from the player's group_members attribute. */
  _speakerGroup(master) {
    if (!master) return [];
    const gm = this._hass.states[master]?.attributes?.group_members;
    const group = Array.isArray(gm) && gm.includes(master) ? gm : [master];
    return [master, ...group.filter((id) => id !== master)];
  }

  _setMaster(id) {
    const key = this._mode === "sonos" ? "sonos_room" : this._mode === "radio" ? "radio_player" : null;
    if (key) { try { localStorage.setItem(this._storeKey(key), id); } catch (e) { /* ignore */ } }
  }

  _updateSpeakers(off) {
    const cands = this._speakerCandidates();
    const show = cands.length > 1 || (this._mode === "radio" && cands.length > 0 && !this._config.radio_entity);
    this._el.spkGroup.hidden = !show;
    if (!show) return;
    const key = `${this._mode}|${cands.join(",")}`;
    if (this._spkKey !== key) {
      this._spkKey = key;
      this._el.spkBtns.innerHTML = "";
      cands.forEach((id, i) => {
        const b = document.createElement("button");
        b.className = "btn spk";
        b.dataset.id = id;
        b.title = this._name(id);
        b.innerHTML = '<span class="led"></span><span class="cap"></span><span class="lbl"></span>';
        b.querySelector(".cap").textContent = String.fromCharCode(65 + i); // A, B, C …
        b.querySelector(".lbl").textContent = this._name(id);
        b.addEventListener("click", () => this._toggleSpeaker(id));
        this._el.spkBtns.appendChild(b);
      });
    }
    const master = this._speakerMaster();
    const pend = this._spkPending && Date.now() - this._spkPending.t < 5000 ? this._spkPending.group : null;
    const group = pend || this._speakerGroup(master);
    [...this._el.spkBtns.children].forEach((b) => {
      const on = group.includes(b.dataset.id);
      b.querySelector(".led").classList.toggle("on", on && !off);
      b.classList.toggle("master", b.dataset.id === master);
    });
  }

  /**
   * Tap a speaker button: join it to the playing speaker, or leave the group.
   * When nothing is playing (or it can't be grouped) the tapped speaker becomes the main speaker.
   */
  _toggleSpeaker(id) {
    const master = this._speakerMaster();
    const group = this._speakerGroup(master);
    const mst = this._hass.states[master];
    const playing = mst && ["playing", "paused", "buffering"].includes(mst.state);
    const canGroup = (eid) => ((this._hass.states[eid]?.attributes?.supported_features || 0) & 524288)
      && this._platform(eid) && this._platform(eid) === this._platform(master);
    const done = (g) => { this._spkPending = { group: g, t: Date.now() }; this._update(); };

    if (!master) { this._setMaster(id); this._flashMsg("SPEAKER", this._name(id), 1600); done([id]); return; }

    if (id === master) {
      if (group.length < 2) { this._flashMsg("MAIN SPEAKER", this._name(id), 1600); return; }
      if (this._mode === "streamer") { this._flashMsg("MAIN SPEAKER", "CAN'T BE REMOVED", 1800); return; }
      // Hand the group over to the next speaker and drop this one.
      const next = group[1];
      this._setMaster(next);
      this._call("unjoin", {}, id);
      this._flashMsg("SPEAKER OFF", this._name(id), 1600);
      done(group.filter((g) => g !== id));
      return;
    }

    if (group.includes(id)) {
      this._call("unjoin", {}, id);
      this._flashMsg("SPEAKER OFF", this._name(id), 1600);
      done(group.filter((g) => g !== id));
      return;
    }

    if (playing && canGroup(id) && canGroup(master)) {
      this._call("join", { group_members: [id] }, master);
      this._flashMsg("SPEAKER ON", this._name(id), 1600);
      done([...group, id]);
      return;
    }

    if (this._mode === "streamer") {
      this._flashMsg("CAN'T GROUP", this._name(id), 2000);
      return;
    }
    // Not playing, or not groupable: move the input to this speaker instead.
    this._setMaster(id);
    this._flashMsg("SPEAKER", this._name(id), 1600);
    if (this._mode === "radio" && playing) {
      const cur = this._currentRadioPreset();
      if (cur) setTimeout(() => this._playPreset(cur._i), 50);
    }
    done([id]);
  }

  /* ---------------- function knob ---------------- */

  _functionOptions(a, radio) {
    const f = a.supported_features || 0;
    const has = (bit) => f === 0 || !!(f & bit);
    const opts = [{ id: "normal", label: "Normal" }];
    if (!radio && has(32768)) opts.push({ id: "random", label: "Random" });
    if (has(8)) opts.push({ id: "mute", label: "Muting" });
    return opts;
  }

  _functionValue(a) {
    if (a.is_volume_muted) return "mute";
    if (a.shuffle) return "random";
    return "normal";
  }

  _updateFunctionKnob(a, off, radio) {
    const opts = this._functionOptions(a, radio);
    this._fnSel.setOptions(opts);
    let v = this._functionValue(a);
    const pend = this._fnPending;
    if (pend) {
      if (pend.id === v || Date.now() - pend.t > 4000) this._fnPending = null;
      else v = pend.id;
    }
    // A state the knob has no position for (e.g. shuffle on a player that can't set it) shows as NORMAL.
    const idx = opts.findIndex((o) => o.id === v);
    this._fnSel.setValue(idx >= 0 ? idx : 0, off);
  }

  _selectFunction(i) {
    const opt = this._fnSel.options[i];
    if (!opt) return;
    const a = this._stateObj()?.attributes || {};
    const radio = this._mode === "radio";
    const id = opt.id;
    const want = {
      mute: id === "mute",
      shuffle: id === "random",
      repeat: id === "repeat" ? "all" : id === "repeat1" ? "one" : "off",
    };
    if (!!a.is_volume_muted !== want.mute) this._call("volume_mute", { is_volume_muted: want.mute });
    if (id !== "mute" && !radio) {
      const opts = this._fnSel.options.map((o) => o.id);
      if (opts.includes("random") && !!a.shuffle !== want.shuffle) this._call("shuffle_set", { shuffle: want.shuffle });
      if (opts.includes("repeat") && (a.repeat || "off") !== want.repeat) this._call("repeat_set", { repeat: want.repeat });
    }
    this._fnPending = { id, t: Date.now() };
    this._flashMsg(opt.label.toUpperCase(), null, 1000);
  }

  /* ---------------- speakers ---------------- */

  /** True when the active player's source_list holds speakers (Spotify Connect devices). */
  _sourcesAreSpeakers(a) {
    const mode = this._config.speaker_mode || "auto";
    if (mode === "source") return true;
    if (mode === "off") return false;
    const id = this._activeEntityId();
    const platform = this._hass?.entities?.[id]?.platform;
    const isSpotify = platform ? platform === "spotify" : id.includes("spotify");
    const n = Array.isArray(a?.source_list) ? a.source_list.length : 0;
    return isSpotify && n <= 10;
  }

  /** Entries for the SPEAKERS / SOURCE knob: Spotify Connect speakers, or the player's inputs. */
  _speakerList(a) {
    const list = Array.isArray(a?.source_list) ? a.source_list : [];
    const only = this._config.speakers;
    if (Array.isArray(only) && only.length) return only.filter((s) => list.includes(s));
    if ((this._config.speaker_mode || "auto") === "off") return [];
    if (this._sourcesAreSpeakers(a)) return list;
    // Device inputs (Wi-Fi, Line-in, Bluetooth …) go on the knob as SOURCE when there are few of them.
    return list.length <= 10 ? list : [];
  }

  /* ---------------- memory scan browser ---------------- */

  _openBrowser() {
    const el = this._el.browser;
    const st = this._stateObj();
    const a = st?.attributes || {};
    const menus = [];
    const presets = this._presetList();
    if (presets.length) {
      menus.push({
        title: this._mode === "radio" ? "Station presets" : this._mode === "sonos" ? "Sonos favorites" : "Playlist memory",
        expand: true,
        load: async () => presets.map((p, i) => ({
          title: p.name || p.source || p.uri || p.url || `Preset ${i + 1}`, play: true, run: () => this._playPreset(i),
        })),
      });
    }
    const sources = Array.isArray(a.source_list) ? a.source_list : [];
    const sourcesUsed = this._mode === "sonos" && !this._config.sonos_presets.length;
    if (sources.length && !sourcesUsed && !(this._speakerList(a).length && this._sourcesAreSpeakers(a))) {
      menus.push({
        title: this._mode === "streamer" ? "Input source" : "Favorites / sources",
        expand: true,
        load: async () => sources.map((src) => ({
          title: src, play: true, run: () => { this._call("select_source", { source: src }); this._flashMsg(src, "LOADING...", 1400); },
        })),
      });
    }
    if (this._mode === "radio" && (this._config.tuner_source === "local" || this._config.sr_browser)) {
      const playUrl = (st) => () => {
        const ent = this._radioEntity();
        if (!ent) { this._pickRadioSpeaker(() => playUrl(st)()); return; }
        this._call("play_media", { media_content_id: srUrl(st.slug, this._config.sr_quality), media_content_type: "music" }, ent);
        this._flashMsg(st.name, "SVERIGES RADIO", 1600);
      };
      menus.push({
        title: "Sveriges Radio – all channels",
        expand: true,
        load: async () => [...SR_NATIONAL, ...SR_EXTRA, ...SR_P4].map((st) => ({ title: st.name, play: true, run: playUrl(st) })),
      });
    }
    const spot = this._spotifyEntity();
    // Music Assistant: its player for this speaker browses the whole library (incl. Spotify playlists).
    const ma = this._mode !== "radio" ? this._maEntity(this._activeEntityId()) : null;
    if (ma) {
      menus.push({ title: "Playlists", expand: true, load: () => this._maPlaylists(ma) });
      menus.push({ title: "Music library", expand: true, load: () => this._browseLevel(null, ma) });
    }
    const spotOk = this._spotifyBrowseOk() !== false;
    if (spot && spotOk && spot !== this._activeEntityId() && this._mode !== "radio" && this._mode !== "spotify") {
      menus.push({ title: "Spotify", expand: true, load: () => this._browseLevel(null, spot, true) });
    }
    if (this._mode === "radio" && !this._config.radio_entity) {
      const cur = this._radioEntity();
      menus.push({
        title: `Radio speaker: ${cur ? this._hass.states[cur]?.attributes?.friendly_name || cur : "choose"}`,
        expand: true,
        load: async () => this._radioSpeakerItems(),
      });
    }
    const libIsSpotify = this._isSpotifyEntity(this._activeEntityId());
    if (this._config.browse !== false && !(libIsSpotify && !spotOk)) {
      menus.push({ title: "Library", expand: true, load: () => this._browseLevel() });
    }
    if (!menus.length) {
      menus.push({ title: spot && !spotOk ? "Spotify library unavailable" : "Nothing to browse", expand: false, play: false });
    }
    this._br = { stack: [], items: menus, sel: 0, title: "Memory scan", rot: 0 };
    el.hidden = false;
    this._renderBrowser();
    if (menus.length === 1 && menus[0].expand) this._brEnter();
    setTimeout(() => this._el.jog.focus({ preventScroll: true }), 50);
  }

  async _browseLevel(node, entityId = this._activeEntityId(), viaSpotify = false) {
    if (!entityId) return [];
    const msg = { type: "media_player/browse_media", entity_id: entityId };
    if (node) { msg.media_content_id = node.media_content_id; msg.media_content_type = node.media_content_type; }
    let res;
    try {
      res = await this._hass.callWS(msg);
    } catch (err) {
      if (this._isSpotifyEntity(entityId)) this._setSpotifyBrowse(false);
      throw err;
    }
    const audioOnly = (this._config.browse_filter || "audio") === "audio";
    return (res?.children || []).filter((ch) => !audioOnly || this._isAudioNode(ch)).map((ch) => ({
      title: ch.title || ch.media_content_id,
      expand: !!ch.can_expand,
      play: !!ch.can_play,
      load: () => this._browseLevel(ch, entityId, viaSpotify),
      run: () => {
        const spotifyHere = this._mode === "spotify" && this._isSpotifyEntity(entityId) && (this._splitSpotify() || this._config.spotify_speaker);
        if (viaSpotify || spotifyHere) { this._spotifyPlay(ch); return; }
        const go = () => {
          this._call("play_media", { media_content_id: ch.media_content_id, media_content_type: ch.media_content_type }, entityId);
          this._flashMsg(ch.title || "", "LOADING...", 1600);
        };
        if (entityId === this._activeEntityId() && this._needsSpeaker()) this._withSpeaker(go);
        else go();
      },
    }));
  }

  /* ---------------- Music Assistant ---------------- */

  /**
   * The Music Assistant player for a speaker: `ma_entity` (streamer) / `ma_entities` map, else the
   * music_assistant media_player with the same name, else the only Music Assistant player.
   */
  _maEntity(target) {
    const c = this._config;
    if (c.music_assistant === false || !this._hass || !target) return null;
    if (c.ma_entities && c.ma_entities[target]) return c.ma_entities[target];
    if (c.ma_entity && target === c.entity) return c.ma_entity;
    if (this._platform(target) === "music_assistant") return target;
    const mas = this._mediaPlayers().filter((id) => this._platform(id) === "music_assistant" && this._hass.states[id]?.state !== "unavailable");
    if (!mas.length) return null;
    const norm = (x) => String(x || "").toLowerCase().replace(/[^a-z0-9åäö]/g, "");
    const name = norm(this._hass.states[target]?.attributes?.friendly_name);
    const devId = this._hass.entities?.[target]?.device_id;
    return mas.find((id) => devId && this._hass.entities?.[id]?.device_id === devId)
      || mas.find((id) => norm(this._hass.states[id]?.attributes?.friendly_name) === name)
      || mas.find((id) => { const n = norm(this._hass.states[id]?.attributes?.friendly_name); return n && name && (n.includes(name) || name.includes(n)); })
      || (mas.length === 1 ? mas[0] : null);
  }

  /** Open Music Assistant's "Playlists" folder directly (falls back to its library root). */
  async _maPlaylists(ma) {
    const root = await this._browseLevel(null, ma);
    const pl = root.find((it) => /playlist/i.test(it.title) && it.expand);
    return pl ? pl.load() : root;
  }

  /** Hide things a stereo can't play: images, cameras, video, TTS, uploads. */
  _isAudioNode(ch) {
    const id = String(ch.media_content_id || "");
    const skipSources = ["media-source://image", "media-source://image_upload", "media-source://camera",
      "media-source://ai_task", "media-source://tts", "media-source://xbox", "media-source://frigate"];
    if (skipSources.some((p) => id === p || id.startsWith(p + "/"))) return false;
    const visual = ["image", "video", "movie", "tv_show", "season", "episode", "game"];
    if (visual.includes(ch.media_class)) return false;
    if (visual.includes(ch.children_media_class)) return false;
    const type = String(ch.media_content_type || "");
    if (/^(image|video)\//.test(type)) return false;
    return true;
  }

  _renderBrowser() {
    const br = this._br;
    if (!br) return;
    const rowsEl = this._el.brRows;
    const n = br.items.length;
    const vis = Math.max(5, Math.min(25, Math.floor((rowsEl.clientHeight || 133) / 19)));
    rowsEl.innerHTML = "";
    if (br.loading || br.error || !n) {
      const r = document.createElement("div");
      r.className = "br-row sel";
      r.innerHTML = '<span class="m"></span><span class="t"></span>';
      r.querySelector(".t").textContent = br.loading ? "LOADING..." : br.error ? "NO DATA" : "EMPTY";
      rowsEl.appendChild(r);
      if (br.error && typeof br.error === "string") {
        const e = document.createElement("div");
        e.className = "br-row";
        e.style.cssText = "white-space:normal;height:auto;font-size:10px;opacity:.75";
        e.innerHTML = '<span class="m"></span><span class="t"></span>';
        e.querySelector(".t").style.whiteSpace = "normal";
        e.querySelector(".t").textContent = br.error;
        rowsEl.appendChild(e);
      }
    } else {
      const start = Math.max(0, Math.min(br.sel - Math.floor(vis / 2), n - vis));
      for (let i = start; i < Math.min(n, start + vis); i++) {
        const it = br.items[i];
        const r = document.createElement("div");
        r.className = `br-row${i === br.sel ? " sel" : ""}`;
        r.innerHTML = '<span class="m"></span><span class="t"></span><span class="k"></span>';
        r.querySelector(".t").textContent = it.title;
        r.querySelector(".k").textContent = it.play ? "♪" : it.expand ? "▸" : "";
        r.addEventListener("click", () => { br.sel = i; this._renderBrowser(); this._brEnter(); });
        rowsEl.appendChild(r);
      }
    }
    const path = [...br.stack.map((s) => s.title), br.title].slice(1).join(" › ") || "Source / playlists";
    this._el.brSub.textContent = path;
    this._el.brPath.textContent = br.stack.length ? "◀ BACK" : "";
    this._el.brCount.textContent = n && !br.loading ? `${String(br.sel + 1).padStart(2, "0")}/${String(n).padStart(2, "0")}` : "--/--";
  }

  _brStep(d) {
    const br = this._br;
    if (!br || !br.items.length || br.loading) return;
    const sel = Math.max(0, Math.min(br.items.length - 1, br.sel + d));
    if (sel !== br.sel) { br.sel = sel; this._renderBrowser(); }
  }

  async _brEnter() {
    const br = this._br;
    const it = br?.items[br.sel];
    if (!it || br.loading) return;
    if (it.play && it.run) {
      it.run();
      this._closeBrowser();
      return;
    }
    if (!it.expand || !it.load) return;
    br.stack.push({ items: br.items, sel: br.sel, title: br.title });
    br.title = it.title;
    br.items = [];
    br.sel = 0;
    br.loading = true;
    br.error = false;
    this._renderBrowser();
    try {
      br.items = await it.load();
    } catch (e) {
      console.warn("vintage-stereo-card: browse failed", e);
      br.error = String(e?.message || e?.code || e || "error");
    }
    br.loading = false;
    if (this._br === br) this._renderBrowser();
  }

  _brBack() {
    const br = this._br;
    if (!br) return;
    const prev = br.stack.pop();
    if (!prev || (!prev.items.length && !br.stack.length)) return this._closeBrowser();
    Object.assign(br, prev, { loading: false, error: false });
    this._renderBrowser();
  }

  _closeBrowser() {
    this._br = null;
    this._el.browser.hidden = true;
  }

  _bindBrowser() {
    const jog = this._el.jog;
    const dimple = jog.querySelector(".knob-dimple");
    const STEP = 24; // degrees per list step, like detents on a tuning knob
    const turn = (deg) => {
      if (!this._br) return;
      this._br.rot += deg;
      dimple.style.transform = `rotate(${this._br.rot}deg)`;
    };
    const angleOf = (ev) => {
      const r = jog.getBoundingClientRect();
      return (Math.atan2(ev.clientX - (r.left + r.width / 2), -(ev.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    };
    let last = null, acc = 0;
    jog.addEventListener("pointerdown", (ev) => {
      jog.setPointerCapture(ev.pointerId);
      jog.style.cursor = "grabbing";
      last = angleOf(ev);
      acc = 0;
    });
    jog.addEventListener("pointermove", (ev) => {
      if (last == null) return;
      const ang = angleOf(ev);
      let d = ang - last;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      last = ang;
      acc += d;
      turn(d);
      while (acc >= STEP) { this._brStep(1); acc -= STEP; }
      while (acc <= -STEP) { this._brStep(-1); acc += STEP; }
    });
    const end = () => { last = null; jog.style.cursor = ""; };
    jog.addEventListener("pointerup", end);
    jog.addEventListener("pointercancel", end);
    let wheelT = 0;
    this._el.browser.addEventListener("wheel", (ev) => {
      ev.preventDefault();
      const now = Date.now();
      if (now - wheelT < 60) return;
      wheelT = now;
      const d = ev.deltaY > 0 ? 1 : -1;
      turn(d * STEP);
      this._brStep(d);
    }, { passive: false });
    this._el.browser.addEventListener("keydown", (ev) => {
      const k = ev.key;
      if (k === "ArrowDown" || k === "ArrowRight") { turn(STEP); this._brStep(1); }
      else if (k === "ArrowUp" || k === "ArrowLeft") { turn(-STEP); this._brStep(-1); }
      else if (k === "PageDown") this._brStep(7);
      else if (k === "PageUp") this._brStep(-7);
      else if (k === "Enter" || k === " ") this._brEnter();
      else if (k === "Backspace") this._brBack();
      else if (k === "Escape") this._closeBrowser();
      else return;
      ev.preventDefault();
      ev.stopPropagation();
    });
    this._el.browser.querySelectorAll("[data-br]").forEach((b) => b.addEventListener("click", () => {
      b.classList.add("pressed");
      setTimeout(() => b.classList.remove("pressed"), 120);
      ({ back: () => this._brBack(), enter: () => this._brEnter(), close: () => this._closeBrowser() })[b.dataset.br]();
    }));
  }

  _selectSpeaker(i) {
    const opt = this._spkSel.options[i];
    if (!opt) return;
    if (this._mode === "sonos") {
      try { localStorage.setItem(this._storeKey("sonos_room"), opt.id); } catch (e) { /* ignore */ }
      this._flashMsg("SONOS ROOM", opt.label, 1600);
      return;
    }
    this._flashMsg(this._spkIsSource ? "SOURCE" : "SPEAKERS", opt.label, 1600);
    if (opt.id === this._stateObj()?.attributes?.source) return;
    this._selPending = { src: opt.id, t: Date.now() };
    if (!this._spkIsSource) {
      try { localStorage.setItem(this._storeKey("last_speaker"), opt.id); } catch (e) { /* ignore */ }
    }
    const eid = this._activeEntityId();
    this._call("select_source", { source: opt.id }).then(() => setTimeout(() => this._refresh(eid), 800));
    this._update();
  }

  /* ---------------- actions ---------------- */

  _setMode(mode) {
    if (mode === "radio" && !this._config.presets.length) return;
    if (mode === "sonos" && !this._config.sonos.length) return;
    this._mode = mode;
    try { localStorage.setItem(this._storeKey("mode"), mode); } catch (e) { /* ignore */ }
    this._scaleMode = null;
    const names = { radio: "TUNER", sonos: "SONOS", streamer: this._deviceLabel().toUpperCase() };
    this._flashMsg(names[mode] || mode.toUpperCase(), "", 1000);
  }

  _playPreset(i) {
    const radio = this._mode === "radio";
    const p = this._presetList()[i];
    if (!p) return;
    if (radio) {
      try { localStorage.setItem(this._storeKey("radio"), String(i)); } catch (e) { /* ignore */ }
      const entity = p.entity || this._radioEntity();
      if (!entity) { this._pickRadioSpeaker(() => this._playPreset(i)); return; }
      this._call("play_media", {
        media_content_id: p.media_content_id || p.url,
        media_content_type: p.media_content_type || "music",
      }, entity);
      const f = p.frequency != null ? `${p.band === "AM" ? p.frequency + " KHZ" : Number(p.frequency).toFixed(1) + " MHZ"}` : "";
      this._flashMsg(`P${i + 1} ${p.name || ""}`.trim(), f || "TUNING...", 1400);
    } else if (this._mode === "sonos") {
      const entity = p.entity || this._sonosRoom();
      if (p.source) this._call("select_source", { source: p.source }, entity);
      else this._call("play_media", {
        media_content_id: p.media_content_id || p.url || p.uri,
        media_content_type: p.media_content_type || "music",
      }, entity);
      this._flashMsg(`F${i + 1} ${p.name || p.source || ""}`.trim(), "LOADING...", 1400);
    } else {
      if (this._needsSpeaker()) { this._withSpeaker(() => this._playPreset(i)); return; }
      const uri = p.uri || p.media_content_id;
      const type = p.media_content_type || p.type || (uri && uri.split(":")[1]) || "playlist";
      // Spotify URI but the main player isn't Spotify: play it through the Spotify account on this speaker.
      const spot = this._spotifyEntity();
      if (String(uri).startsWith("spotify:") && spot && !this._isSpotifyEntity(p.entity || this._config.entity)) {
        this._spotifyPlay({ media_content_id: uri, media_content_type: type, title: p.name });
        return;
      }
      try { localStorage.setItem(this._storeKey(`last_${this._mode}`), String(i)); } catch (e) { /* ignore */ }
      this._call("play_media", { media_content_id: uri, media_content_type: type }, p.entity || this._config.entity);
      this._flashMsg(`M${i + 1} ${p.name || ""}`.trim(), "LOADING...", 1400);
    }
  }

  /**
   * PLAY: resume if something is loaded; from stop (idle/off with nothing loaded) start the
   * current/last preset, otherwise open Memory scan so something can be chosen.
   */
  /* ---------------- Spotify account → any Spotify Connect speaker ---------------- */

  _isSpotifyEntity(id) {
    const platform = this._hass?.entities?.[id]?.platform;
    return platform ? platform === "spotify" : String(id).startsWith("media_player.spotify");
  }

  /** The Spotify integration's player: `spotify_entity`, the main entity if it is one, or auto-detected. */
  _spotifyEntity() {
    const c = this._config;
    if (c.spotify_entity) return c.spotify_entity;
    if (this._isSpotifyEntity(c.entity)) return c.entity;
    const ents = this._hass?.entities || {};
    return Object.keys(ents).find((id) => id.startsWith("media_player.") && ents[id].platform === "spotify" && this._hass.states[id]) || null;
  }

  /**
   * Name of the Spotify Connect device to play on. `spotify_speaker` may be a device name or a
   * media_player entity (matched by friendly name); otherwise the active player's name is tried.
   */
  _spotifySpeakerName(spotId) {
    const list = this._hass.states[spotId]?.attributes?.source_list || [];
    const norm = (x) => String(x || "").trim().toLowerCase();
    const find = (name) => list.find((d) => norm(d) === norm(name)) || null;
    const cand = [];
    const sp = this._config.spotify_speaker;
    if (sp) {
      if (String(sp).startsWith("media_player.")) cand.push(this._hass.states[sp]?.attributes?.friendly_name);
      else cand.push(sp);
    }
    if (this._config.entity !== spotId) cand.push(this._hass.states[this._config.entity]?.attributes?.friendly_name);
    const active = this._activeEntityId();
    if (active !== spotId) cand.push(this._hass.states[active]?.attributes?.friendly_name);
    for (const n of cand) { const hit = n && find(n); if (hit) return hit; }
    return null;
  }

  /** Name to hand to Spotcast (it can find devices the Spotify integration can't see). */
  _spotcastDeviceName() {
    const sp = this._config.spotify_speaker;
    if (sp && !String(sp).startsWith("media_player.")) return sp;
    const eid = sp && String(sp).startsWith("media_player.") ? sp : this._config.entity;
    return this._hass.states[eid]?.attributes?.friendly_name || null;
  }

  /** Spotcast installed? Returns "v5" (spotcast.play_media), "legacy" (spotcast.start) or null. */
  _spotcast() {
    if (this._config.spotcast === false) return null;
    const sv = this._hass?.services?.spotcast;
    if (!sv) return null;
    if (sv.play_media) return "v5";
    if (sv.start) return "legacy";
    return null;
  }

  /** Start a Spotify URI with Spotcast on the configured speaker. */
  _spotcastPlay(uri, title) {
    const kind = this._spotcast();
    let data;
    if (kind === "v5") {
      const target = this._config.spotcast_entity || (String(this._config.spotify_speaker || "").startsWith("media_player.") ? this._config.spotify_speaker : this._config.entity);
      data = { media_player: { entity_id: target }, spotify_uri: uri };
    } else {
      data = { device_name: this._spotcastDeviceName(), uri, force_playback: true };
    }
    if (this._config.debug) console.info("vintage-stereo-card → spotcast", kind, data);
    this._flashMsg(title || "SPOTIFY", "SPOTCAST", 2000);
    return Promise.resolve(this._hass.callService("spotcast", kind === "v5" ? "play_media" : "start", data)).catch((err) => {
      this._flashMsg("ERR SPOTCAST", String(err?.message || err), 4000);
    });
  }

  /** Play a Spotify library item on the right speaker: transfer first if needed, then play_media. */
  async _spotifyPlay(node) {
    if (String(node.media_content_id || "").startsWith("spotify:")) {
      try { localStorage.setItem(this._storeKey("last_uri"), JSON.stringify({ id: node.media_content_id, type: node.media_content_type, title: node.title })); } catch (e) { /* ignore */ }
    }
    const spot = this._spotifyEntity();
    const a = this._hass.states[spot]?.attributes || {};
    const target = this._spotifySpeakerName(spot);
    const ready = (a.supported_features || 0) & FEAT.PLAY_MEDIA;
    const viaSpotcast = this._spotcast() && String(node.media_content_id || "").startsWith("spotify:");
    if (!target && viaSpotcast) { this._spotcastPlay(node.media_content_id, node.title); return; }
    if (target && (a.source !== target || !ready)) {
      const ok = await this._transferTo(spot, target, FEAT.PLAY_MEDIA);
      if (!ok) { if (viaSpotcast) this._spotcastPlay(node.media_content_id, node.title); return; }
    } else if (!target && !ready) {
      const list = a.source_list || [];
      this._flashMsg("NO SPEAKER", list.length ? "SET SPOTIFY SPEAKER" : "OPEN SPOTIFY ON A SPEAKER", 3500);
      return;
    }
    this._call("play_media", { media_content_id: node.media_content_id, media_content_type: node.media_content_type }, spot, { noWake: true });
    this._flashMsg(node.title || "", "SPOTIFY", 1800);
  }

  /* ---------------- default Spotify speaker ---------------- */

  /** True when Spotify should first be moved to `spotify_speaker` before playing. */
  _needsSpeaker() {
    if (this._mode !== "spotify" || this._transferring) return false;
    const spot = this._activeEntityId();
    if (!this._isSpotifyEntity(spot)) return false;
    if (!this._config.spotify_speaker && !this._splitSpotify()) return false;
    const target = this._spotifySpeakerName(spot);
    const a = this._stateObj(spot)?.attributes || {};
    if (!target) {
      if (this._config.spotify_speaker) this._flashMsg("NO SPEAKER", `${this._config.spotify_speaker} NOT FOUND`, 2500);
      return false;
    }
    this._speakerTarget = target;
    return a.source !== target;
  }

  /** Transfer Spotify playback to `spotify_speaker`, then run `fn`. */
  async _withSpeaker(fn) {
    const target = this._speakerTarget || this._config.spotify_speaker;
    this._transferring = true;
    try {
      await this._transferTo(this._activeEntityId(), target, FEAT.PLAY);
      fn();
    } finally {
      setTimeout(() => { this._transferring = false; }, 3000);
    }
  }

  /** Ask HA to refresh an entity now (the Spotify integration otherwise polls every ~30 s). */
  _refresh(entityId) {
    try {
      return Promise.resolve(this._hass.callService("homeassistant", "update_entity", { entity_id: entityId })).catch(() => {});
    } catch (e) { return Promise.resolve(); }
  }

  /**
   * Move playback to `target` (select_source), refresh the entity and wait until it
   * reports `needBit` (e.g. PLAY). Resolves true when ready, false on timeout.
   */
  async _transferTo(entityId, target, needBit) {
    const labels = this._config.speaker_labels || {};
    this._flashMsg("SPEAKER", `${labels[target] || target} …`, 6000);
    this._selPending = { src: target, t: Date.now() };
    await this._call("select_source", { source: target }, entityId, { noWake: true });
    const t0 = Date.now();
    let lastRefresh = 0;
    while (Date.now() - t0 < 7000) {
      if (Date.now() - lastRefresh > 1500) { lastRefresh = Date.now(); this._refresh(entityId); }
      await new Promise((r) => setTimeout(r, 400));
      const f = this._hass.states[entityId]?.attributes?.supported_features || 0;
      if (!needBit || f & needBit) { this._flashMsg("SPEAKER", labels[target] || target, 1200); return true; }
    }
    this._flashMsg("SPEAKER ASLEEP", `${labels[target] || target} DID NOT WAKE`, 3500);
    return false;
  }

  /** Spotify has no active device: wake it on the default/last speaker, then retry the command. */
  async _wakeAndRetry(entityId, needBit, retry) {
    if (this._waking) return;
    const a = this._hass.states[entityId]?.attributes || {};
    const list = a.source_list || [];
    let target = this._spotifySpeakerName(entityId);
    if (!target || !list.includes(target)) {
      let last = null;
      try { last = localStorage.getItem(this._storeKey("last_speaker")); } catch (e) { /* ignore */ }
      target = list.includes(last) ? last : list.includes(a.source) ? a.source : null;
    }
    if (!target) {
      // Spotcast can start on speakers the Spotify integration can't see – resume the last list there.
      let last = null;
      try { last = JSON.parse(localStorage.getItem(this._storeKey("last_uri")) || "null"); } catch (e) { /* ignore */ }
      if (this._spotcast() && last?.id) { this._spotcastPlay(last.id, last.title); return; }
      this._flashMsg("NO ACTIVE DEVICE", list.length ? "CHOOSE A SPEAKER" : "START SPOTIFY ON A SPEAKER", 3500);
      return;
    }
    this._waking = true;
    try {
      if (await this._transferTo(entityId, target, needBit)) await retry();
    } finally {
      this._waking = false;
    }
  }

  _startPlayback(st, a) {
    if (this._needsSpeaker()) {
      this._withSpeaker(() => { const s2 = this._stateObj(); this._startPlayback(s2, s2?.attributes || {}); });
      return;
    }
    const state = st?.state;
    if (state === "unavailable") { this._flashMsg("NO SIGNAL", "PLAYER UNAVAILABLE", 2500); return; }
    const loaded = !!(a.media_title || a.media_content_id);
    if (state === "paused" || (loaded && state !== "off" && state !== "idle")) { this._call("media_play"); return; }
    if (this._mode === "radio" && this._config.presets.length) {
      const cur = this._currentRadioPreset();
      this._playPreset(cur ? cur._i : 0);
      return;
    }
    if (loaded && state === "idle") { this._call("media_play"); return; }
    const list = this._presetList();
    if (list.length) {
      let i = 0;
      try { i = Number(localStorage.getItem(this._storeKey(`last_${this._mode}`))) || 0; } catch (e) { /* ignore */ }
      const cur = this._mode === "sonos" ? this._currentSonosPreset() : null;
      this._playPreset(cur ? cur._i : Math.min(i, list.length - 1));
      return;
    }
    // Inactive Spotify (only SELECT_SOURCE supported): media_play wakes it on a speaker and resumes.
    const f = a.supported_features || 0;
    if (f > 0 && !(f & FEAT.PLAY) && f & FEAT.SELECT_SOURCE) { this._call("media_play"); return; }
    // Nothing queued and no presets: try a plain play, then let the user pick something.
    this._call("media_play");
    this._openBrowser();
    this._flashMsg("SELECT MUSIC", "NOTHING QUEUED", 2500);
  }

  _stepPreset(dir) {
    const list = this._config.presets;
    if (!list.length) return;
    const cur = this._currentRadioPreset();
    const i = cur ? (cur._i + dir + list.length) % list.length : 0;
    this._playPreset(i);
  }

  _onAction(act, ev) {
    const st = this._stateObj();
    const a = st?.attributes || {};
    const radio = this._mode === "radio";
    const off = OFF_STATES.includes(st?.state);
    const btn = ev?.currentTarget;
    if (btn) { btn.classList.add("pressed"); setTimeout(() => btn.classList.remove("pressed"), 120); }

    switch (act) {
      case "power": {
        const f = a.supported_features || 0;
        if (st?.state === "unavailable") { this._flashMsg("NO SIGNAL", "PLAYER UNAVAILABLE", 2500); break; }
        if (off && f & FEAT.TURN_ON) this._call("turn_on");
        else if (!off && f & FEAT.TURN_OFF) this._call("turn_off");
        else if (radio && off) this._stepPreset(0);
        else this._call(st?.state === "playing" ? "media_pause" : "media_play");
        break;
      }
      case "mode-spotify": this._setMode("spotify"); break;
      case "mode-radio": this._setMode("radio"); break;
      case "playpause":
        if (st?.state === "playing") this._call("media_pause");
        else this._startPlayback(st, a);
        break;
      case "stop": this._call("media_stop"); break;
      case "play":
        this._startPlayback(st, a);
        break;
      case "pause": // like a tape deck: pressing PAUSE again releases it
        this._call(st?.state === "paused" ? "media_play" : "media_pause");
        break;
      case "prev": radio ? this._stepPreset(-1) : this._call("media_previous_track"); break;
      case "next": radio ? this._stepPreset(1) : this._call("media_next_track"); break;
      case "shuffle":
        if (!radio) { this._call("shuffle_set", { shuffle: !a.shuffle }); this._flashMsg(a.shuffle ? "RANDOM OFF" : "RANDOM ON", null, 1000); }
        break;
      case "repeat": {
        if (radio) break;
        const order = ["off", "all", "one"];
        const next = order[(order.indexOf(a.repeat || "off") + 1) % order.length];
        this._call("repeat_set", { repeat: next });
        this._flashMsg(`REPEAT ${next.toUpperCase()}`, null, 1000);
        break;
      }
      case "browse": this._openBrowser(); break;
      case "rec": this._flashMsg("REC", "RECORD INHIBITED", 1200); break;
      case "input-next": {
        const opts = this._inSel.options;
        if (opts.length > 1) this._setMode(opts[(opts.findIndex((o) => o.id === this._mode) + 1) % opts.length].id);
        break;
      }
      case "counter-reset": {
        const a2 = this._stateObj()?.attributes || {};
        let secs = Number(a2.media_position) || 0;
        if (this._stateObj()?.state === "playing" && a2.media_position_updated_at) secs += (Date.now() - Date.parse(a2.media_position_updated_at)) / 1000;
        this._counterZero = Math.floor(secs);
        this._update();
        break;
      }
      case "mute":
        this._call("volume_mute", { is_volume_muted: !a.is_volume_muted });
        break;
    }
  }
}

if (!customElements.get("vintage-stereo-card")) {
  customElements.define("vintage-stereo-card", VintageStereoCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "vintage-stereo-card")) {
  window.customCards.push({
    type: "vintage-stereo-card",
    name: "Vintage Stereo Card",
    description: "Late-80s hi-fi receiver for Spotify and internet radio, with VFD display and volume knob.",
    preview: true,
    documentationURL: "https://github.com/fredrikrudin/Vintage-Stereo",
  });
}

console.info(
  `%c VINTAGE-STEREO-CARD %c v${VS_VERSION} `,
  "color:#7cecff;background:#111;font-weight:700;letter-spacing:2px",
  "color:#111;background:#7cecff;font-weight:700"
);
