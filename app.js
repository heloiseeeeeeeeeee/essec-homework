/* Behaviour of the site: layout, animations, navigation. */
const AUTHOR = window.AUTHOR, SESSIONS = window.SESSIONS;

const pad = n => String(n).padStart(2, "0");
const $ = s => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = () => innerWidth <= 860;
$("#author").textContent = AUTHOR;
$("#total").textContent = pad(SESSIONS.length);

/* ---------- cork texture, generated once ---------- */
(() => {
  try {
    const s = 360, cv = document.createElement("canvas"); cv.width = cv.height = s;
    const g = cv.getContext("2d");
    g.fillStyle = "#c4925a"; g.fillRect(0, 0, s, s);
    const tones = ["#a8733f", "#d8a76b", "#8c5a2c", "#e6c08a", "#b98149", "#f0d3a4", "#7a4b22"];
    let seed = 3; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 6500; i++) {
      const x = r() * s, y = r() * s, w = .5 + r() * 2.4, h = .4 + r() * 1.8, ang = r() * Math.PI;
      g.fillStyle = tones[(r() * tones.length) | 0]; g.globalAlpha = .5 + r() * .5;
      for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
        const X = x + dx, Y = y + dy; if (X < -4 || X > s + 4 || Y < -4 || Y > s + 4) continue;
        g.beginPath(); g.ellipse(X, Y, w, h, ang, 0, 6.2832); g.fill();
      }
    }
    document.documentElement.style.setProperty("--cork", `url(${cv.toDataURL()})`);
  } catch (e) {}
})();

