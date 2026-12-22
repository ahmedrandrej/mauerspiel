/* Mauerspiel – gemeinsamer Kern: Datenbank (Firebase oder Testmodus), Spielregeln, Hilfen. */
(function () {
const C = window.MAUER_CONFIG;
const GAME = C.spiel;
const P = s => "g/" + GAME + (s ? "/" + s : "");

/* ================= Datenbank ================= */
function split(p) { return p.split("/").filter(Boolean); }
function getIn(o, p) { for (const k of split(p)) { if (o == null || typeof o !== "object") return null; o = o[k]; } return o === undefined ? null : o; }
function setIn(o, p, v) {
  const ks = split(p); let x = o;
  for (let i = 0; i < ks.length - 1; i++) { if (x[ks[i]] == null || typeof x[ks[i]] !== "object") x[ks[i]] = {}; x = x[ks[i]]; }
  const last = ks[ks.length - 1];
  if (v === null || v === undefined) delete x[last]; else x[last] = JSON.parse(JSON.stringify(v));
}
const clone = v => v == null ? null : JSON.parse(JSON.stringify(v));

/* Testmodus: alles in localStorage, Tabs reden über BroadcastChannel. */
function DemoDB() {
  const KEY = "mauer-demo-db";
  let tree = {};
  try { tree = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  let bc = null; try { bc = new BroadcastChannel("mauer-demo"); } catch (e) {}
  const subs = new Set();
  let uid = new URLSearchParams(location.search).get("uid");
  if (!uid) { try { uid = sessionStorage.getItem("mauer-uid"); } catch (e) {} }
  if (!uid) { uid = "u" + Math.random().toString(36).slice(2, 10); try { sessionStorage.setItem("mauer-uid", uid); } catch (e) {} }
  const fire = () => subs.forEach(s => { const v = getIn(tree, s.p), j = JSON.stringify(v); if (j !== s.last) { s.last = j; s.cb(clone(v)); } });
  const commit = () => { try { localStorage.setItem(KEY, JSON.stringify(tree)); } catch (e) {} bc && bc.postMessage(1); fire(); };
  const reload = () => { try { tree = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {} fire(); };
  if (bc) bc.onmessage = reload;
  addEventListener("storage", e => { if (e.key === KEY) reload(); });
  // kleine Nachbildung der wichtigsten Firebase-Regeln
  function check(p, v) {
    let m = p.match(/^g\/[^/]+\/owners\/([^/]+)$/);
    if (m && (m[1] !== uid || v !== getIn(tree, "secret/" + GAME))) throw new Error("PERMISSION_DENIED");
    m = p.match(/^secret\//); if (m && getIn(tree, p) != null) throw new Error("PERMISSION_DENIED");
    m = p.match(/^g\/[^/]+\/famdev\/([^/]+)\/([^/]+)$/);
    if (m && !getIn(tree, P("owners/" + uid)) && v !== getIn(tree, P("famcode/" + m[1]))) throw new Error("PERMISSION_DENIED");
  }
  return {
    demo: true, uid: () => uid,
    async init() { return uid; },
    now: () => Date.now(),
    on(p, cb) { const s = { p, cb, last: undefined }; subs.add(s); setTimeout(() => { if (subs.has(s)) { s.last = JSON.stringify(getIn(tree, p)); cb(clone(getIn(tree, p))); } }, 0); return () => subs.delete(s); },
    async get(p) { return clone(getIn(tree, p)); },
    async set(p, v) { check(p, v); setIn(tree, p, v); commit(); },
    async update(p, obj) { for (const k in obj) check(p + "/" + k, obj[k]); for (const k in obj) setIn(tree, p + "/" + k, obj[k]); commit(); },
    async remove(p) { setIn(tree, p, null); commit(); },
    async tx(p, fn) { const cur = clone(getIn(tree, p)); const nv = fn(cur); if (nv === undefined) return { committed: false, value: cur }; setIn(tree, p, nv); commit(); return { committed: true, value: clone(nv) }; },
    wipe() { tree = {}; commit(); }
  };
}

/* Echtbetrieb: Firebase Realtime Database mit anonymer Anmeldung. */
function FireDB(cfg) {
  let db, auth, offset = 0, uid = null;
  return {
    demo: false, uid: () => uid,
    init() { return this._p || (this._p = this._init()); },
    async _init() {
      firebase.initializeApp(cfg);
      auth = firebase.auth(); db = firebase.database();
      db.ref(".info/serverTimeOffset").on("value", s => { offset = s.val() || 0; });
      const u = auth.currentUser || await new Promise(res => { const off = auth.onAuthStateChanged(x => { off(); res(x); }); });
      uid = (u || (await auth.signInAnonymously()).user).uid;
      return uid;
    },
    now: () => Date.now() + offset,
    on(p, cb) { const r = db.ref(p); const h = r.on("value", s => cb(s.val()), e => { console.warn("Lesen verboten:", p, e && e.message); cb(null); }); return () => r.off("value", h); },
    async get(p) { return (await db.ref(p).get()).val(); },
    set: (p, v) => db.ref(p).set(v),
    update: (p, obj) => db.ref(p).update(obj),
    remove: p => db.ref(p).remove(),
    async tx(p, fn) { const r = await db.ref(p).transaction(cur => { const v = fn(clone(cur)); return v === undefined ? undefined : v; }); return { committed: r.committed, value: r.snapshot.val() }; }
  };
}

const DB = C.firebase ? FireDB(C.firebase) : DemoDB();

/* ================= Spielinhalte ================= */
const BERUFE = [
  ["Priester", "Die Priester bauten das Schaftor. (Neh 3,1)"],
  ["Levit", "Leviten bauten mit an der Mauer. (Neh 3,17)"],
  ["Goldschmied", "Goldschmiede bauten mit an der Mauer. (Neh 3,8)"],
  ["Salbenmischer", "Salbenmischer bauten mit an der Mauer. (Neh 3,8)"],
  ["Tempeldiener", "Tempeldiener bauten am Ofel mit. (Neh 3,26)"],
  ["Torhüter", "Torhüter wurden eingesetzt, als die Mauer stand. (Neh 7,1)"],
  ["Kaufmann", "Händler bauten am Schaftor. (Neh 3,32)"],
  ["Sänger", "Die Sänger lobten Gott bei der Einweihung der Mauer. (Neh 12,27)"],
  ["Steinhauer", "Ihr schlagt die großen Steine zurecht."],
  ["Steinträger", "Ihr tragt die schweren Steine auf die Mauer. (Neh 4,11)"],
  ["Maurer", "Ihr setzt Stein auf Stein."],
  ["Zimmermann", "Ihr baut die Balken und Torflügel. (Neh 3,3)"],
  ["Silberschmied", "Ihr macht die Beschläge aus Silber."],
  ["Kalkbrenner", "Ihr brennt den Kalk für den Putz."],
  ["Ziegelmacher", "Ihr formt und brennt die Ziegel."],
  ["Holzfäller", "Ihr holt das Holz aus dem Wald des Königs. (Neh 2,8)"],
  ["Schmied", "Ihr macht Riegel und Schlösser für die Tore. (Neh 3,3)"],
  ["Koch", "Ihr kocht für die Bauleute an Nehemias Tisch. (Neh 5,17)"],
  ["Bäcker", "Ihr backt das Brot für die Arbeiter."],
  ["Wasserträger", "Ihr bringt Wasser vom Quelltor. (Neh 3,15)"],
  ["Schreiber", "Ihr schreibt alles auf, wie Esra der Schreiber. (Neh 8,1)"],
  ["Seiler", "Ihr dreht die Seile zum Heben der Steine."],
  ["Hirte", "Ihr bringt die Schafe zum Schaftor. (Neh 3,1)"],
  ["Fischer", "Ihr verkauft Fische am Fischtor. (Neh 3,3)"]
];
// Rätsel-Spuren der Spione für die Hinweise des Tages: nennen den Beruf nie.
// Je Beruf zwei Rätsel: [schwerer mit Bibelbezug, etwas leichter]. Tag 1 und 2 schwer, ab Tag 3 leichter.
const SPUR = {
  Priester: ["Am Tor lag ein Faden von einem Gewand, das nur einer tragen durfte, der ins Heiligtum ging.", "Jemand hatte Blut an den Fingern, aber niemand war verletzt. Es war das Blut eines Opfers."],
  Levit: ["Jemand stammt vom dritten Sohn Jakobs ab. Seine Vorfahren trugen einst die Bundeslade.", "Jemand sagte leise: „Ich habe kein eigenes Land. Der HERR ist mein Erbteil.“"],
  Goldschmied: ["Aus diesem Stoff machte Aaron einst ein Kalb. Ein paar Krümel davon lagen am Tor.", "Es wird im Feuer geläutert und glänzt danach. Davon lag feiner Staub am Boden."],
  Salbenmischer: ["Es duftete wie im Hohenlied: Myrrhe, Aloe und alle feinen Gewürze.", "Damit wurden Könige gesalbt. Ein paar Tropfen davon klebten an der Mauer."],
  Tempeldiener: ["Jemand hat Holz gehackt und Wasser geschöpft für das Haus Gottes, so wie einst die Männer aus Gibeon.", "Jemand wohnt am Ofel, ganz nah am Haus Gottes."],
  Torhüter: ["Jemand murmelte: „Ich will lieber an der Schwelle stehen im Haus meines Gottes.“", "Ein Schlüsselbund klirrte. Wer ihn trägt, entscheidet, wer hinein darf."],
  Kaufmann: ["Jemand wollte am Sabbat vor dem Tor verkaufen, doch Nehemia ließ die Tore schließen.", "Jemand trug eine Waage bei sich. Falsche Gewichte sind Gott ein Gräuel."],
  Sänger: ["Jemand hat seine Harfe nicht an die Weiden gehängt, sondern weitergespielt.", "Man hörte leise: „Danket dem HERRN, denn er ist freundlich.“ Es klang sehr schön."],
  Steinhauer: ["Beim Tempel Salomos tat man diese Arbeit schon im Steinbruch, damit man keinen Hammer hörte. Splitter davon lagen am Tor.", "Jemand macht aus einem rohen Felsen einen glatten Block. Ein Meißel fehlte."],
  Steinträger: ["Jemand stöhnte wie in Nehemia 4: „Die Kraft reicht nicht mehr, und der Schutt ist zu viel.“", "Jemand hatte Druckstellen auf den Schultern, wie von schwerer Last."],
  Maurer: ["Jemand baut nicht auf Sand, sondern auf Fels, und legt Stein auf Stein.", "Frischer, feuchter Mörtel klebte an einer Stelle, wo niemand bauen sollte."],
  Zimmermann: ["Es roch nach Zedern vom Libanon, wie beim Tempelbau.", "Jemand hat Balken eingesetzt und Torflügel angebracht. Späne lagen auf dem Boden."],
  Silberschmied: ["In Ephesus machte einer kleine Tempel aus diesem Metall und rief die Stadt zum Aufruhr.", "Gott prüft die Herzen wie ein Tiegel dieses Metall. Es glänzt wie der Mond."],
  Kalkbrenner: ["Mit diesem Stoff wurden einst große Steine bestrichen, damit man das Gesetz darauf schreiben konnte.", "Weißer Staub lag am Tor, der in den Augen brennt."],
  Ziegelmacher: ["Beim Turm in Babel nahm man diesen statt Stein. Etwas davon lag am Tor.", "Fußspuren aus Lehm und Stroh, so wie einst in Ägypten unter dem Pharao."],
  Holzfäller: ["Jemandem fiel einst die Axt ins Wasser, und Elisa ließ das Eisen schwimmen.", "Klebriges Harz an den Händen, wie aus dem Wald des Königs."],
  Schmied: ["Jemand will einmal Schwerter zu Pflugscharen machen.", "Jemand roch nach Feuer und Eisen, und die Hände waren schwarz vom Ruß."],
  Koch: ["Jemand rief: „Der Tod ist im Topf!“, und Elisa warf Mehl hinein.", "Ein Rest rote Linsensuppe stand am Tor. Für so etwas hat einmal jemand sein Erstgeburtsrecht verkauft."],
  Bäcker: ["Im Gefängnis in Ägypten träumte einer von drei Körben auf dem Kopf.", "Weißer Staub, aber nicht vom Kalk. Diesen Staub kann man sogar essen."],
  Wasserträger: ["Ein Krug stand am Tor, wie der von Rebekka, als sie sogar die Kamele tränkte.", "Nasse Fußspuren führten vom Quelltor her."],
  Schreiber: ["Jemand las das Gesetz vor dem Wassertor vor, vom Morgen bis zum Mittag.", "Schwarze Flecken an den Fingern und eine angefangene Liste mit Namen."],
  Seiler: ["Damit ließ man Jeremia in die Zisterne hinab. Ein Stück davon lag am Tor.", "Eine dreifache Schnur reißt nicht leicht. Ein Stück davon lag am Tor."],
  Hirte: ["Auch David tat diese Arbeit, bevor er König wurde.", "Ein Stab mit krummem Ende lehnte an der Mauer, und irgendwo blökte es leise."],
  Fischer: ["Etwas wurde an dem Tor gefunden, das nach dieser Ware benannt ist.", "Es roch nach Salz und Netzen, und kleine Schuppen glitzerten im Sand."]
};
const spur = (b, leicht) => (SPUR[b] && SPUR[b][leicht ? 1 : 0]) || ("Spuren von einem " + b + ".");
// Gruppen-Spuren: passen auf mehrere Berufe
const GRUPPE = {
  feuer: { b: ["Goldschmied", "Silberschmied", "Schmied", "Kalkbrenner", "Ziegelmacher", "Bäcker", "Koch"], t: "Am Tor war der Boden noch warm, und es roch nach Rauch. Wer hatte in der Nacht etwas mit Feuer zu tun?" },
  tempel: { b: ["Priester", "Levit", "Tempeldiener", "Sänger", "Torhüter", "Salbenmischer"], t: "Leise Schritte kamen in der Nacht vom Haus Gottes her. Wer ist dort oft unterwegs?" },
  bau: { b: ["Steinhauer", "Steinträger", "Maurer", "Zimmermann", "Holzfäller", "Seiler"], t: "Feiner Staub und kleine Splitter lagen am Tor, wie von der Baustelle. Wer arbeitet jeden Tag mit den Händen an der Mauer?" },
  draussen: { b: ["Kaufmann", "Hirte", "Fischer", "Wasserträger", "Schreiber"], t: "Fußspuren kamen von draußen, von den Feldern, Brunnen und Märkten vor der Stadt. Wer ist viel unterwegs?" }
};
const gruppeVon = b => Object.values(GRUPPE).find(g => g.b.includes(b));
// Hinweis des Tages: jeden Tag eine Spur eines anderen freien Spions.
// Tag 1 und 2: nur eine Gruppen-Spur (passt auf viele Berufe), ab Tag 3: ein schweres Bibel-Rätsel.
async function hinweisFor(round) {
  const [roles, fam] = await Promise.all([DB.get(P("roles")), DB.get(P("fam"))]);
  const frei = freieSpione(roles, fam).sort((a, b) => ((fam[a] && fam[a].n) || 99) - ((fam[b] && fam[b].n) || 99));
  const R = window.LWRU || { gruppe: {}, spur: {}, hint: {} }, H = R.hint || {};
  if (!frei.length) return { de: "Heute gibt es keinen Hinweis.", ru: "Сегодня подсказки нет." };
  const id = frei[(round - 1) % frei.length], b = roles[id].beruf, g = gruppeVon(b);
  if (round <= 2 && g) { const k = Object.keys(GRUPPE).find(x => GRUPPE[x] === g); return { de: `Spur der Spione: ${g.t}`, ru: R.gruppe[k] ? `${H.spur} ${R.gruppe[k]}` : "" }; }
  return { de: `Rätsel des Tages: Am Tor fand man eine Spur der Spione. ${spur(b, false)} Welcher Beruf passt dazu?`, ru: R.spur[b] ? `${H.raetsel} ${R.spur[b]} ${H.frage}` : "" };
}
const ROLLEN = {
  spion: { name: "Spione", farbe: "#d8342c", text: "Ihr seid Spione von Sanballat. Niemand darf es wissen. In jeder Nacht wählt ihr: entweder Steine der Mauer zerstören oder eine Familie sabotieren (pro Nacht nur eine Sabotage für alle Spione zusammen, ihr dürft auch euch selbst sabotieren, um unverdächtig zu wirken). Am Tag tut ihr so, als wärt ihr Bauleute. Euer Ausweis ist echt, ihr dürft ihn zeigen. Ihr gewinnt, wenn die Mauer fällt." },
  prophet: { name: "Prophet", farbe: "#8a6ad8", text: "Gott zeigt euch die Wahrheit. In jeder Nacht wählt ihr eine Familie auf dem Handy. Ihr seht sofort: ehrlich oder Spion. Am Tag dürft ihr das erzählen. Aber Vorsicht: Werdet ihr in der Nacht sabotiert und kein Wächter schützt euch, seht ihr in dieser Nacht nichts." },
  waechter: { name: "Wächter", farbe: "#3a8ad8", text: "Ihr stellt Wachen auf, wie in Nehemia 4. In jeder Nacht wacht ihr nach den Spionen auf und wählt eine Familie. Wollten die Spione genau diese Familie sabotieren, habt ihr sie geheilt. Werdet ihr selbst sabotiert, könnt ihr in dieser Nacht nicht wachen. Ihr dürft nicht zwei Nächte hintereinander dieselbe Familie wählen." },
  bau: { name: "Bauleute", farbe: "#c9952f", text: "Ihr seid treue Bauleute von Jerusalem. Nachts schlaft ihr (Augen zu). Am Tag redet ihr mit anderen, zeigt euren Ausweis, sucht die Spione und helft bei der Challenge. Ihr gewinnt, wenn die Mauer steht." }
};
const SABO_TEXT = "Ihr wurdet in der Nacht sabotiert. Heute arbeitet ihr nicht: Ihr dürft heute nicht abstimmen.";

/* Phasen. auto = geht nach Ablauf der Zeit von selbst weiter. */
const PH = {
  lobby:        { t: "Anmeldung",                next: "rollen" },
  rollen:       { t: "Rollen ansehen",           next: "schlaf" },
  schlaf:       { t: "Die Nacht beginnt",        next: "spione",       night: 1, dur: "schlaf", auto: 1 },
  spione:       { t: "Nacht: Spione",            next: "waechter",     night: 1, dur: "spione", auto: 1 },
  waechter:     { t: "Nacht: Wächter",           next: "prophet",      night: 1, dur: "waechter", auto: 1 },
  prophet:      { t: "Nacht: Prophet",           next: "morgen",       night: 1, dur: "prophet", auto: 1 },
  morgen:       { t: "Morgen",                   next: "hinweis" },
  hinweis:      { t: "Hinweis des Tages",        next: "markt" },
  markt:        { t: "Marktplatz",               next: "anklage",      dur: "markt" },
  anklage:      { t: "Verdacht: Anklagebank",    next: "verteidigung", dur: "anklage" },
  verteidigung: { t: "Gericht",                  next: "abstimmung" },
  abstimmung:   { t: "Abstimmung",               next: "ergebnis",     dur: "abstimmung" },
  ergebnis:     { t: "Urteil",                   next: "schlaf" },
  ende:         { t: "Spielende",                next: null }
};

/* ================= Hilfen ================= */
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rid = () => Math.random().toString(36).slice(2, 8);
const up = st => (st || []).reduce((a, b) => a + (b ? 1 : 0), 0);
const faellt = pub => (pub && pub.faellt) || C.faellt;
const fname = f => f ? (f.n ? f.n + " · " : "") + f.name : "?";
const fresh = () => ({ phase: "lobby", seq: 1, round: 1, startAt: 0, dur: 0, stones: Array(C.steine).fill(1), variant: "handy", vote: "raum", text: "", sabmode: "handy", modus: "paar", av: { voice: true, sound: true, vol: 0.9 } });
function left(pub) { if (!pub || !pub.dur) return 0; return Math.max(0, Math.ceil((pub.startAt + pub.dur * 1000 - DB.now()) / 1000)); }
const mmss = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

/* ================= Admin-Anmeldung ================= */
async function ownerLogin(pw) {
  pw = String(pw || "").trim(); if (pw.length < 4) throw new Error("Das Passwort braucht mindestens 4 Zeichen.");
  await DB.init();
  try { await DB.set(P("owners/" + DB.uid()), pw); return "ok"; } catch (e) {}
  try { await DB.set("secret/" + GAME, pw); } catch (e) { throw new Error("Falsches Passwort."); }
  await DB.set(P("owners/" + DB.uid()), pw);
  const pub = await DB.get(P("pub")); if (!pub) await DB.set(P("pub"), fresh());
  return "neu";
}

/* ================= Rollen verteilen ================= */
// Vorschlag: wie viele Sonderrollen bei N Teilnehmern (Paare oder Einzelne)
function autoRollen(N) {
  return {
    spion: N <= 6 ? 1 : N <= 11 ? 2 : N <= 17 ? 3 : N <= 26 ? 4 : N <= 36 ? 5 : N <= 48 ? 6 : 7,
    prophet: N <= 40 ? 1 : 2,
    waechter: N <= 25 ? 1 : 2
  };
}
// Admin kann die Anzahl vor dem Start ändern (pub.rz), sonst automatisch
function rollenFor(pub, N) { const a = autoRollen(N), o = (pub && pub.rz) || {}; for (const k in o) if (o[k] != null) a[k] = Math.max(k === "spion" ? 1 : 0, Math.min(N, o[k])); return a; }
// Mauer fällt bei 60 zerstörten Steinen. Pro Nacht dürfen alle Spione zusammen 15 Steine zerstören (also etwa 4 Nächte).
// Werden Spione gefasst, bekommen die übrigen mehr Steine. Der letzte Spion darf Steine zerstören UND sabotieren.
const ZERST = 60, PRO_NACHT = 15;
const zerstoerbar = () => Math.min(C.steine - 10, ZERST);
const steinePro = frei => Math.max(1, Math.min(15, Math.ceil(PRO_NACHT / Math.max(1, frei))));
const freieSpione = (roles, fam) => Object.keys(roles || {}).filter(id => roles[id].role === "spion" && fam && fam[id] && fam[id].st !== "haft");
// aus pub (für Handy und Leinwand): pub.spy = { frei, pro }
const spyInfo = pub => (pub && pub.spy) || { frei: C.spione, pro: steinePro(C.spione) };
function finalize(roles, fam) {
  // Mit-Spione, Augenzeugen-Hinweise und Hinweise des Tages aus den Rollen berechnen
  const ids = Object.keys(roles);
  const spies = ids.filter(i => roles[i].role === "spion");
  const honest = ids.filter(i => roles[i].role !== "spion");
  ids.forEach(i => { delete roles[i].mates; delete roles[i].zeuge; });
  spies.forEach(i => { roles[i].mates = spies.filter(j => j !== i).map(j => fname(fam[j])); });
  const spyB = [...new Set(spies.map(i => roles[i].beruf))];
  const used = [...new Set(ids.map(i => roles[i].beruf))];
  const free = shuffle(used.filter(b => !spyB.includes(b)));
  const hints = [];
  hints[1] = free.length >= 2 ? `Ein Bote war in der Nacht nah an den Feinden. Er sagt: Diese beiden Spuren stammen von EHRLICHEN Bauleuten. 1. ${spur(free[0])} 2. ${spur(free[1])} Welche Berufe sind das?` : "Die Spione sind unter euch. Hört gut zu!";
  hints[2] = spyB[0] ? `Rätsel des Tages: Am Tor fand man eine Spur der Spione. ${spur(spyB[0])} Welcher Beruf passt dazu?` : "Heute gibt es keinen Hinweis.";
  hints[3] = free.length >= 3 ? `Die Wächter sagen: Diese Spur stammt von ehrlichen Bauleuten. ${spur(free[2])}` : "Heute gibt es keinen Hinweis.";
  hints[4] = spyB[1] ? `Wieder eine Spur der Spione: ${spur(spyB[1])} Wer könnte das sein?` : (spyB[0] ? `Noch eine Spur der Spione: ${spur(spyB[0])}` : "Heute gibt es keinen Hinweis.");
  return { roles, hints };
}
async function deal() {
  const fam = (await DB.get(P("fam"))) || {};
  const ids = Object.keys(fam).sort((a, b) => (fam[a].t || 0) - (fam[b].t || 0));
  if (ids.length < 5) throw new Error("Es braucht mindestens 5 Familien.");
  const pub = (await DB.get(P("pub"))) || {};
  const RZ = rollenFor(pub, ids.length);
  const ns = RZ.spion, np = RZ.prophet, nw = RZ.waechter;
  if (ns + np + nw >= ids.length) throw new Error("Zu wenige Teilnehmer für so viele Sonderrollen.");
  const real = shuffle(ids.filter(i => !fam[i].bot)), bots = shuffle(ids.filter(i => fam[i].bot));
  const order = bots.length ? real.concat(bots) : shuffle(ids);
  const roles = {};
  const nb = Math.max(5, Math.min(BERUFE.length, Math.round(ids.length / 3.5)));
  const pool = BERUFE.slice(0, 7).concat(shuffle(BERUFE.slice(7))).slice(0, nb).map(b => b[0]);
  const berufe = shuffle(ids.map((_, k) => pool[k % pool.length]));
  const codes = shuffle(Array.from({ length: 9000 }, (_, k) => 1000 + k)).slice(0, ids.length);
  order.forEach((id, k) => { roles[id] = { role: k < ns ? "spion" : k < ns + np ? "prophet" : k < ns + np + nw ? "waechter" : "bau", beruf: berufe[k], code: String(codes[k]) }; });
  // Spione bekommen nur Berufe, die mindestens 3 Familien haben (sonst sind sie zu leicht zu finden)
  const cnt = {}; Object.values(roles).forEach(r => cnt[r.beruf] = (cnt[r.beruf] || 0) + 1);
  order.slice(0, ns).forEach(id => {
    if (cnt[roles[id].beruf] >= 3) return;
    const B = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    const other = order.slice(ns).find(j => roles[j].beruf === B);
    if (other && cnt[B] >= 3) { roles[other].beruf = roles[id].beruf; roles[id].beruf = B; }
  });
  const upd = {};
  ids.forEach((id, k) => { upd["fam/" + id + "/n"] = k + 1; fam[id].n = k + 1; });
  const f = finalize(roles, fam);
  for (const id in f.roles) upd["roles/" + id] = f.roles[id];
  upd["priv/hints"] = f.hints;
  upd["pub/rolesOut"] = true;
  upd["pub/faellt"] = C.steine - zerstoerbar(ns);
  { const fr = Object.keys(f.roles).filter(id => f.roles[id].role === "spion").length; upd["pub/spy"] = { frei: fr, pro: steinePro(fr) }; }
  await DB.update(P(), upd);
  await go("rollen");
}
async function changeRole(fid, role) {
  const [roles, fam] = await Promise.all([DB.get(P("roles")), DB.get(P("fam"))]);
  if (!roles || !roles[fid]) return;
  roles[fid].role = role;
  const f = finalize(roles, fam || {});
  const upd = {}; for (const id in f.roles) upd["roles/" + id] = f.roles[id];
  upd["priv/hints"] = f.hints;
  await DB.update(P(), upd);
}
async function lateJoin(fid) { // Nachzügler bekommen Bauleute
  const [fam, roles] = await Promise.all([DB.get(P("fam")), DB.get(P("roles"))]);
  if (!fam || !fam[fid] || (roles && roles[fid])) return;
  const n = Math.max(0, ...Object.values(fam).map(f => f.n || 0)) + 1;
  const used = Object.values(roles || {}).map(r => r.code);
  let code; do { code = String(1000 + Math.floor(Math.random() * 9000)); } while (used.includes(code));
  const cnt = {}; Object.values(roles || {}).forEach(r => cnt[r.beruf] = (cnt[r.beruf] || 0) + 1);
  const beruf = (Object.keys(cnt).length ? Object.keys(cnt) : BERUFE.map(b => b[0])).sort((a, b) => (cnt[a] || 0) - (cnt[b] || 0))[0];
  await DB.update(P(), { ["fam/" + fid + "/n"]: n, ["roles/" + fid]: { role: "bau", beruf, code } });
}

/* ================= Phasen ================= */
// so lange dauern die Ansagen am Anfang einer Nachtphase (Sekunden), die Zeit kommt dazu
const ANSAGE = { spione: 15, waechter: 22, prophet: 10 };
const VERTEIDIGUNG = 30; // Sekunden je angeklagter Familie
// Sabotage der Nacht: nur eine Spion-Familie darf sabotieren, die zuerst gewählt hat
function sabSieger(A, R, F) {
  const ok = id => F[id] && F[id].st !== "haft";
  const c = Object.keys(A).filter(id => R[id] && R[id].role === "spion" && ok(id) && A[id] && (A[id].t === "sab" || A[id].t === "beides") && (A[id].z || A[id].koerper));
  c.sort((a, b) => (A[a].ts || 0) - (A[b].ts || 0));
  return c[0] || null;
}
// wer in dieser Nacht sabotiert wird (ohne Wächter-Schutz) – für Wächter und Prophet
async function nachtBlock(phase, round) {
  const [act, roles, fam] = await Promise.all([DB.get(P("act/" + round)), DB.get(P("roles")), DB.get(P("fam"))]);
  const A = act || {}, R = roles || {}, F = fam || {};
  const s = sabSieger(A, R, F); if (!s || !A[s].z) return;
  const z = A[s].z, upd = {};
  if (phase === "waechter" && R[z] && R[z].role === "waechter") upd["roles/" + z + "/block"] = round;
  if (phase === "prophet" && R[z] && R[z].role === "prophet") {
    const geschuetzt = Object.keys(R).some(x => R[x].role === "waechter" && F[x] && F[x].st !== "haft" && R[x].block !== round && A[x] && A[x].t === "wache" && A[x].z === z);
    if (!geschuetzt) upd["roles/" + z + "/block"] = round;
  }
  if (Object.keys(upd).length) await DB.update(P(), upd);
}
async function go(phase, expectSeq) {
  const pre = {};
  const pub0 = await DB.get(P("pub"));
  if (!pub0) return;
  if (expectSeq && pub0.seq !== expectSeq) return;
  let round = pub0.round || 1;
  if (phase === "schlaf" && pub0.phase === "ergebnis") round++;
  let sabUpd = null;
  if (phase === "morgen") { const rn = await resolveNight(round, pub0); sabUpd = rn.sabUpd; delete rn.sabUpd; Object.assign(pre, rn); }
  if (phase === "schlaf" || phase === "spione") { const [rr, ff] = await Promise.all([DB.get(P("roles")), DB.get(P("fam"))]); const fr = freieSpione(rr, ff).length; pre.spy = { frei: fr, pro: steinePro(fr) }; }
  if (phase === "hinweis") { const h = await hinweisFor(round); pre.hint = h.de; pre.hintRu = h.ru || null; }
  if (phase === "waechter" || phase === "prophet") await nachtBlock(phase, round);
  const def = PH[phase];
  const res = await DB.tx(P("pub"), p => {
    if (!p || p.seq !== pub0.seq) return undefined;
    p.phase = phase; p.seq++; p.round = round; p.startAt = DB.now();
    p.dur = def.dur ? C.zeiten[def.dur] + (ANSAGE[phase] || 0) + (phase === "spione" && p.variant === "tablet" ? 30 : 0) : 0;
    if (phase === "verteidigung") p.dur = Math.max(1, (p.bank || []).length) * VERTEIDIGUNG + 5;
    if (phase === "anklage") { p.bank = []; p.zaehl = null; }
    if (phase === "schlaf") { p.reveal = null; p.morning = null; p.hint = null; p.hintRu = null; }
    Object.assign(p, pre);
    return p;
  });
  if (res.committed && sabUpd && Object.keys(sabUpd).length) await DB.update(P(), sabUpd);
}
async function next(expectSeq) {
  const pub = await DB.get(P("pub")); if (!pub) return;
  const nx = PH[pub.phase] && PH[pub.phase].next;
  if (!nx) return;
  if (pub.phase === "lobby") return deal();
  await go(nx, expectSeq || pub.seq);
}
async function resolveNight(r, pub) {
  const [act, roles, fam] = await Promise.all([DB.get(P("act/" + r)), DB.get(P("roles")), DB.get(P("fam"))]);
  const A = act || {}, R = roles || {}, F = fam || {};
  const ok = id => F[id] && F[id].st !== "haft";
  const blocked = id => R[id] && R[id].block === r;
  const sieger = sabSieger(A, R, F);
  const stones = (pub.stones || []).slice();
  const fallen = [], sab = [];
  const guards = [];
  for (const id in R) if (R[id].role === "waechter" && ok(id) && !blocked(id) && A[id] && A[id].t === "wache") guards.push(A[id].z);
  const frei = freieSpione(R, F), pro = steinePro(frei.length), allein = frei.length === 1;
  for (const id in R) {
    if (R[id].role !== "spion" || !ok(id) || !A[id]) continue;
    const a = A[id], beides = allein && a.t === "beides";
    if ((a.t === "steine" || beides) && a.s) (a.s || []).slice(0, pro).forEach(i => { if (stones[i]) { stones[i] = 0; fallen.push(i); } });
    if ((a.t === "sab" || beides) && id === sieger && a.z && ok(a.z) && !sab.includes(a.z)) sab.push(a.z);
  }
  // Variante „vorne“: Spione tippen ohne Code direkt an der Leinwand (act/<r>/_vorne/<stein>)
  if (A._vorne) {
    const spione = Object.keys(R).filter(id => R[id].role === "spion" && ok(id));
    const max = allein ? pro : Math.max(0, spione.length - spione.filter(id => A[id] && A[id].t === "sab" && id === sieger).length) * pro;
    Object.keys(A._vorne).map(Number).slice(0, max).forEach(i => { if (stones[i]) { stones[i] = 0; fallen.push(i); } });
  }
  const saved = sab.some(z => guards.includes(z));
  const hit = sab.filter(z => !guards.includes(z));
  const sabUpd = {}; hit.forEach(z => sabUpd["fam/" + z + "/sab"] = r);
  const out = { stones, sabUpd, morning: { r, fallen, sab: hit.map(z => fname(F[z])), saved: !!saved } };
  if (up(stones) <= faellt(pub)) out.over = "spione";
  return out;
}
async function answerProphet(r, pfid, target) {
  const roles = await DB.get(P("roles")); if (!roles || !roles[target]) return;
  const fam = await DB.get(P("fam/" + target));
  await DB.set(P("roles/" + pfid + "/vis/" + r), { z: target, name: fname(fam), spy: roles[target].role === "spion" });
}
async function arrest(fid) {
  const [roles, fam, pub] = await Promise.all([DB.get(P("roles")), DB.get(P("fam")), DB.get(P("pub"))]);
  if (!roles || !roles[fid] || !pub) return;
  if (pub.haftR === pub.round) throw new Error("Heute wurde schon eine Familie verhaftet. Pro Tag nur eine Verhaftung.");
  const spy = roles[fid].role === "spion";
  const stones = (pub.stones || []).slice();
  for (let c = 0, q = spy ? C.wiederaufbau : -C.wiederaufbau; q > 0 ? c < q : c > q; c += q > 0 ? 1 : -1) {
    if (q > 0) { const i = stones.lastIndexOf(0); if (i >= 0) stones[i] = 1; }
    else { const i = stones.indexOf(1); if (i >= 0) stones[i] = 0; }
  }
  fam[fid].st = "haft";
  const spiesLeft = Object.keys(roles).filter(i => roles[i].role === "spion" && fam[i] && fam[i].st !== "haft").length;
  const upd = {
    ["fam/" + fid + "/st"]: "haft",
    "pub/reveal": { fid, name: fname(fam[fid]), role: roles[fid].role, spy, t: DB.now() },
    "pub/stones": stones,
    "pub/haftR": pub.round
  };
  if (spiesLeft === 0) upd["pub/over"] = "bauleute";
  else if (up(stones) <= faellt(pub)) upd["pub/over"] = "spione";
  await DB.update(P(), upd);
}
async function addTime(sec) {
  await DB.tx(P("pub"), p => { if (!p) return undefined; const l = left(p); p.startAt = DB.now(); p.dur = Math.max(0, l + sec); p.seq++; return p; });
}
async function stopTime() { await DB.tx(P("pub"), p => { if (!p) return undefined; p.dur = 0; p.seq++; return p; }); }
const TESTNAMEN = ["Abraham", "Boas", "Debora", "Esra", "Gideon", "Hanna", "Josua", "Kaleb", "Lea", "Mirjam"];
async function addBots(k) {
  const fam = (await DB.get(P("fam"))) || {};
  const have = Object.values(fam).map(f => f.name);
  const upd = {}; let c = 0;
  for (const n of TESTNAMEN) { if (c >= k) break; const name = "Test " + n; if (have.includes(name)) continue; upd["fam/t" + rid() + rid()] = { name, t: DB.now() + c, bot: true }; c++; }
  await DB.update(P(), upd);
}
async function removeBots() {
  const fam = (await DB.get(P("fam"))) || {};
  const upd = {}; for (const id in fam) if (fam[id].bot) { upd["fam/" + id] = null; upd["roles/" + id] = null; }
  await DB.update(P(), upd);
}
/* ================= Lied-Spiel ================= */
// Russische Fassung (LIED.ru), wenn der Admin die Leinwand auf Russisch oder gemischt stellt.
// Die Sprache wird beim Start des Lieds festgelegt (lied.sp).
function liedDaten(p) {
  const l = (p && p.lied) || {}, ru = window.LIED.ru;
  const sp = l.sp || (p && p.lang && p.lang !== "de" ? "ru" : "de");
  if (sp === "ru" && ru && ru.zeilen && ru.zeilen.length) return { sp: "ru", titel: ru.titel, zeilen: ru.zeilen, video: ru.video || "", key: "priv/liedTaktRu" };
  return { sp: "de", titel: window.LIED.titel, zeilen: window.LIED.zeilen, video: window.LIED.video, key: "priv/liedTakt" };
}
const liedVon = async () => liedDaten({ lied: (await DB.get(P("pub/lied"))) || {}, lang: await DB.get(P("pub/lang")) });
async function liedStart() {
  const fam = (await DB.get(P("fam"))) || {};
  const ids = Object.keys(fam).filter(id => fam[id].st !== "haft");
  const LD = liedDaten({ lang: await DB.get(P("pub/lang")) });
  const L = LD.zeilen, frei = L.map((z, i) => i).filter(i => !L[i].alle);
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const f = mix(ids), z = {};
  // jede Zeile bekommt mindestens eine Familie, jede Familie mindestens eine Zeile
  const n = Math.max(f.length, frei.length);
  for (let k = 0; k < n && f.length; k++) { const id = f[k % f.length], i = frei[k % frei.length]; (z[id] = z[id] || []).includes(i) || z[id].push(i); }
  Object.values(z).forEach(a => a.sort((x, y) => x - y));
  await DB.update(P("pub"), { lied: { on: true, i: -1, play: false, z, t: DB.now(), sp: LD.sp } });
}
async function liedGo(i, vonHand) {
  const LD = await liedVon();
  i = Math.max(-1, Math.min(LD.zeilen.length, i));
  const upd = { i };
  if (vonHand) {
    const l = (await DB.get(P("pub/lied"))) || {};
    // von Hand mittippen = Takt lernen (nur vorwärts, Musik läuft, Automatik aus)
    if (l.play && !l.auto && l.t0 && i === (l.i ?? -1) + 1 && i < LD.zeilen.length) upd["neu/" + i] = DB.now() - l.t0;
    if (i < (l.i ?? -1)) upd.auto = false;
  }
  await DB.update(P("pub/lied"), upd);
}
async function liedAuto(an) { await DB.update(P("pub/lied"), { auto: !!an }); }
async function liedPlay() {
  const LD = await liedVon(), takt = await DB.get(P(LD.key));
  await DB.update(P("pub/lied"), { play: true, t0: DB.now(), i: -1, neu: null, auto: !!(takt && takt.length === LD.zeilen.length) });
}
async function liedEnd() {
  const l = await DB.get(P("pub/lied"));
  const LD = liedDaten({ lied: l || {} }), n = LD.zeilen.length, neu = l && l.neu;
  if (neu && Array.from({ length: n }, (_, k) => neu[k]).every(v => typeof v === "number")) await DB.set(P(LD.key), Array.from({ length: n }, (_, k) => neu[k]));
  await DB.set(P("pub/lied"), null);
}
// läuft auf der Leinwand: Zeilen im gelernten Takt weiterschalten
let liedTakt = null, liedTaktSp = null, liedBusy = false;
function liedTick(pub) {
  const l = pub && pub.lied;
  if (!l || !l.on || !l.play || !l.auto || !l.t0 || liedBusy) return;
  const LD = liedDaten(pub);
  if (!liedTakt || liedTaktSp !== LD.sp) { liedBusy = true; liedTaktSp = LD.sp; DB.get(P(LD.key)).then(t => { liedTakt = t || []; liedBusy = false; }); return; }
  const dt = DB.now() - l.t0; let k = -1;
  liedTakt.forEach((t, j) => { if (dt >= t) k = j; });
  if (k > (l.i ?? -1)) { liedBusy = true; DB.update(P("pub/lied"), { i: k }).finally(() => { liedBusy = false; }); }
}

async function resetGame() {
  const takt = await DB.get(P("priv/liedTakt")), taktRu = await DB.get(P("priv/liedTaktRu")); // gelernter Lied-Takt bleibt erhalten
  const lang = await DB.get(P("pub/lang"));
  await DB.update(P(), { pub: Object.assign(fresh(), lang ? { lang } : {}), fam: null, famcode: null, famdev: null, roles: null, priv: takt || taktRu ? { liedTakt: takt || null, liedTaktRu: taktRu || null } : null, act: null, votes: null });
}

/* Autopilot: läuft auf Leinwand und Admin. Schaltet getaktete Phasen weiter,
   beantwortet den Propheten, gibt Nachzüglern eine Rolle. */
function autopilot(state) {
  let busy = false;
  setInterval(async () => {
    const pub = state.pub; if (!pub || busy) return;
    const def = PH[pub.phase];
    if (def && def.auto && pub.dur && left(pub) <= 0 && DB.now() > pub.startAt + pub.dur * 1000 + 600) {
      busy = true; try { await go(def.next, pub.seq); } catch (e) { console.warn(e); } busy = false;
    }
  }, 500);
  DB.on(P("act"), a => state.act = a || {});
  setInterval(async () => {
    const pub = state.pub, roles = state.roles, act = state.act; if (!pub || !roles || !act) return;
    const A = act[pub.round] || {};
    // nur eine Sabotage pro Nacht: die anderen Spione erfahren, dass sie schon vergeben ist
    if (pub.phase === "spione" && state.fam) {
      const s = sabSieger(A, roles, state.fam);
      if (s) for (const id in roles) if (roles[id].role === "spion" && id !== s && !(roles[id].sabZu && roles[id].sabZu.r === pub.round)) {
        roles[id].sabZu = { r: pub.round, fid: s };
        DB.set(P("roles/" + id + "/sabZu"), { r: pub.round, fid: s }).catch(e => console.warn(e));
      }
    }
    for (const id in A) if (A[id].t === "seher" && roles[id] && roles[id].role === "prophet" && roles[id].block !== pub.round && !(roles[id].vis && roles[id].vis[pub.round])) {
      roles[id].vis = roles[id].vis || {}; roles[id].vis[pub.round] = 1;
      answerProphet(pub.round, id, A[id].z).catch(e => console.warn(e));
    }
    // körperliche Sabotage: angetippte Familien melden sich am Morgen selbst
    if (["morgen", "hinweis"].includes(pub.phase) && state.fam) {
      const F = state.fam, R = roles;
      const ok = id => F[id] && F[id].st !== "haft";
      const sg = sabSieger(A, R, F), allowed = sg && A[sg].koerper ? 1 : 0;
      const done = Object.keys(A).filter(id => A[id].tippDone).length;
      state.tippSeen = state.tippSeen || {};
      for (const id in A) if (A[id].tipp && !A[id].tippDone && !state.tippSeen[pub.round + id]) {
        state.tippSeen[pub.round + id] = 1;
        if (done >= allowed) continue;
        const saved = Object.keys(R).some(x => R[x].role === "waechter" && ok(x) && R[x].block !== pub.round && A[x] && A[x].t === "wache" && A[x].z === id);
        const upd = { ["act/" + pub.round + "/" + id + "/tippDone"]: true, ["pub/morning/tipp/" + id]: { name: fname(F[id]), saved, t: DB.now() } };
        if (!saved) upd["fam/" + id + "/sab"] = pub.round;
        DB.update(P(), upd).catch(e => console.warn(e));
      }
    }
    // Bau-Aufgabe: richtige Antworten bringen Steine zurück
    if (C.bau.an && pub.phase === "markt" && state.fam && window.FRAGEN) {
      let n = 0;
      for (const id in A) if (A[id].bau !== undefined && darfBauen(state.fam[id], roles[id], pub.round)) { const q = frageFor(id, pub.round); if (q && A[id].bau === q.r) n++; }
      const target = Math.min(C.bau.max, Math.floor(n / C.bau.proStein));
      const cur = pub.bau && pub.bau.r === pub.round ? pub.bau : { r: pub.round, n: 0, s: 0 };
      if (n !== cur.n || target > cur.s) {
        DB.tx(P("pub"), p => {
          if (!p) return undefined;
          const b = p.bau && p.bau.r === p.round ? p.bau : { r: p.round, n: 0, s: 0 };
          const st = (p.stones || []).slice();
          while (b.s < target) { const i = st.lastIndexOf(0); if (i < 0) break; st[i] = 1; b.s++; }
          b.n = n; p.bau = b; p.stones = st; return p;
        }).catch(e => console.warn(e));
      }
    }
    if (pub.rolesOut && state.fam) for (const id in state.fam) if (!roles[id] && !state.late[id]) { state.late[id] = 1; lateJoin(id).catch(e => console.warn(e)); }
  }, 700);
}

/* ================= Bau-Aufgabe am Markt ================= */
function frageFor(fid, r) {
  const F = window.FRAGEN || []; if (!F.length) return null;
  let h = 0; for (const ch of String(fid)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const i = (h + r * 7) % F.length; return Object.assign({ i }, F[i]);
}
const darfBauen = (f, role, r) => !!role && f && f.st !== "haft" && f.sab !== r;

/* ================= Steine auswählen (Handy und iPad): direkt auf dem Foto der Mauer ================= */
const TORE = [];
let stoneData = null;
const loadStones = () => stoneData || (stoneData = fetch("mauer/stones.json").then(r => r.json()));
function stonePicker(el, stones, max, picked, onChange) {
  let sel = (picked || []).filter(i => stones[i]);
  el.innerHTML = `<div class="foto"><img src="mauer/wall.jpg" alt=""><svg viewBox="0 0 1672 941" aria-label="Mauer"></svg></div><p class="small mut pz">Gewählt: <b class="pzn">0</b> von ${max}</p>`;
  const svg = el.querySelector("svg"), pzn = el.querySelector(".pzn");
  const draw = () => {
    svg.querySelectorAll("polygon").forEach(pg => { const i = +pg.dataset.i; pg.setAttribute("class", stones[i] ? (sel.includes(i) ? "sel" : "") : "weg"); });
    pzn.textContent = sel.length;
  };
  loadStones().then(data => {
    svg.innerHTML = data.map((d, i) => `<polygon data-i="${i}" points="${d.p.map(q => q.join(",")).join(" ")}" role="button" aria-label="Stein ${i + 1}"></polygon>`).join("");
    draw();
  });
  svg.onclick = e => {
    const pg = e.target.closest("polygon"); if (!pg) return;
    const i = +pg.dataset.i; if (!stones[i]) return;
    if (sel.includes(i)) sel = sel.filter(x => x !== i); else if (sel.length < max) sel.push(i); else { sel.shift(); sel.push(i); }
    draw(); onChange(sel.slice());
  };
  return () => sel.slice();
}

window.M = { C, GAME, P, DB, BERUFE, ROLLEN, SABO_TEXT, PH, TORE, $, esc, shuffle, rid, up, fname, left, mmss, fresh,
  ownerLogin, deal, frageFor, darfBauen, autoRollen, rollenFor, zerstoerbar, faellt, steinePro, spyInfo, liedDaten, freieSpione, changeRole, go, next, arrest, resetGame, addTime, stopTime, addBots, removeBots, autopilot, stonePicker, liedStart, liedGo, liedPlay, liedEnd, liedAuto, liedTick, liedTaktReset: () => { liedTakt = null; } };
})();
