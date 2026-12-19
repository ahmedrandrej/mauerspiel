/* Mauerspiel – die fallende Mauer auf der Leinwand.
   Grundlage: die Foto-Mauer aus dem Artifact „Fallende Mauer“ (mauer/base.jpg, mauer/wall.jpg, mauer/stones.json).
   Das Foto hat mehr Steine als das Spiel. Deshalb gehören zu jedem Spiel-Stein 2 bis 3 Foto-Steine,
   die zusammen fallen. Die 4 Tore sind die 4 Abschnitte der Mauer von links nach rechts.
   Die Leinwand ruft nur auf:
     MAUER.mount(element, anzahl)  – einmal
     MAUER.set(steine)             – Array 1/0, ohne Animation
     MAUER.fall(i) / MAUER.rise(i) – einen Spiel-Stein fallen lassen / wieder aufbauen */
(function () {
const W = 1672, H = 1221, H0 = 941, FLOOR = 1204, MAX_PILE = 40;
let ready = false, queue = [], groups = [], photo = [], canvas, ctx, wl, wlc, engine, Mt, fallen = [], particles = [], n = 48, state = null;

function loadImg(src) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error(src)); im.src = src; }); }
function loadScript(src) { return new Promise((res, rej) => { if (window.Matter) return res(); const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
function hullOf(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  up.pop(); lo.pop(); return lo.concat(up);
}
function pathOf(pts) { const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]); p.closePath(); return p; }

/* Foto-Steine auf Spiel-Steine verteilen: 4 Abschnitte nach x, darin von oben nach unten in Gruppen */
function buildGroups() {
  if (n === photo.length) { groups = photo.map(p => [p]); return; }
  const per = Math.ceil(n / 4);
  const byX = photo.slice().sort((a, b) => a.cx - b.cx);
  groups = Array.from({ length: n }, () => []);
  for (let k = 0; k < 4; k++) {
    const part = byX.slice(Math.round(k * byX.length / 4), Math.round((k + 1) * byX.length / 4)).sort((a, b) => a.cy - b.cy || a.cx - b.cx);
    const cnt = Math.min(per, n - k * per);
    for (let j = 0; j < cnt; j++) part.slice(Math.round(j * part.length / cnt), Math.round((j + 1) * part.length / cnt)).forEach(s => groups[k * per + j].push(s));
  }
}
function paintWall() { wlc.globalCompositeOperation = "source-over"; wlc.clearRect(0, 0, W, H0); photo.forEach(s => { if (!s.gone) wlc.drawImage(s.sprite, s.bx, s.by); }); }
function erase(s) { wlc.globalCompositeOperation = "destination-out"; wlc.fillStyle = "#000"; wlc.strokeStyle = "#000"; wlc.lineWidth = 1.6; wlc.lineJoin = "round"; wlc.fill(s.path); wlc.stroke(s.path); }
function release(s, delay) {
  if (s.gone) return; s.gone = true;
  setTimeout(() => {
    erase(s);
    let hull = hullOf(s.pts).map(p => ({ x: p[0], y: p[1] }));
    const c = Mt.Vertices.centre(hull);
    hull = hull.map(p => ({ x: c.x + (p.x - c.x) * 0.985, y: c.y + (p.y - c.y) * 0.985 }));
    const body = Mt.Bodies.fromVertices(c.x, c.y, [hull], { friction: 0.7, frictionStatic: 0.9, restitution: 0.18, frictionAir: 0.002, density: 0.002 });
    s.body = body; s.ox = s.bx - body.position.x; s.oy = s.by - body.position.y; s.t0 = performance.now(); s.fade = 0;
    Mt.World.add(engine.world, body);
    const dir = Math.random() < 0.5 ? -1 : 1;
    Mt.Body.setVelocity(body, { x: dir * (1.2 + Math.random() * 3.4), y: -0.6 - Math.random() * 1.6 });
    Mt.Body.setAngularVelocity(body, dir * (0.015 + Math.random() * 0.045));
    fallen.push(s);
  }, delay || 0);
}
function drop(s) { const k = fallen.indexOf(s); if (k >= 0) fallen.splice(k, 1); if (s.body) Mt.World.remove(engine.world, s.body); s.body = null; }
function restore(s) { drop(s); s.gone = false; }

function frame(now) {
  const dt = Math.min(33, now - (frame.last || now)); frame.last = now;
  Mt.Engine.update(engine, dt / 2); Mt.Engine.update(engine, dt / 2);
  for (let d = fallen.length - 1; d >= 0; d--) { const b = fallen[d].body; if (b.position.x < -260 || b.position.x > W + 260 || b.position.y > H + 400) drop(fallen[d]); }
  const live = fallen.filter(s => !s.fade);
  let over = live.length - MAX_PILE;
  if (over > 0) { live.sort((a, b) => a.t0 - b.t0); for (const s of live) { if (over <= 0) break; if (now - s.t0 > 2600) { s.fade = now; over--; } } }
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(state.base, 0, 0, W, H);
  ctx.drawImage(wl, 0, 0);
  for (let i = 0; i < fallen.length; i++) {
    const s = fallen[i], b = s.body; let fa = 1;
    if (s.fade) { fa = 1 - (now - s.fade) / 900; if (fa <= 0) { drop(s); i--; continue; } }
    const age = Math.min(1, (now - s.t0) / 700), sc = 1 + 0.06 * Math.sin(Math.PI * age);
    ctx.save(); ctx.globalAlpha = fa; ctx.shadowColor = "rgba(30,20,10,0.38)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7;
    ctx.translate(b.position.x, b.position.y); ctx.rotate(b.angle); ctx.scale(sc, sc); ctx.drawImage(s.sprite, s.ox, s.oy); ctx.restore();
  }
  for (let j = particles.length - 1; j >= 0; j--) {
    const q = particles[j]; q.x += q.vx; q.y += q.vy; q.vy += 0.25; q.vx *= 0.97; q.life -= 0.025; q.r += 0.25;
    if (q.life <= 0) { particles.splice(j, 1); continue; }
    ctx.fillStyle = "rgba(206,184,148," + (q.life * 0.45).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.2832); ctx.fill();
  }
  requestAnimationFrame(frame);
}