/* ---------- generative art, one motif per session ---------- */
const arts = [];
function makeArt(canvas, type, fg, bg, word) {
  const a = { el: canvas, ctx: canvas.getContext("2d"), type, fg, bg, word, t: (typeof type === "number" ? type : 1) * 3, speed: .5, visible: true, w: 0, h: 0 };
  const size = () => {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5);
    a.w = r.width; a.h = r.height;
    canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d);
    a.ctx.setTransform(d, 0, 0, d, 0, 0); draw(a);
  };
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => a.visible = e.isIntersecting).observe(canvas);
  arts.push(a); return a;
}
function draw(a) {
  const { ctx: c, w, h, t, fg, bg } = a; if (!w || !h) return;
  const cx = w / 2, cy = h / 2, m = Math.min(w, h), TAU = Math.PI * 2;
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  c.strokeStyle = fg; c.fillStyle = fg; c.lineWidth = 1;
  switch (a.type) {
    case 0: // breathing rings
      for (let i = 1; i <= 26; i++) { c.beginPath(); c.arc(cx, cy, Math.max(1, i * m * .017 + Math.sin(t + i * .45) * 5), 0, TAU); c.stroke(); } break;
    case 1: // flowing lines
      for (let i = 0; i < 34; i++) { const y0 = h * (i + .5) / 34, amp = 12 * Math.sin(i * .3 + t * .5); c.beginPath();
        for (let x = 0; x <= w; x += 6) { const y = y0 + Math.sin(x * .02 + t + i * .25) * amp; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } break;
    case 2: { // dot field with a moving lens
      const px = cx + Math.cos(t * .7) * w * .3, py = cy + Math.sin(t * .9) * h * .3, s = 15;
      c.beginPath(); for (let x = s / 2; x < w; x += s) for (let y = s / 2; y < h; y += s) { const r = Math.max(.6, 6 - Math.hypot(x - px, y - py) / 26); c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } c.fill(); break; }
    case 3: { // equaliser bars
      const n = 44, bw = w / n;
      for (let i = 0; i < n; i++) { const v = (.5 + .5 * Math.sin(i * .35 + t)) * (.5 + .5 * Math.cos(i * .12 - t * .6)), bh = Math.max(2, v * h * .8); c.fillRect(i * bw + bw * .3, cy - bh / 2, bw * .4, bh); } break; }
    case 4: { // a field of numbers where 7 keeps coming back
      const s = m / 7.5, cols = Math.floor(w / s), rows = Math.floor(h / s), ox = (w - cols * s) / 2, oy = (h - rows * s) / 2, others = [1, 2, 3, 4, 5, 6, 8, 9, 10];
      c.textAlign = "center"; c.textBaseline = "middle";
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const r = Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1, r2 = Math.abs(Math.sin(i * 39.346 + j * 11.135) * 24634.6345) % 1;
        const n = r < .33 ? 7 : others[Math.floor(r2 * 9)], x = ox + (i + .5) * s, y = oy + (j + .5) * s, glow = .5 + .5 * Math.sin(t * 1.2 - (i + j) * .45);
        if (n === 7) { c.globalAlpha = .45 + .55 * glow; c.font = `600 ${s * (.5 + .12 * glow)}px Helvetica, Arial, sans-serif`; }
        else { c.globalAlpha = .18; c.font = `400 ${s * .32}px Helvetica, Arial, sans-serif`; }
        c.fillText(n === 10 ? 10 : n, x, y);
      }
      c.globalAlpha = 1; break; }
    case 5: { // scrolling feed of video cards
      const cols = 3, gap = m * .05, cw = (Math.min(w, m * 1.1) - gap * (cols + 1)) / cols, ch = cw * 1.7, x0 = cx - (cw * cols + gap * (cols - 1)) / 2;
      for (let k = 0; k < cols; k++) {
        const off = ((t * (14 + k * 6)) % (ch + gap)), x = x0 + k * (cw + gap);
        for (let y = -ch - off + (k % 2) * ch * .45; y < h + ch; y += ch + gap) {
          c.beginPath(); c.roundRect ? c.roundRect(x, y, cw, ch, cw * .12) : c.rect(x, y, cw, ch); c.stroke();
          const px = x + cw / 2, py = y + ch / 2, s = cw * .12;
          c.beginPath(); c.moveTo(px - s * .6, py - s); c.lineTo(px + s, py); c.lineTo(px - s * .6, py + s); c.closePath(); c.fill();
        }
      } break; }
    case 6: // orbits
      for (let i = 0; i < 22; i++) { c.beginPath(); c.ellipse(cx, cy, m * .42, Math.max(1, m * .14 * (1 + .45 * Math.sin(t + i * .5))), i * Math.PI / 22 + t * .12, 0, TAU); c.stroke(); } break;
    case "word": { // the platform's name, set in plain type, letters breathing in turn
      const txt = a.word || "", fs = Math.min(m * .3, w * 1.5 / Math.max(txt.length, 1));
      c.font = `700 ${fs}px Helvetica, Arial, sans-serif`; c.textBaseline = "middle"; c.textAlign = "left";
      const widths = [...txt].map(ch => c.measureText(ch).width), total = widths.reduce((p, q) => p + q, 0);
      let x = cx - total / 2;
      [...txt].forEach((ch, k) => { c.globalAlpha = .35 + .65 * (.5 + .5 * Math.sin(t * 1.3 - k * .6)); c.fillText(ch, x, cy + Math.sin(t * 1.3 - k * .6) * fs * .04); x += widths[k]; });
      c.globalAlpha = .25; for (let i = 0; i < 3; i++) { const yy = cy + fs * (.75 + i * .18); c.fillRect(cx - total / 2, yy, total * (.35 + .65 * (.5 + .5 * Math.sin(t * .8 + i))), 1); }
      c.globalAlpha = 1; break; }
    case 7: { // rotating lattice
      const n = 9, s = m / n * .82, ox = cx - s * (n - 1) / 2, oy = cy - s * (n - 1) / 2;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = ox + i * s, y = oy + j * s, d = Math.hypot(x - cx, y - cy);
        c.save(); c.translate(x, y); c.rotate(Math.sin(t - d * .02) * 1.2); const k = s * .5 * (.4 + .6 * Math.abs(Math.cos(t * .7 - d * .015))); c.strokeRect(-k / 2, -k / 2, k, k); c.restore(); } break; }
  }
}

