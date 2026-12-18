import { auth, db } from "./firebase.js";
import { adminReady, logout } from "./guard.js";
import { CATALOG, PAPER, fetchPrices, applyPrices, saveCache } from "./prices.js";
import { collection, getDocs, getDoc, doc, setDoc, query, where, documentId } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rp = (n) => "Rp " + Number(n).toLocaleString("id-ID");
const DEF = JSON.parse(JSON.stringify([CATALOG, PAPER]));
const NAMES = { index: "Beranda", layanan: "Layanan", printcopy: "Fotocopy / Printcopy", printwarna: "Print Warna", fcwarna: "Fotocopy Warna", scan: "Scan", jilid: "Jilid", laminating: "Laminating", foto: "Cetak Foto" };
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
const ago = (n) => { const d = new Date(today + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
const toast = (t, k = "ok") => { const e = $("#toast"); e.textContent = t; e.className = "toast show " + k; clearTimeout(toast.t); toast.t = setTimeout(() => (e.className = "toast"), 3400); };
const TABS = ["ringkasan", "harga", "contoh", "akun"];
function route() {
  const t = (location.hash || "#ringkasan").slice(1), n = TABS.includes(t) ? t : "ringkasan";
  $$("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== n));
  $$(".ad-tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === n));
  scrollTo(0, 0);
}
/* ---------- STATISTIK ---------- */
let series = {}, days = [], key = "visitors";
function chart() {
  const vals = days.map((d) => series[d]?.[key] || 0), max = Math.max(1, ...vals);
  $("#chart").innerHTML = `<svg viewBox="0 0 560 180" role="img" aria-label="Grafik kunjungan"><line x1="0" y1="140" x2="560" y2="140" stroke="#e3eaed"/>` +
    vals.map((v, i) => { const h = Math.round((v / max) * 110), x = i * 40 + 8, d = days[i].slice(5).split("-").reverse().join("/");
      return `<g><title>${d}: ${v}</title><rect x="${x}" y="${140 - h}" width="24" height="${Math.max(h, 2)}" rx="6" fill="${days[i] === today ? "#7cac35" : "#1fa9b8"}"/><text x="${x + 12}" y="${134 - h}" text-anchor="middle" font-size="10" fill="#62737a">${v || ""}</text><text x="${x + 12}" y="158" text-anchor="middle" font-size="9" fill="#62737a">${i % 2 ? "" : d}</text></g>`; }).join("") + `</svg>`;
}
async function stats() {
  days = Array.from({ length: 14 }, (_, i) => ago(13 - i));
  try {
    const [snap, tot] = await Promise.all([getDocs(query(collection(db, "stats"), where(documentId(), ">=", "d_" + days[0]), where(documentId(), "<=", "d_" + days[13]))), getDoc(doc(db, "stats", "total"))]);
    series = {}; snap.forEach((d) => (series[d.id.slice(2)] = d.data()));
    const g = (d, k) => series[d]?.[k] || 0, t = tot.exists() ? tot.data() : {};
    $("#sVisToday").textContent = g(today, "visitors"); $("#sViewToday").textContent = g(today, "views");
    $("#sVis7").textContent = days.slice(7).reduce((a, d) => a + g(d, "visitors"), 0); $("#sVisAll").textContent = (t.visitors || 0).toLocaleString("id-ID");
    chart();
    const pg = {}; days.forEach((d) => Object.entries(series[d]?.pages || {}).forEach(([k, v]) => (pg[k] = (pg[k] || 0) + v)));
    const rows = Object.entries(pg).sort((a, b) => b[1] - a[1]).slice(0, 8), top = rows[0]?.[1] || 1;
    $("#pages").innerHTML = rows.length ? rows.map(([k, v]) => `<div class="bar"><span>${NAMES[k] || k}</span><i><b style="width:${(v / top) * 100}%"></b></i><em>${v}</em></div>`).join("") : '<p class="empty">Belum ada data kunjungan.</p>';
  } catch (e) { $("#statErr").hidden = false; }
}
/* ---------- HARGA ---------- */
function buildPrices() {
  const num = (c, v) => `<input type="number" min="0" step="50" inputmode="numeric" class="${c}" value="${v}">`;
  $("#priceBox").innerHTML = Object.entries(CATALOG).map(([s, c]) => `<div class="pc"><h3>${s}<small>per ${c.unit}</small></h3>${c.lines.map((l) => `<div class="pr" data-k="${s}|${l.k}"><div class="pr-t"><b>${l.t}</b>${l.d ? `<small>${l.d}</small>` : ""}</div><label>Harga${num("pmin", l.min)}</label><label>Maks <i>(opsional)</i>${num("pmax", l.max !== l.min ? l.max : "")}</label></div>`).join("")}</div>`).join("") +
    `<div class="pc"><h3>Tambahan jenis kertas<small>per lembar, untuk Print teks &amp; Print warna</small></h3>${["a80", "buf"].map((k) => `<div class="pr" data-p="${k}"><div class="pr-t"><b>${PAPER[k].t}</b><small>Ditambah ke harga normal (A4 70)</small></div><label>Tambahan${num("padd", PAPER[k].add)}</label></div>`).join("")}</div>`;
}
async function prices() {
  const d = await fetchPrices(); if (d) { applyPrices(CATALOG, PAPER, d); if (d.updatedAt) $("#pUpd").textContent = "Terakhir disimpan: " + new Date(d.updatedAt).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }); }
  buildPrices();
}
$("#priceBox").addEventListener("input", (e) => e.target.closest(".pr")?.classList.remove("err"));
$("#saveP").onclick = async () => {
  const lines = {}, paper = {}; let bad = null;
  $$("#priceBox .pr[data-k]").forEach((r) => { const a = parseInt($(".pmin", r).value), raw = $(".pmax", r).value, b = raw === "" ? a : parseInt(raw);
    if (!(a >= 0) || !(b >= a) || b > 1e7) bad = bad || r; lines[r.dataset.k] = { min: a, max: b }; });
  $$("#priceBox .pr[data-p]").forEach((r) => { const a = parseInt($(".padd", r).value); if (!(a >= 0) || a > 1e6) bad = bad || r; paper[r.dataset.p] = a; });
  if (bad) { $$("#priceBox .pr").forEach((r) => r.classList.remove("err")); bad.classList.add("err"); bad.scrollIntoView({ block: "center" }); return toast("Cek lagi angka yang ditandai. Maks tidak boleh lebih kecil dari harga.", "err"); }
  const payload = { lines, paper, updatedAt: Date.now(), updatedBy: auth.currentUser?.email || "" };
  const btn = $("#saveP"); btn.disabled = true;
  try { await setDoc(doc(db, "config", "prices"), payload); saveCache(payload); applyPrices(CATALOG, PAPER, payload); $("#pUpd").textContent = "Terakhir disimpan: " + new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }); toast("Harga tersimpan dan langsung berlaku di toko."); }
  catch (e) { toast("Gagal menyimpan. Pastikan Firestore Rules sudah dipasang.", "err"); }
  btn.disabled = false;
};
$("#resetP").onclick = () => {
  Object.keys(CATALOG).forEach((s) => CATALOG[s].lines.forEach((l, i) => { l.min = DEF[0][s].lines[i].min; l.max = DEF[0][s].lines[i].max; }));
  Object.keys(PAPER).forEach((k) => (PAPER[k].add = DEF[1][k].add));
  buildPrices(); toast("Dikembalikan ke harga bawaan. Tekan Simpan untuk menerapkan.");
};
/* ---------- AKUN ---------- */
$("#resetPw").onclick = async () => { try { await sendPasswordResetEmail(auth, auth.currentUser.email); toast("Link ganti password dikirim ke email kamu."); } catch (e) { toast("Gagal mengirim email.", "err"); } };
$("#outBtn").onclick = logout;
$$("#segs button").forEach((b) => (b.onclick = () => { $$("#segs button").forEach((x) => x.classList.toggle("on", x === b)); key = b.dataset.s; chart(); }));
adminReady.then((u) => { $("#adEmail").textContent = u.email; addEventListener("hashchange", route); route(); stats(); prices(); });