async function init(el) {
  await loadScript("https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js");
  Mt = window.Matter;
  const [base, wall, data] = await Promise.all([loadImg("mauer/base.jpg"), loadImg("mauer/wall.jpg"), fetch("mauer/stones.json").then(r => r.json())]);
  state = { base };
  canvas = document.createElement("canvas"); canvas.width = W; canvas.height = H; canvas.className = "mw-canvas";
  el.appendChild(canvas); ctx = canvas.getContext("2d");
  wl = document.createElement("canvas"); wl.width = W; wl.height = H0; wlc = wl.getContext("2d");
  photo = data.map(d => {
    const xs = d.p.map(q => q[0]), ys = d.p.map(q => q[1]), pad = 3;
    const bx = Math.max(0, Math.min(...xs) - pad), by = Math.max(0, Math.min(...ys) - pad);
    const bw = Math.min(W, Math.max(...xs) + pad) - bx, bh = Math.min(H0, Math.max(...ys) + pad) - by;
    const path = pathOf(d.p), sprite = document.createElement("canvas"); sprite.width = bw; sprite.height = bh;
    const sc = sprite.getContext("2d"), mk = document.createElement("canvas"); mk.width = bw; mk.height = bh;
    const mc = mk.getContext("2d"); mc.setTransform(1, 0, 0, 1, -bx, -by); mc.fillStyle = "#000"; mc.strokeStyle = "#000"; mc.lineWidth = 1.6; mc.lineJoin = "round"; mc.fill(path); mc.stroke(path);
    sc.drawImage(wall, -bx, -by, W, H0); sc.globalCompositeOperation = "destination-in"; sc.drawImage(mk, 0, 0);
    return { pts: d.p, path, sprite, bx, by, cx: (Math.min(...xs) + Math.max(...xs)) / 2, cy: (Math.min(...ys) + Math.max(...ys)) / 2, gone: false, body: null };
  });
  buildGroups();
  engine = Mt.Engine.create({ enableSleeping: true }); engine.gravity.y = 1.5; engine.positionIterations = 8;
  Mt.World.add(engine.world, [Mt.Bodies.rectangle(W / 2, FLOOR + 60, W * 4, 120, { isStatic: true, friction: 0.8, restitution: 0.1 })]);
  Mt.Events.on(engine, "collisionStart", ev => ev.pairs.forEach(pr => {
    const sp = Math.max(Mt.Vector.magnitude(pr.bodyA.velocity), Mt.Vector.magnitude(pr.bodyB.velocity)); if (sp < 4) return;
    const sup = pr.collision.supports[0]; if (!sup) return;
    for (let i = 0; i < Math.min(9, Math.floor(sp * 0.9)); i++) particles.push({ x: sup.x, y: sup.y, vx: (Math.random() - 0.5) * sp * 0.9, vy: -Math.random() * sp * 0.5, r: 3 + Math.random() * 6, life: 1 });
  }));
  paintWall();
  ready = true; el.classList.add("mw-ok");
  requestAnimationFrame(frame);
  queue.forEach(f => f()); queue = [];
}
const whenReady = f => ready ? f() : queue.push(f);

window.MAUER = {
  mount(el, count) { n = count; init(el).catch(e => { console.warn("Mauer konnte nicht laden:", e); el.classList.add("mw-fehler"); }); },
  set(s) { whenReady(() => { fallen.slice().forEach(drop); groups.forEach((g, i) => g.forEach(p => { p.gone = !s[i]; })); paintWall(); }); },
  fall(i) { whenReady(() => (groups[i] || []).forEach((p, k) => release(p, k * 90))); },
  hit(cx, cy) { // Bildschirm-Punkt → Spiel-Stein (oder -1)
    if (!ready) return -1;
    const r = canvas.getBoundingClientRect(), sc = Math.max(r.width / W, r.height / H);
    const ox = (r.width - W * sc) * 0.5, oy = (r.height - H * sc) * 0.38;
    const x = (cx - r.left - ox) / sc, y = (cy - r.top - oy) / sc;
    for (let i = 0; i < groups.length; i++) for (const p of groups[i]) if (!p.gone && ctx.isPointInPath(p.path, x, y)) return i;
    ctx.lineWidth = 10;
    for (let i = 0; i < groups.length; i++) for (const p of groups[i]) if (!p.gone && ctx.isPointInStroke(p.path, x, y)) return i;
    return -1;
  },
  rise(i) { whenReady(() => { (groups[i] || []).forEach(restore); paintWall(); }); }
};
})();