/* ---------- build panels ---------- */
const track = $("#track");
SESSIONS.forEach((s, i) => {
  const b = document.createElement("button");
  const soon = s.ready === false;
  b.className = "panel" + (soon ? " soon" : ""); b.dataset.cursor = soon ? "Soon" : "Open";
  b.setAttribute("aria-label", soon ? `Session ${i + 1}, coming soon` : `Open session ${i + 1}: ${s.title}${s.speaker ? ", " + s.speaker : ""}`);
  b.innerHTML = `<div class="panel-meta"><b>Session ${i + 1}</b><span>${soon ? "" : s.date}</span></div><canvas></canvas>
    <div class="panel-text"><h3>${soon ? "Coming soon" : s.title}</h3>${s.speaker ? `<p>${s.speaker}</p>` : ""}</div>`;
  track.appendChild(b);
  const art = makeArt(b.querySelector("canvas"), s.art ?? i % 8, "#f2f2f0", "#161616", s.artWord);
  art.panel = true;
  if (soon) art.still = true;
  else { b.addEventListener("mouseenter", () => art.speed = 2.2); b.addEventListener("mouseleave", () => art.speed = .5); }
  if (!soon) b.addEventListener("click", e => openRoom(i, e.clientX || innerWidth / 2, e.clientY || innerHeight / 2));
});
const tail = document.createElement("div");
tail.className = "ticket";
tail.innerHTML = `<div class="t-top">GUEST SPEAKER SERIES<br>ESSEC BUSINESS SCHOOL<br>TERM 2026</div>
  <div class="t-big">SG</div><div class="t-city">SINGAPORE</div>
  <p>More sessions will be added as the term goes on.</p>
  <div class="t-no">NO. ${pad(SESSIONS.filter(s => s.ready !== false).length)} / ${pad(SESSIONS.length)}</div><div class="t-bar" aria-hidden="true"></div>`;
track.appendChild(tail);

/* ---------- pinned horizontal scroll ---------- */
const wrap = $("#wrap");
let dist = 0, target = 0, pos = 0;
function layout() {
  if (mobile()) { wrap.style.height = ""; dist = 0; return; }
  dist = Math.max(0, track.scrollWidth - innerWidth);
  wrap.style.height = (innerHeight + dist) + "px";
}
function readScroll() {
  if (mobile()) return;
  const p = Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / (wrap.offsetHeight - innerHeight || 1)));
  target = p * dist;
  $("#barfill").style.width = p * 100 + "%";
  const N = SESSIONS.length;
  $("#count").textContent = pad(Math.min(N, Math.max(1, Math.round(p * (N - 1)) + 1)));
}
addEventListener("scroll", readScroll, { passive: true });
addEventListener("resize", () => { layout(); readScroll(); });

/* ---------- main loop ---------- */
let last = performance.now(), artClock = 0;
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!mobile() && pos !== target) { pos = target; track.style.transform = `translate3d(${-pos}px,0,0)`; }
  artClock += dt;
  if (artClock >= 1 / 30 && !reduce) {
    const step = artClock; artClock = 0;
    for (const a of arts) {
      if (!a.visible || a.still || !a.el.isConnected) continue;
      if (a.panel && openIdx >= 0) continue;
      a.t += step * a.speed; draw(a);
    }
  }
  requestAnimationFrame(loop);
}

/* ---------- session room ---------- */
const room = $("#room"), body = $("#roomBody");
let openIdx = -1, roomArt = null;

