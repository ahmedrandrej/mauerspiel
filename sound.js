/* Mauerspiel – Klänge. Alles wird im Browser erzeugt. Liegt eine Musikdatei in musik/,
   wird sie stattdessen gespielt: musik/nacht.mp3, musik/markt.mp3 */
(function () {
let ac = null, noise = null, master = null, on = true;
const A = () => {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination);
      const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noise = b;
    }
    if (ac.state !== "running") ac.resume();
    return on ? ac : null;
  } catch (e) { return null; }
};
function env(g, t, at, peak, dur) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + at); g.gain.exponentialRampToValueAtTime(0.0005, t + dur); }
function tone(f, t, dur, type = "sine", peak = 0.2, dest) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; env(g, t, 0.01, peak, dur); o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + 0.05); return o; }
function nz(t, dur, ft, freq, peak, dest, q) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; f.type = ft; f.frequency.value = freq; if (q) f.Q.value = q; env(g, t, 0.005, peak, dur); s.connect(f); f.connect(g); g.connect(dest || master); s.start(t, Math.random()); s.stop(t + dur + 0.05); return g; }

const S = {
  thud() { if (!A()) return; const t = ac.currentTime; nz(t, 0.7, "lowpass", 450, 0.8); const o = tone(95, t, 0.6, "sine", 0.7); o.frequency.exponentialRampToValueAtTime(38, t + 0.5); nz(t + 0.12, 0.4, "bandpass", 1400, 0.18); for (let i = 0; i < 4; i++) nz(t + 0.25 + i * 0.07 + Math.random() * 0.05, 0.08, "bandpass", 2500 + Math.random() * 1500, 0.12); },
  clack() { if (!A()) return; const t = ac.currentTime; nz(t, 0.06, "bandpass", 2200, 0.5); nz(t + 0.08, 0.06, "bandpass", 1800, 0.4); },
  // Schofar: tiefer Ton, der nach oben bricht, rau und hornartig
  schofar(times = 1) {
    if (!A()) return;
    if (FILES.schofar) { const a = FILES.schofar; try { a.volume = Math.min(1, master.gain.value); a.currentTime = 0; a.play().catch(() => {}); } catch (e) {} return; } let t0 = ac.currentTime + 0.05;
    const blast = (s, d, f1, f2) => {
      const lp = ac.createBiquadFilter(), bp = ac.createBiquadFilter(), g = ac.createGain();
      lp.type = "lowpass"; lp.frequency.setValueAtTime(500, s); lp.frequency.linearRampToValueAtTime(2600, s + 0.15); lp.frequency.linearRampToValueAtTime(1800, s + d);
      bp.type = "peaking"; bp.frequency.value = 1200; bp.gain.value = 6;
      g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.32, s + 0.08); g.gain.setValueAtTime(0.32, s + d - 0.15); g.gain.linearRampToValueAtTime(0.0001, s + d);
      lp.connect(bp); bp.connect(g); g.connect(master);
      [1, 1.006, 0.497].forEach((m, j) => {
        const o = ac.createOscillator(); o.type = j === 2 ? "square" : "sawtooth";
        o.frequency.setValueAtTime(f1 * m, s); o.frequency.exponentialRampToValueAtTime(f1 * m * 1.02, s + 0.12);
        o.frequency.setValueAtTime(f1 * m * 1.02, s + d * 0.45); o.frequency.exponentialRampToValueAtTime(f2 * m, s + d * 0.55);
        const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5.5; vg.gain.value = f1 * 0.012; vib.connect(vg); vg.connect(o.frequency); vib.start(s); vib.stop(s + d + 0.1);
        o.connect(lp); o.start(s); o.stop(s + d + 0.1);
      });
      nz(s, 0.12, "bandpass", 900, 0.15);
    };
    for (let k = 0; k < times; k++) { blast(t0, 0.7, 233, 349); blast(t0 + 0.85, 1.9, 233, 349); t0 += 3.2; }
  },
  chime() { if (!A()) return; const t = ac.currentTime; [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.16, 1.4, "sine", 0.16)); S.birds(); },
  birds() { if (!A()) return; const t = ac.currentTime + 0.6; for (let i = 0; i < 9; i++) { const s = t + i * 0.2 + (i % 3) * 0.05, o = tone(2600, s, 0.12, "sine", 0.06); o.frequency.exponentialRampToValueAtTime(4200, s + 0.1); } },
  gong() { if (!A()) return; const t = ac.currentTime; [110, 220, 331, 442].forEach((f, i) => tone(f, t, 3.5 - i * 0.6, "sine", 0.22 / (i + 1))); },
  tick() { if (!A()) return; tone(1100, ac.currentTime, 0.06, "square", 0.05); },
  drum(d = 3) { if (!A()) return; const t = ac.currentTime; for (let q = 0; q < d; q += 0.05) nz(t + q, 0.05, "lowpass", 900, 0.08 + 0.25 * q / d); nz(t + d, 0.5, "lowpass", 300, 0.8); tone(70, t + d, 0.6, "sine", 0.5); nz(t + d, 1.6, "highpass", 5000, 0.2); },
  fanfare() { if (!A()) return; const t = ac.currentTime; [[0, 392], [0.18, 523], [0.36, 659], [0.54, 784], [0.9, 1047]].forEach(([s, f], i) => { tone(f, t + s, i == 4 ? 1.4 : 0.3, "sawtooth", 0.09); tone(f / 2, t + s, i == 4 ? 1.4 : 0.3, "triangle", 0.12); }); },
  lose() { if (!A()) return; const t = ac.currentTime; [[0, 220], [0.5, 196], [1, 147]].forEach(([s, f]) => tone(f, t + s, 0.9, "sawtooth", 0.11)); setTimeout(() => S.thud(), 1300); },
  // Wecker für die Wächter: sanftes Glöckchen, dreimal
  wecker() { if (!A()) return; const t = ac.currentTime; for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const s = t + r * 1.1 + i * 0.07; tone(i % 2 ? 1568 : 1318, s, 0.25, "triangle", 0.12); tone(i % 2 ? 3136 : 2636, s, 0.15, "sine", 0.03); } }
};

