/* A character on an IK rig. A pose is a set of targets; the elbows and knees are solved from them. */
const REST = { x: 0, y: 0, lean: 0, head: 0, lh: [228, 348], rh: [372, 348], lf: [272, 572], rf: [328, 572] };
const P = o => ({ ...REST, ...o });
const MOVES = {
  Wave: { 0: P(), 6: P({ rh: [428, 140], head: 7, lean: -3 }), 10: P({ rh: [376, 128], head: 4, lean: -3 }), 14: P({ rh: [430, 140], head: 7, lean: -3 }), 18: P({ rh: [378, 128], head: 4, lean: -2 }), 24: P() },
  Jump: { 0: P(), 5: P({ y: 48, lh: [190, 300], rh: [410, 300], head: 0 }), 11: P({ y: -92, lh: [178, 128], rh: [422, 128], lf: [238, 452], rf: [350, 474], head: -5 }), 16: P({ y: 42, lh: [180, 270], rh: [420, 270], head: 4 }), 24: P() },
  Cheer: { 0: P(), 4: P({ y: 24, lh: [246, 290], rh: [354, 290], head: 5 }), 8: P({ y: -4, lh: [206, 106], rh: [394, 106], head: -7, lean: 3 }), 13: P({ y: 6, lh: [226, 124], rh: [416, 118], head: 7, lean: -3 }), 18: P({ y: -4, lh: [206, 106], rh: [394, 106], head: -7, lean: 3 }), 24: P() },
  Bow: { 0: P(), 6: P({ y: 10, head: 6, lh: [262, 340], rh: [306, 262] }), 12: P({ y: 30, head: 16, lean: 7, lh: [262, 330], rh: [306, 266] }), 17: P({ y: 30, head: 16, lean: 7, lh: [262, 330], rh: [306, 266] }), 24: P() },
  Think: { 0: P(), 7: P({ x: 8, y: 5, rh: [318, 206], lh: [292, 306], head: 9, lean: 2 }), 14: P({ x: 10, y: 6, rh: [320, 204], lh: [294, 306], head: 13, lean: 3 }), 20: P({ x: 8, y: 5, rh: [318, 206], lh: [292, 306], head: -4, lean: 1 }), 24: P() }
};
const FRAMES = 24, calm = matchMedia("(prefers-reduced-motion: reduce)");
const mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], t)) : a + (b - a) * t;
function poseAt(keys, f) {
  const k = Object.keys(keys).map(Number).sort((a, b) => a - b);
  const b = k.find(n => n >= f) ?? k.at(-1), a = k.findLast(n => n <= f) ?? k[0];
  if (a === b) return structuredClone(keys[a]);
  let t = (f - a) / (b - a); t = t * t * (3 - 2 * t);
  return Object.fromEntries(Object.keys(REST).map(n => [n, mix(keys[a][n], keys[b][n], t)]));
}
const spin = ([x, y], [cx, cy], deg) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
function bend(a, b, l1, l2, side, down) {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = Math.min(d, l1 + l2 - .5), e = [a[0] + dx / d * m, a[1] + dy / d * m];
  dx /= d; dy /= d; const q = Math.max(m, Math.abs(l1 - l2) + 1), u = (l1 * l1 - l2 * l2 + q * q) / (2 * q), h = Math.sqrt(Math.max(0, l1 * l1 - u * u));
  const c = [1, -1].map(s => [a[0] + dx * u - dy * h * s, a[1] + dy * u + dx * h * s]), sc = p => p[0] * side + p[1] * down;
  return [sc(c[0]) > sc(c[1]) ? c[0] : c[1], e];
}
function solve(p) {
  const hip = [300 + p.x, 372 + p.y], up = q => spin([q[0] + p.x, q[1] + p.y], hip, p.lean);
  const s = { hip, neck: up([300, 200]), shL: up([256, 226]), shR: up([344, 226]), hL: [280 + p.x, 378 + p.y], hR: [320 + p.x, 378 + p.y] };
  [s.elL, s.haL] = bend(s.shL, [p.lh[0] + p.x, p.lh[1] + p.y], 72, 70, -1, .6);
  [s.elR, s.haR] = bend(s.shR, [p.rh[0] + p.x, p.rh[1] + p.y], 72, 70, 1, .6);
  [s.knL, s.ftL] = bend(s.hL, p.lf, 101, 101, -1, 0);
  [s.knR, s.ftR] = bend(s.hR, p.rf, 101, 101, 1, 0);
  s.head = spin([s.neck[0], s.neck[1] - 66], s.neck, p.lean + p.head);
  return s;
}
const L = (...pts) => "M" + pts.map(q => q.map(n => n.toFixed(1)).join(" ")).join("L");
const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
const HAIR = "M-57 4C-66-34-56-66-34-76l-6-9 15 4C-10-92 12-93 24-84l14-5-6 10C54-68 66-38 57 6l-5 18-7-26-3 8-9-26-6 20-12-26-9 28-13-26-7 28-14-22-10 24-4-8-6 26z";
function figure(p, look = [0, 0], ghost = false) {
  const s = solve(p), J = "#2b2a2c", D = "#1c1b1d", T = "#363539", K = "#f0bd92";
  const leg = (h, k, f, side) => {
    const a = ang(k, f) - 90, t = ang(h, k) - 90;
    return `<path d="${L(h, k, f)}" stroke="${D}" stroke-width="43"/><path d="${L([h[0] - 7, h[1]], [k[0] - 7, k[1]], [f[0] - 6, f[1] - 8])}" stroke="${T}" stroke-width="15"/>
    <g transform="translate(${(h[0] + k[0]) / 2} ${(h[1] + k[1]) / 2}) rotate(${t})"><rect x="${side < 0 ? -28 : 6}" y="-4" width="22" height="42" rx="4" fill="${T}"/><rect x="${side < 0 ? -30 : 4}" y="-8" width="26" height="13" rx="3" fill="#48464b"/></g>
    <g transform="translate(${f}) rotate(${a * .5})"><path d="M-13-2h26v16h-26z" fill="${K}"/><path d="M-24-12q24 9 48 0v13q-24 9-48 0z" fill="#48464b"/><path d="${side < 0 ? "M15 6C17 20 18 24 16 32H-34C-37 22-28 17-17 14L-13 6z" : "M-15 6C-17 20-18 24-16 32H34C37 22 28 17 17 14L13 6z"}" fill="#fff"/><path d="${side < 0 ? "M16 26H-35v6q0 3 4 3H12q5 0 4-9z" : "M-16 26H35v6q0 3-4 3H-12q-5 0-4-9z"}" fill="#c9c6bf"/><path d="M${side * 8} 13l${side * 10} 5M${side * 13} 9l${side * 10} 5" stroke="#aaa69d" stroke-width="2.5"/></g>`;
  };
  const arm = (h, e, w, side) => {
    const m = mix(e, w, .42), a = ang(e, w) - 90;
    return `<path d="${L(e, w)}" stroke="${K}" stroke-width="19"/><g transform="translate(${w}) rotate(${a})"><path d="M-10-5C-13 8-12 24-4 31 3 34 10 28 11 14L10-5z" fill="${K}"/><path d="M${side * -8} 4q${side * -10} 6 ${side * -8} 17" stroke="${K}" stroke-width="7"/><path d="M-3 18v11M3 18v11" stroke="#d89a6b" stroke-width="1.8"/></g>
    <path d="${L(h, e, m)}" stroke="${J}" stroke-width="37"/><path d="${L([h[0] - 7, h[1] - 3], [e[0] - 7, e[1] - 3], [m[0] - 5, m[1] - 3])}" stroke="#454349" stroke-width="9"/><g transform="translate(${m}) rotate(${a})"><rect x="-22" y="-9" width="44" height="19" rx="6" fill="#48464b"/></g>`;
  };
  if (ghost) {
    const [hx, hy] = s.head;
    return `<g class="ghost"><path d="${L(s.hL, s.knL, s.ftL)}${L(s.hR, s.knR, s.ftR)}${L(s.shL, s.elL, s.haL)}${L(s.shR, s.elR, s.haR)}${L(s.shL, s.shR, s.hR, s.hL)}Z${L(s.neck, s.hip)}"/><ellipse cx="${hx}" cy="${hy}" rx="50" ry="56"/>${[s.elL, s.elR, s.knL, s.knR, s.haL, s.haR].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="6"/>`).join("")}</g>`;
  }
  const [lx, ly] = look;
  const eye = x => `<path d="M${x - 11} 3q11-13 22 0-3 12-11 12T${x - 11} 3z" fill="#fff"/><ellipse cx="${x + lx * 3}" cy="${5 + ly * 2}" rx="6.5" ry="8" fill="#4a2f22"/><circle cx="${x + lx * 3 - 2}" cy="${2 + ly * 2}" r="2.3" fill="#fff"/><path d="M${x - 13} 2q13-13 26 1" stroke="#1c1b1d" stroke-width="4.5"/><path d="M${x - 12} -12q11-7 23-1" stroke="#1c1b1d" stroke-width="4"/>`;
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
  ${leg(s.hL, s.knL, s.ftL, -1)}${leg(s.hR, s.knR, s.ftR, 1)}
  <g transform="translate(${s.hip}) rotate(${p.lean})"><path d="M-30-172H30L36-6Q0 6-36-6z" fill="#fbfaf6"/><path d="M8-160L36-60V-6Q24-1 12 0z" fill="#dedad0"/><path d="M-13-190h26v24q-13 13-26 0z" fill="#d89a6b"/>
  <path d="M-16-178L-50-164Q-58-90-54 12q20 9 38 6Q-14-90-16-178z" fill="${J}"/><path d="M16-178L50-164Q58-90 54 12q-20 9-38 6Q14-90 16-178z" fill="${D}"/><path d="M-46-150Q-52-80-49 8" stroke="#454349" stroke-width="7"/><path d="M24-122h24v26l-12 8-12-8z" fill="${T}"/>
  <path d="M-14-186l-20 14 14 22 12-20zM14-186l20 14-14 22-12-20z" fill="#48464b"/>${[-120, -84, -48, -12].map(y => `<circle cx="-22" cy="${y}" r="2.6" fill="#77747b"/>`).join("")}</g>
  ${arm(s.shL, s.elL, s.haL, -1)}${arm(s.shR, s.elR, s.haR, 1)}
  <g transform="translate(${s.head}) rotate(${p.lean + p.head})"><path d="M-54-30Q-60 30-48 40L48 40Q60 30 54-30z" fill="#1c1b1d"/><ellipse cx="-50" cy="8" rx="9" ry="13" fill="#d89a6b"/><ellipse cx="50" cy="8" rx="9" ry="13" fill="#d89a6b"/><path d="M-48-28C-51 18-38 38-14 53Q0 60 14 53C38 38 51 18 48-28z" fill="${K}"/><path d="M48-28C51 18 38 38 14 53Q6 57 0 57 32 34 33-28z" fill="#e2a679"/>${eye(-22)}${eye(22)}<path d="M-1 18l-3 8 5 1" stroke="#c07f52" stroke-width="2.5"/><path d="M-10 37q10 8 20-1" stroke="#7d3b2c" stroke-width="3.5"/><path d="${HAIR}" fill="#1c1b1d"/><path d="M-40-48Q-26-72 4-74M20-72Q38-64 44-42" stroke="#55525a" stroke-width="6"/></g></g>`;
}
/* The stage: paper, onion skins, character, drag handles, frame slider. */
function mountStage(root, { move = "Wave", tools = true, autoplay = true } = {}) {
  let keys = structuredClone(MOVES[move]), f = 0, playing = false, last = 0, look = [0, 0], raf;
  const start = 0;
  root.innerHTML = `<svg class="stage" viewBox="60 20 480 616" role="img" aria-label="Illustrated character on a sheet of animation paper">
    <g transform="rotate(-2.5 300 320)"><rect x="100" y="62" width="412" height="530" rx="3" fill="#0a3798" opacity=".7"/><rect x="90" y="50" width="412" height="530" rx="3" fill="#ffffff"/><circle cx="296" cy="70" r="7" fill="#1557e0"/><rect x="172" y="65" width="34" height="10" rx="5" fill="#1557e0"/><rect x="386" y="65" width="34" height="10" rx="5" fill="#1557e0"/></g>
    <g class="back"></g><ellipse class="shade" cy="604" rx="96" ry="12" fill="#1c1b1d" opacity=".28"/><g class="body"></g><g class="grips"></g></svg>
  ${tools ? `<div class="deck"><button class="play" type="button"></button><div class="strip"><div class="keys" aria-hidden="true"></div><input type="range" min="0" max="${FRAMES}" value="0" step="1" aria-label="Frame"></div><output></output>
    <label class="pick"><span>Move</span><select>${Object.keys(MOVES).map(m => `<option>${m}</option>`).join("")}</select></label><button class="reset" type="button">Reset</button></div>` : ""}`;
  const $ = q => root.querySelector(q), svg = $("svg"), G = { head: "head", lh: "left hand", rh: "right hand", lf: "left foot", rf: "right foot" };
  if (tools) $(".grips").innerHTML = Object.entries(G).map(([k, n]) => `<circle data-k="${k}" r="21" tabindex="0" role="button" aria-label="Move ${n}. Use the arrow keys."/>`).join("");
  const draw = () => {
    const p = poseAt(keys, f), s = solve(p), k = Object.keys(keys).map(Number).sort((a, b) => a - b);
    const prev = k.findLast(n => n < f), next = k.find(n => n > f);
    $(".body").innerHTML = figure(p, look);
    $(".back").innerHTML = [prev, next].map((n, i) => n === undefined ? "" : `<g class="${i ? "next" : "prev"}">${figure(keys[n], look, true)}</g>`).join("");
    $(".shade").setAttribute("cx", (s.ftL[0] + s.ftR[0]) / 2);
    if (!tools) return;
    const at = { head: s.head, lh: s.haL, rh: s.haR, lf: s.ftL, rf: s.ftR };
    for (const c of root.querySelectorAll("[data-k]")) { c.setAttribute("cx", at[c.dataset.k][0]); c.setAttribute("cy", at[c.dataset.k][1] + (c.dataset.k === "head" ? -62 : 10)); }
    $("input").value = Math.round(f); $("output").textContent = `Frame ${Math.round(f)}`;
    $(".keys").innerHTML = k.map(n => `<i style="left:${n / FRAMES * 100}%"></i>`).join("");
  };
  const label = () => { root.classList.toggle("moving", playing); if (tools) { $(".play").innerHTML = icon(playing ? "pause" : "play") + (playing ? "Pause" : "Play"); } };
  const tick = t => { if (!playing) return; if (!root.isConnected) return stop(); const old = Math.floor(f); f += Math.min(60, t - last) / 1000 * 15; last = t; if (f >= FRAMES) f = 0; if (Math.floor(f) !== old && keys[Math.floor(f)]) blip(520); draw(); raf = requestAnimationFrame(tick); };
  const play = () => { if (playing) return; playing = true; last = performance.now(); label(); raf = requestAnimationFrame(tick); };
  const stop = () => { playing = false; cancelAnimationFrame(raf); f = Math.round(f); if (root.isConnected) { label(); draw(); } };
  const set = (m, go = true) => { stop(); keys = structuredClone(MOVES[m]); move = m; f = start; if (tools) $("select").value = m; draw(); if (go && !calm.matches) play(); else { f = Number(Object.keys(keys)[2]); draw(); } };
  const nudge = (k, dx, dy) => {
    const p = poseAt(keys, f);
    if (k === "head") { p.head = Math.max(-28, Math.min(28, p.head + dx * .5)); p.y = Math.max(-110, Math.min(70, p.y + dy)); }
    else { p[k] = [Math.max(100, Math.min(500, p[k][0] + dx)), Math.max(70, Math.min(k[1] === "f" ? 572 : 560, p[k][1] + dy))]; }
    keys[Math.round(f)] = p; draw();
  };
  if (tools) {
    $(".play").onclick = () => playing ? stop() : play();
    $("input").oninput = e => { const n = +e.target.value; stop(); f = n; if (keys[f]) blip(520); draw(); };
    $("select").onchange = e => set(e.target.value);
    $(".reset").onclick = () => { set(move); say("Move reset"); };
    let drag;
    const pt = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    $(".grips").onpointerdown = e => { const k = e.target.dataset.k; if (!k) return; e.preventDefault(); stop(); e.target.setPointerCapture(e.pointerId); drag = { k, p: pt(e) }; };
    $(".grips").onpointermove = e => { if (!drag) return; const q = pt(e); nudge(drag.k, q.x - drag.p.x, q.y - drag.p.y); drag.p = q; };
    $(".grips").onpointerup = $(".grips").onpointercancel = () => { if (drag) { drag = null; blip(760); say(`Key set on frame ${Math.round(f)}. Press play to see it move.`); } };
    $(".grips").onkeydown = e => { const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]; if (d) { e.preventDefault(); stop(); nudge(e.target.dataset.k, ...d); } };
  }
  svg.addEventListener("pointermove", e => { const r = svg.getBoundingClientRect(); look = [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - .6]; if (!playing) draw(); });
  set(move, autoplay); label();
  return { set, stop, seek(n) { stop(); f = n; draw(); } };
}