function roomHTML(i) {
  const s = SESSIONS[i], ni = SESSIONS.findIndex((x, k) => k > i && x.ready !== false), n = ni > 0 ? SESSIONS[ni] : null;
  return `
  <section class="r-hero">
    <div>
      <div class="r-num">${pad(i + 1)}</div>
      <h2>${s.title}</h2>${s.subtitle ? `<p class="r-sub">${s.subtitle}</p>` : ""}
      ${s.definition ? `<p class="def">${s.definition}</p>` : ""}
      <dl class="who">
        ${s.speaker ? `<div><dt>${/,| and /.test(s.speaker) ? "Speakers" : "Speaker"}</dt><dd>${s.speaker}</dd></div>` : ""}
        ${s.role || s.company ? `<div><dt>${s.role ? "Role" : "From"}</dt><dd>${[s.role, s.company].filter(Boolean).join(", ")}</dd></div>` : ""}
        ${s.date ? `<div><dt>Date</dt><dd>${s.date}</dd></div>` : ""}
      </dl>
    </div>
    <div class="r-art"><canvas></canvas></div>
  </section>

  <section class="r-section">
    <div class="r-title"><h3>Key<br>learnings</h3><p>The ideas from ${s.speaker || "this session"} that I want to remember. Open each one for the detail.</p></div>
    <ul class="learn">
      ${s.learnings.map(l => `<li>
        <button class="l-head" aria-expanded="false" data-cursor="Read"><span>${l.t}</span><i class="l-icon" aria-hidden="true"></i></button>
        <div class="l-body"><div><p>${l.d}</p></div></div></li>`).join("")}
    </ul>
  </section>

  ${s.quiz && s.quiz.length ? `<section class="r-section quiz">
    <div class="r-title"><h3>Test<br>yourself</h3><p>A few quick questions to check what stuck. Pick an answer; a wrong one is crossed out so you can try again.<span class="score" id="score">Score: 0 / ${s.quiz.length}</span></p></div>
    <ul class="quiz-list">
      ${s.quiz.map((q, k) => `<li data-q="${k}">
        <p class="q-text">${q.q}</p>
        <div class="q-opts">${q.options.map((o, j) => `<button data-o="${j}" data-cursor="Pick">${o}</button>`).join("")}</div>
        <p class="q-why" hidden>${q.why || ""}</p></li>`).join("")}
    </ul>
  </section>` : ""}

  ${s.essay ? essayHTML(s) : `<section class="r-section reflect">
    <div class="r-title"><h3>Reflec&shy;tion</h3></div>
    ${s.quote ? `<p class="lit">${s.quote.split(" ").map(w => `<span>${w}</span>`).join(" ")}</p>` : ""}
    <div class="notes">${s.notes.map(x => `<div class="note"><h4>${x.h}</h4><div class="note-body">${x.p.split("\n\n").map(par => `<p>${par}</p>`).join("")}</div></div>`).join("")}</div>
  </section>`}

  <button class="next" data-go="${n ? ni : -1}" data-cursor="${n ? "Next" : "Back"}">
    <small>${n ? "Next: session " + (ni + 1) : "You have reached the end"}</small>
    <strong>${n ? n.title : "All sessions"}</strong>
  </button>`;
}