/* ---------- Hintergrund: Nacht und Markt ---------- */
let bg = null; // {kind, stop()}
/* Aufnahmen statt erzeugter Klänge: klang/schofar.mp3 */
const FILES = {};
["schofar"].forEach(k => { const a = new Audio(); a.preload = "auto"; a.oncanplaythrough = () => { FILES[k] = a; }; a.src = "klang/" + k + ".mp3"; });
function fileLoop(url, vol) {
  return new Promise(res => {
    const a = new Audio(); a.src = url; a.loop = true; a.volume = vol;
    let done = false;
    a.oncanplay = () => { if (done) return; done = true; a.play().then(() => res(a)).catch(() => res(null)); };
    a.onerror = () => { if (!done) { done = true; res(null); } };
    setTimeout(() => { if (!done) { done = true; res(null); } }, 2500);
  });
}
function nightSynth() {
  const out = ac.createGain(); out.gain.value = 0; out.connect(master); out.gain.linearRampToValueAtTime(0.5, ac.currentTime + 3);
  const chords = [[146.8, 174.6, 220], [116.5, 146.8, 174.6], [130.8, 164.8, 196], [110, 138.6, 164.8]];
  let k = 0, timers = [];
  const pad = () => {
    const t = ac.currentTime;
    chords[k++ % 4].forEach(f => [1, 2].forEach(m => {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = m === 1 ? "sine" : "triangle"; o.frequency.value = f * m; o.detune.value = Math.random() * 8 - 4;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(m === 1 ? 0.05 : 0.012, t + 2.5); g.gain.linearRampToValueAtTime(0.0001, t + 8.2);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 8.4);
    }));
    if (Math.random() < 0.7) { const f = [587, 698, 880, 784][Math.floor(Math.random() * 4)]; tone(f, t + 2 + Math.random() * 3, 2.5, "sine", 0.025, out); }
  };
  const crick = () => { const t = ac.currentTime; for (let i = 0; i < 3; i++) tone(4400 + Math.random() * 200, t + i * 0.06, 0.035, "sine", 0.03, out); };
  pad(); timers.push(setInterval(pad, 7000)); crick(); timers.push(setInterval(crick, 1300));
  timers.push(setInterval(() => { if (Math.random() < 0.25) { const t = ac.currentTime; const o = tone(420, t, 0.5, "sine", 0.03, out); o.frequency.linearRampToValueAtTime(380, t + 0.4); } }, 4000)); // Eule
  return () => { timers.forEach(clearInterval); out.gain.linearRampToValueAtTime(0.0001, ac.currentTime + 1.5); setTimeout(() => out.disconnect(), 1700); };
}
function marketSynth() {
  const out = ac.createGain(); out.gain.value = 0; out.connect(master); out.gain.linearRampToValueAtTime(0.7, ac.currentTime + 2);
  const timers = [];
  // Stimmengewirr
  const crowd = [];
  for (let i = 0; i < 5; i++) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; s.loop = true; f.type = "bandpass"; f.frequency.value = 350 + i * 180; f.Q.value = 2.5; g.gain.value = 0.05;
    s.connect(f); f.connect(g); g.connect(out); s.start(0, Math.random()); crowd.push({ s, f, g });
  }
  timers.push(setInterval(() => { const t = ac.currentTime; crowd.forEach(c => { c.g.gain.linearRampToValueAtTime(0.02 + Math.random() * 0.07, t + 0.3); c.f.frequency.linearRampToValueAtTime(300 + Math.random() * 1000, t + 0.3); }); }, 320));
  // Rufe und Lachen, ganz leise
  timers.push(setInterval(() => { if (Math.random() < 0.5) { const t = ac.currentTime, f0 = 180 + Math.random() * 220, o = tone(f0, t, 0.35, "sawtooth", 0.012, out); o.frequency.linearRampToValueAtTime(f0 * (0.8 + Math.random() * 0.5), t + 0.3); } }, 700));
  // Lebendige Musik: Rahmentrommel und Laute in einer orientalischen Tonleiter
  const sc = [293.7, 311.1, 370, 392, 440, 466.2, 523.3, 587.3];
  const mel = [0, 2, 3, 4, 3, 2, 1, 0, 4, 5, 4, 3, 2, 3, 1, 0, 4, 4, 5, 7, 5, 4, 3, 2, 3, 4, 3, 2, 1, 2, 0, 0];
  let step = 0; const bpm = 132, dt = 60 / bpm / 2;
  let nt = ac.currentTime + 0.1;
  const sched = () => {
    while (nt < ac.currentTime + 0.3) {
      const b = step % 8;
      if (b === 0 || b === 5) { const o = tone(90, nt, 0.25, "sine", 0.22, out); o.frequency.exponentialRampToValueAtTime(55, nt + 0.2); }
      if (b === 3 || b === 7 || b === 2) nz(nt, 0.05, "bandpass", 3200, b === 3 ? 0.08 : 0.04, out, 1.5);
      if (step % 2 === 0 || Math.random() < 0.35) { const f = sc[mel[(step >> 0) % mel.length]]; tone(f, nt, 0.28, "triangle", 0.07, out); tone(f * 2, nt, 0.12, "sine", 0.02, out); }
      if (step % 16 === 0) tone(sc[0] / 2, nt, 1.6, "sine", 0.06, out);
      step++; nt += dt;
    }
  };
  timers.push(setInterval(sched, 60));
  return () => { timers.forEach(clearInterval); out.gain.linearRampToValueAtTime(0.0001, ac.currentTime + 1.5); setTimeout(() => { crowd.forEach(c => c.s.stop()); out.disconnect(); }, 1700); };
}
async function ambience(kind) {
  if (bg && bg.kind === kind) return;
  if (bg) { bg.stop(); bg = null; }
  if (!kind || !A()) return;
  const me = { kind, stop() { this.dead = true; this.s && this.s(); } };
  bg = me;
  const a = await fileLoop("musik/" + kind + ".mp3", kind === "markt" ? 0.7 : 0.5);
  if (me.dead) { a && a.pause(); return; }
  if (a) me.s = () => { let v = a.volume; const iv = setInterval(() => { v -= 0.05; if (v <= 0) { clearInterval(iv); a.pause(); } else a.volume = v; }, 80); };
  else me.s = kind === "nacht" ? nightSynth() : marketSynth();
}

window.KLANG = Object.assign(S, {
  unlock: () => !!A(),
  ambience,
  set on(v) { on = v; if (!v) ambience(null); },
  get on() { return on; },
  volume(v) { A(); if (master) master.gain.value = v; }
});
})();