/* ---------- reflection written as an interactive essay ---------- */
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const words = t => t.split(" ").map(w => `<span>${w}</span>`).join(" ");
function essayHTML(s) {
  const e = s.essay; let fn = 0, figN = 0;
  const para = p => `<p class="e-p">${p.replace(/\[\[(.+?)\]\]/g, (_, n) => { fn++; return `<button class="fn" aria-expanded="false" data-cursor="Note">${fn}</button><span class="fn-note" hidden><b>${fn}</b> ${n}</span>`; })}</p>`;
  const figure = b => {
    const name = b.figure; figN++;
    if (name === "chain" && s.chain) return `<figure class="fig chain" data-fig="chain">
      <figcaption><b>Figure ${figN}</b> ${b.caption || "The handoff chain. Click a step, or play the chain."}</figcaption>
      <div class="c-track"><i class="c-line"></i>${s.chain.map((c, k) => `<button class="c-step${c.human ? " human" : ""}" data-k="${k}" data-cursor="Step"><span>${k + 1}</span><em>${c.role}</em></button>`).join("")}</div>
      <div class="c-panel" aria-live="polite"></div>
      <button class="c-play" data-cursor="Play" data-label="${b.play || "Play the chain"}">${b.play || "Play the chain"}</button>
    </figure>`;
    if (name === "scores" && s.scores) return `<figure class="fig scores" data-fig="scores">
      <figcaption><b>Figure ${figN}</b> ${b.caption || "Creative scores out of 10, rated by the AI through three agency lenses. Switch lens, open a row for the verdict."}</figcaption>
      <div class="s-tabs" role="tablist">${["Average", ...s.scores.lenses].map((l, k) => `<button role="tab" data-l="${k - 1}" aria-selected="${k === 0}" data-cursor="Lens">${l}</button>`).join("")}</div>
      <ul class="s-rows">${s.scores.items.map(it => `<li class="${it.best ? "best" : ""}"><button class="s-row" aria-expanded="false" data-cursor="Open">
        <span class="s-name">${it.name}</span><span class="s-bar"><i data-v='${JSON.stringify(it.v)}'></i></span><b class="s-val">0.0</b></button>
        <div class="s-verdict"><div><p>${it.verdict}</p></div></div></li>`).join("")}</ul>
    </figure>`;
    if (name === "matrix" && s.matrix) { const m = s.matrix; return `<figure class="fig matrix" data-fig="matrix">
      <figcaption><b>Figure ${figN}</b> ${b.caption || "Click a quadrant."}</figcaption>
      <div class="m-wrap"><span class="m-y">${m.y}</span>
        <div class="m-grid">${m.cells.map((c, k) => `<button class="m-cell${c.best ? " best" : ""}" data-k="${k}" data-cursor="Open"><b>${c.name}</b><em>${c.tag || ""}</em></button>`).join("")}</div>
        <span class="m-x">${m.x}</span></div>
      <div class="c-panel m-panel" aria-live="polite"></div>
    </figure>`; }
    if (name === "split" && s.split) { const sp = s.split; return `<figure class="fig split" data-fig="split">
      <figcaption><b>Figure ${figN}</b> ${b.caption || "Click a group."}</figcaption>
      <div class="sp-dots">${Array.from({ length: 100 }, (_, k) => `<i class="${k < sp.parts[0].pct ? "a" : "b"}"></i>`).join("")}</div>
      <div class="s-tabs sp-tabs">${sp.parts.map((p, k) => `<button data-k="${k}" aria-selected="false" data-cursor="Show">${p.pct}% ${p.label}</button>`).join("")}</div>
      <div class="c-panel sp-panel" aria-live="polite"></div>
    </figure>`; }
    return "";
  };
  return `<section class="essay"><div class="e-sheet">
    <header class="e-head">
      <h3 class="e-title">${e.title}</h3>
      <p class="e-stand">${e.standfirst}</p>
    </header>
    <div class="e-grid">
      <nav class="e-rail" aria-label="Chapters"><i class="e-meter"><b></b></i>
        <ol>${e.chapters.map((c, k) => `<li><button data-ch="${k}" data-cursor="Go"><span>${ROMAN[k]}</span>${c.h}</button></li>`).join("")}</ol>
      </nav>
      <div class="e-text">
        ${e.chapters.map((c, k) => `<section class="e-ch" id="ch-${k}">
          <h4 class="e-h"><span>${ROMAN[k]}</span>${c.h}</h4>
          ${c.blocks.map(b => typeof b === "string" ? para(b) : b.quote ? `<blockquote class="e-quote lit">${words(b.quote)}</blockquote>` : b.figure ? figure(b) : "").join("")}
        </section>`).join("")}
        ${e.closing ? `<p class="e-close lit">${words(e.closing)}</p>` : ""}
      </div>
    </div>
  </div></section>`;
}

function wireEssay(s) {
  const ess = body.querySelector(".essay"); if (!ess) return;
  /* side notes */
  ess.querySelectorAll(".fn").forEach(b => b.onclick = () => {
    const n = b.nextElementSibling, open = n.hidden; n.hidden = !open;
    b.setAttribute("aria-expanded", open); b.classList.toggle("on", open);
  });
  /* chapter rail */
  ess.querySelectorAll(".e-rail button").forEach(b => b.onclick = () => {
    const t = ess.querySelector("#ch-" + b.dataset.ch);
    room.scrollTo({ top: room.scrollTop + t.getBoundingClientRect().top - 110, behavior: reduce ? "auto" : "smooth" });
  });
  /* paragraphs and figures rise in */
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); if (x.target.dataset.fig === "scores") setLens(x.target, -1); } }), { root: room, rootMargin: "0px 0px -12% 0px" });
  ess.querySelectorAll(".e-p,.fig,.e-h").forEach(el => io.observe(el));
  /* figure: handoff chain */
  const chain = ess.querySelector(".chain");
  if (chain) {
    const steps = chain.querySelectorAll(".c-step"), panel = chain.querySelector(".c-panel"), line = chain.querySelector(".c-line");
    let timer = 0;
    const show = k => {
      const c = s.chain[k];
      steps.forEach((b, j) => { b.classList.toggle("on", j === k); b.classList.toggle("done", j < k); });
      line.style.setProperty("--p", k / (steps.length - 1));
      panel.innerHTML = `<p class="c-role">${k + 1}. ${c.role}</p><p class="c-does">${c.does}</p>${c.note ? `<p class="c-note">${c.note}</p>` : ""}`;
    };
    const stop = () => { clearInterval(timer); timer = 0; const pb = chain.querySelector(".c-play"); pb.textContent = pb.dataset.label; };
    steps.forEach(b => b.onclick = () => { stop(); show(+b.dataset.k); });
    chain.querySelector(".c-play").onclick = e => {
      if (timer) return stop();
      let k = 0; show(0); e.currentTarget.textContent = "Pause";
      timer = setInterval(() => { k++; if (k >= steps.length) return stop(); show(k); }, 2200);
    };
    show(0);
  }
  /* figure: 2x2 matrix */
  const mx = ess.querySelector(".matrix");
  if (mx) {
    const cells = mx.querySelectorAll(".m-cell"), panel = mx.querySelector(".m-panel");
    const show = k => { const c = s.matrix.cells[k]; cells.forEach((b, j) => b.classList.toggle("on", j === k));
      panel.innerHTML = `<p class="c-role">${c.name}</p><p class="c-does">${c.d}</p>${c.ex ? `<p class="c-note">${c.ex}</p>` : ""}`; };
    cells.forEach(b => b.onclick = () => show(+b.dataset.k));
    show(Math.max(0, s.matrix.cells.findIndex(c => c.best)));
  }
  /* figure: 100-dot split */
  const sp = ess.querySelector(".split");
  if (sp) {
    const tabs = sp.querySelectorAll(".sp-tabs button"), panel = sp.querySelector(".sp-panel");
    const show = k => { const p = s.split.parts[k];
      tabs.forEach((b, j) => b.setAttribute("aria-selected", j === k)); sp.dataset.on = k;
      panel.innerHTML = `<p class="c-role">${p.pct}% ${p.label}</p><p class="c-does">${p.d}</p>${p.ex ? `<p class="c-note">${p.ex}</p>` : ""}`; };
    tabs.forEach(b => b.onclick = () => show(+b.dataset.k));
    show(0);
  }
  /* figure: creative scores */
  const sc = ess.querySelector(".scores");
  if (sc) {
    sc.querySelectorAll(".s-tabs button").forEach(b => b.onclick = () => setLens(sc, +b.dataset.l));
    sc.querySelectorAll(".s-row").forEach(b => b.onclick = () => { const li = b.parentElement, o = li.classList.toggle("open"); b.setAttribute("aria-expanded", o); });
  }
}
function setLens(sc, l) {
  sc.querySelectorAll(".s-tabs button").forEach(b => b.setAttribute("aria-selected", +b.dataset.l === l));
  sc.querySelectorAll(".s-bar i").forEach(i => {
    const v = JSON.parse(i.dataset.v), val = l < 0 ? v.reduce((a, b) => a + b, 0) / v.length : v[l];
    i.style.width = val * 10 + "%";
    i.closest(".s-row").querySelector(".s-val").textContent = val.toFixed(1);
  });
}
function essayScroll() {
  const ess = body.querySelector(".essay"); if (!ess) return;
  const txt = ess.querySelector(".e-text"), r = txt.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * .5 - r.top) / r.height));
  ess.querySelector(".e-meter b").style.transform = `scaleY(${p})`;
  ess.style.setProperty("--read", p);
  let cur = 0;
  ess.querySelectorAll(".e-ch").forEach((c, k) => { if (c.getBoundingClientRect().top < innerHeight * .45) cur = k; });
  ess.querySelectorAll(".e-rail li").forEach((li, k) => li.classList.toggle("on", k === cur));
  if (ess.dataset.cur != cur) {
    ess.dataset.cur = cur;
    const ol = ess.querySelector(".e-rail ol"), li = ol.children[cur];
    if (ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: li.offsetLeft - 18, behavior: reduce ? "auto" : "smooth" });
  }
}
room.addEventListener("scroll", essayScroll, { passive: true });

function fill(i) {
  if (roomArt) arts.splice(arts.indexOf(roomArt), 1);
  body.innerHTML = roomHTML(i);
  roomArt = makeArt(body.querySelector(".r-art canvas"), SESSIONS[i].art ?? i % 8, "#000000", "#ffffff", SESSIONS[i].artWord);
  roomArt.speed = .7;
  $("#where").textContent = `Session ${i + 1}`;
  $("#prev").disabled = !SESSIONS.some((x, k) => k < i && x.ready !== false); $("#nextBtn").disabled = !SESSIONS.some((x, k) => k > i && x.ready !== false);
  body.querySelectorAll(".l-head").forEach(btn => btn.onclick = () => {
    const li = btn.parentElement, open = li.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  let score = 0;
  body.querySelectorAll(".quiz-list li").forEach(li => {
    const q = SESSIONS[i].quiz[+li.dataset.q]; let firstTry = true;
    li.querySelectorAll(".q-opts button").forEach(btn => btn.onclick = () => {
      if (+btn.dataset.o === q.answer) {
        btn.classList.add("right");
        li.querySelectorAll(".q-opts button").forEach(b => b.disabled = true);
        li.querySelector(".q-why").hidden = false;
        if (firstTry) score++;
        $("#score").textContent = `Score: ${score} / ${SESSIONS[i].quiz.length}`;
      } else { btn.classList.add("wrong"); btn.disabled = true; firstTry = false; }
    });
  });
  body.querySelector(".next").onclick = e => {
    const g = +e.currentTarget.dataset.go;
    g < 0 ? closeRoom() : goRoom(g);
  };
  wireEssay(SESSIONS[i]);
  lightWords(); essayScroll();
}

function openRoom(i, x, y) {
  room.style.setProperty("--x", x + "px"); room.style.setProperty("--y", y + "px");
  openIdx = i; fill(i); room.scrollTop = 0;
  document.documentElement.classList.add("locked");
  room.classList.add("open");
  history.replaceState(null, "", "#session-" + (i + 1));
  setTimeout(() => $("#close").focus({ preventScroll: true }), 400);
}
function closeRoom() {
  if (openIdx < 0) return;
  const p = track.children[openIdx + 1];
  if (p) { const r = p.getBoundingClientRect(); room.style.setProperty("--x", r.left + r.width / 2 + "px"); room.style.setProperty("--y", r.top + r.height / 2 + "px"); }
  room.classList.remove("open");
  document.documentElement.classList.remove("locked");
  history.replaceState(null, "", location.pathname);
  if (p) p.focus({ preventScroll: true });
  openIdx = -1;
}
function goRoom(i) {
  const d = i > openIdx ? 1 : -1;
  while (SESSIONS[i] && SESSIONS[i].ready === false) i += d;
  if (i < 0 || i >= SESSIONS.length || i === openIdx) return;
  openIdx = i; body.classList.add("swap");
  setTimeout(() => { fill(i); room.scrollTop = 0; history.replaceState(null, "", "#session-" + (i + 1)); requestAnimationFrame(() => body.classList.remove("swap")); }, 380);
}

/* words of the reflection light up as you scroll */
function lightWords() {
  body.querySelectorAll(".lit").forEach(p => {
    const r = p.getBoundingClientRect(), words = p.children;
    const prog = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
    const on = reduce ? words.length : Math.round(prog * words.length);
    for (let k = 0; k < words.length; k++) words[k].classList.toggle("on", k < on);
  });
}
room.addEventListener("scroll", lightWords, { passive: true });

$("#close").onclick = closeRoom;
$("#prev").onclick = () => goRoom(openIdx - 1);
$("#nextBtn").onclick = () => goRoom(openIdx + 1);
addEventListener("keydown", e => {
  if (openIdx < 0) return;
  if (e.key === "Escape") closeRoom();
  if (e.key === "ArrowRight") goRoom(openIdx + 1);
  if (e.key === "ArrowLeft") goRoom(openIdx - 1);
});

/* ---------- start ---------- */
layout(); readScroll(); requestAnimationFrame(loop);
if (document.fonts) document.fonts.ready.then(() => { layout(); readScroll(); });
const h = location.hash.match(/session-(\d+)/);
if (h) { const i = Math.min(SESSIONS.length, Math.max(1, +h[1])) - 1; room.style.transition = "none"; openRoom(i, innerWidth / 2, innerHeight / 2); requestAnimationFrame(() => room.style.transition = ""); }
