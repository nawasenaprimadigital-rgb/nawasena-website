/* Prima Digital — katalog produk, checkout, dan menu */
const CS = "6281927359311";
const BANK = [
  { id: "BCA", nama: "Bank BCA", no: "8011178618", an: "EDI" },
  { id: "BRI", nama: "Bank BRI", no: "324201000035561", an: "PT NAWASENA PRIMA DIGITAL" }
];
const $ = id => document.getElementById(id);
const simpan = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };
const ambil = k => { try { return localStorage.getItem(k) || "" } catch (e) { return "" } };
const norm = t => String(t).toLowerCase().replace(/[.\s]/g, "");
const fmtNo = n => n.length > 12 ? n.replace(/(\d{4})(?=\d)/g, "$1 ") : n;

/* ---------- Promo harian (WIB) ---------- */
const keAngka = h => parseInt(String(h).replace(/\D/g, ""), 10) || 0;
const keRp = n => "Rp" + n.toLocaleString("id-ID");
const NAMA_HARI = { Sun: "Minggu", Mon: "Senin", Tue: "Selasa", Wed: "Rabu", Thu: "Kamis", Fri: "Jumat", Sat: "Sabtu" };
const hariIni = () => { try { return NAMA_HARI[new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jakarta", weekday: "short" }).format(new Date())] } catch (e) { return Object.values(NAMA_HARI)[new Date().getDay()] } };
const DAFTAR_PROMO = typeof PROMO !== "undefined" && Array.isArray(PROMO) ? PROMO : [];
const BULAT = typeof PROMO_BULATKAN === "number" ? PROMO_BULATKAN : 100;
const promoUntuk = id => DAFTAR_PROMO.find(p => p.hari.includes(hariIni()) && p.kategori.includes(id));
const hargaPromo = (h, p) => { const a = keAngka(h), x = a * (100 - p.diskon) / 100, step = a >= 10000 ? BULAT : 10; return keRp(Math.min(Math.floor(x / step) * step, a - 10)) };
const promoPaket = (id, h) => { const p = promoUntuk(id); return p && hargaPromo(h, p) !== h ? p : null };
const NAMA_KAT = { game: "Top Up Game", data: "Paket Data", ewallet: "E-Wallet", pln: "Token PLN" };
const gabungHari = h => h.length > 1 ? h.slice(0, -1).join(", ") + " & " + h[h.length - 1] : h[0];

const IKON_UC = '<img class="dm uc" src="ikon-uc.png?v=1" alt="UC" style="width:1.6em;height:auto;vertical-align:-0.35em;margin-left:3px">';
const IKON_ROBUX = '<img class="dm rbx" src="ikon-robux.png?v=1" alt="Robux" style="width:1.15em;height:auto;vertical-align:-0.2em;margin-left:4px">';
const IKON_HOK = '<img class="dm hok" src="ikon-hok.png?v=1" alt="Tokens" style="width:1.05em;height:auto;vertical-align:-0.2em;margin-left:4px">';
const namaHok = n => { const m = n.match(/^(.*? Tokens)(?: \((.*)\))?$/); return m[1] + IKON_HOK + (m[2] ? `<small class="bonus">${m[2]}</small>` : ""); };
const IKON_DIAMOND = '<svg class="dm" viewBox="0 0 24 24" aria-label="Diamond" role="img"><path d="M6 3h12l4 6-10 12L2 9z" fill="#1d4ed8"/><path d="M2 9h20L12 21z" fill="#1e3a8a"/><path d="M6 3l3 6h6l3-6z" fill="#3b82f6"/><path d="M9 9l3 12 3-12z" fill="#2563eb"/><path d="M6 3L2 9h7z" fill="#60a5fa"/><path d="M8 4.2l1.6 3.3" stroke="#dbeafe" stroke-width="1.3" stroke-linecap="round"/></svg>';

/* ---------- Data kategori ---------- */
const KATEGORI = [
  { id: "game", nama: "Top Up Game", ikon: "🎮", banner: "game-banner.svg", atas: "Top Up", judul: "Top Up Games", warna: ["#500724", "#db2777"], data: GAME, produk: s => s, target: "game" },
  { id: "data", nama: "Paket Data", ikon: "📶", banner: "paket-data-banner.svg", atas: "Internet", judul: "Paket Internet Data", warna: ["#042f2e", "#0d9488"], data: PAKET_DATA, produk: s => "Paket Data " + s, target: "hp" },
  { id: "ewallet", nama: "E-Wallet", ikon: "💳", banner: "e-wallet-banner.svg", atas: "Top Up", judul: "E-Wallet", warna: ["#1e1b4b", "#4f46e5"], data: E_WALLET, produk: s => "Top Up " + s, target: "wallet" },
  { id: "pln", nama: "Token PLN", ikon: "⚡", banner: "pln-banner.svg", atas: "Listrik", judul: "Token PLN", warna: ["#431407", "#ea580c"], data: { "Token PLN": TOKEN_PLN }, produk: () => "Token PLN", target: "pln" }
].filter(k => TAMPILKAN[k.id] !== false);

const hitung = o => Object.values(o).reduce((t, v) => t + (Array.isArray(v) ? v.length : hitung(v)), 0);
const keGrup = d => Array.isArray(d) ? { "": d } : d;   // daftar paket → {grup: [paket]}

/* ---------- Deteksi operator dari nomor HP ---------- */
const PREFIX = {
  "Telkomsel": ["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"],
  "Indosat": ["0814", "0815", "0816", "0855", "0856", "0857", "0858"],
  "XL": ["0817", "0818", "0819", "0859", "0877", "0878"],
  "Axis": ["0831", "0832", "0833", "0838"],
  "Three (Tri)": ["0895", "0896", "0897", "0898", "0899"],
  "Smartfren": ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"]
};
function rapikanNomor(v) { v = String(v).replace(/[^\d+]/g, ""); if (v.startsWith("+62")) v = "0" + v.slice(3); else if (v.startsWith("62")) v = "0" + v.slice(2); return v.replace(/\D/g, "") }
function operatorDari(v) { const p = rapikanNomor(v).slice(0, 4); if (p.length < 4) return null; for (const [op, l] of Object.entries(PREFIX)) if (l.includes(p)) return op; return "?" }
const cocokOperator = (op, sub) => op === sub || (op === "Telkomsel" && sub === "by.U");

/* ---------- State ---------- */
let kat = KATEGORI[0], sub = Object.keys(kat.data)[0], durasi = "", kata = "";

function renderKategori() {
  $("kategori").innerHTML = KATEGORI.map(k => `<button type="button" class="kat k-${k.id}${k === kat ? " on" : ""}" data-k="${k.id}" style="--k1:${k.warna[0]};--k2:${k.warna[1]}"><img class="k3d" src="ikon3d-${k.id}.png?v=2" alt=""><span class="ktxt"><small>${k.atas}</small><b>${k.judul}</b><em>${hitung(k.data)} paket</em></span></button>`).join("");
}
function renderSub() {
  const subs = Object.keys(kat.data);
  $("subtabs").innerHTML = subs.length > 1 ? subs.map(s => `<button type="button" class="${s === sub ? "on" : ""}" data-s="${s}">${s}</button>`).join("") : "";
  $("subtabs").hidden = subs.length < 2;
  const grup = Object.keys(keGrup(kat.data[sub])).filter(Boolean);
  $("durasi").innerHTML = grup.length > 1 ? ["", ...grup].map(g => `<button type="button" class="${g === durasi ? "on" : ""}" data-d="${g}">${g || "Semua"}</button>`).join("") : "";
  $("durasi").hidden = grup.length < 2;
  $("cekWrap").hidden = kat.id !== "data";
}
function renderList() {
  const grup = keGrup(kat.data[sub]); let html = "", n = 0;
  for (const [g, l] of Object.entries(grup)) {
    if (durasi && g !== durasi) continue;
    const isi = l.filter(([nama, harga]) => !kata || norm(nama + harga).includes(norm(kata)));
    if (!isi.length) continue; n += isi.length;
    if (g) html += `<h4 class="grup">${g}</h4>`;
    html += `<div class="paket">${isi.map(([nama, harga]) => { const promo = promoPaket(kat.id, harga); return `<button type="button" class="pk${promo ? " promo" : ""}" data-n="${nama}" data-h="${harga}"><span>${kat.id === "game" && nama.endsWith(" Diamond") ? nama.replace(" Diamond", "") + IKON_DIAMOND : kat.id === "game" && nama.endsWith(" UC") ? nama + IKON_UC : kat.id === "game" && / Tokens/.test(nama) ? namaHok(nama) : kat.id === "game" && nama.startsWith("Voucher") ? nama.replace("Voucher Rp", "IDR ") + IKON_ROBUX : nama}</span>${promo ? `<b>${hargaPromo(harga, promo)}<s>${harga}</s></b><em>-${promo.diskon}%</em>` : `<b>${harga}</b><i>Pilih →</i>`}</button>` }).join("")}</div>`;
  }
  const tc = typeof TATA_CARA !== "undefined" && TATA_CARA[sub];
  if (tc && kat.id === "game") html += `<details class="tatacara" open><summary>📖 ${tc.judul}</summary><ol>${tc.langkah.map(l => `<li>${l}</li>`).join("")}</ol></details>`;
  $("list").innerHTML = html; $("kosong").hidden = n > 0;
}
function pilihKategori(id, scroll) {
  const k = KATEGORI.find(x => x.id === id); if (!k) return;
  if (k !== kat) { kat = k; sub = Object.keys(k.data)[0]; durasi = ""; }
  renderKategori(); renderSub(); renderList(); aktifMenu();
  if (scroll) $("produk").scrollIntoView({ behavior: "smooth" });
}
function pilihSub(s) { sub = s; durasi = ""; renderSub(); renderList() }

$("kategori").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) pilihKategori(b.dataset.k) });
$("subtabs").addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (b) pilihSub(b.dataset.s) });
$("durasi").addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (b) { durasi = b.dataset.d; renderSub(); renderList() } });
$("cari").addEventListener("input", e => { kata = e.target.value; renderList() });
$("cekNomor").addEventListener("input", e => {
  const op = operatorDari(e.target.value), info = $("cekInfo");
  if (!op) { info.textContent = ""; return }
  if (op === "?") { info.innerHTML = "Operator belum dikenali. Pilih operator secara manual."; return }
  info.innerHTML = `✓ Nomor <b>${op}</b>${op === "Telkomsel" ? " (atau by.U)" : ""} — menampilkan paket ${op}.`;
  if (PAKET_DATA[op] && sub !== op && !(op === "Telkomsel" && sub === "by.U")) pilihSub(op);
});
$("list").addEventListener("click", e => { const b = e.target.closest(".pk"); if (b) bukaCheckout(b.dataset.n, b.dataset.h) });

/* ---------- Checkout ---------- */
let pesanan = null, bank = ambil("pd_bank") || "BCA";
function infoTarget() {
  const w = sub;
  switch (kat.target) {
    case "hp": return ["Nomor HP Tujuan", "Contoh: 081234567890", `Nomor ${w} yang akan diisi paket data.`, "tel"];
    case "wallet": return [`Nomor HP Terdaftar di ${w}`, "Contoh: 081234567890", `Nomor HP akun ${w} kamu.`, "tel"];
    case "pln": return ["Nomor Meter / ID Pelanggan PLN", "Contoh: 12345678901", "11–12 digit, tertera di meteran listrik atau struk token sebelumnya.", "numeric"];
    default: if (w === "Roblox") return ["Username Roblox", "Contoh: primagamer123", "Kode voucher dikirim lewat WhatsApp setelah pembayaran.", "text"];
      return [w === "Mobile Legends" ? "ID Game (Server)" : "ID Game", w === "Mobile Legends" ? "Contoh: 12345678 (1234)" : "Contoh: 123456789", "Cek ID di profil akun game kamu.", "text"];
  }
}
function renderBayar() {
  $("bayar").innerHTML = BANK.map(b => `<label class="opsi${b.id === bank ? " on" : ""}"><input type="radio" name="bank" value="${b.id}"${b.id === bank ? " checked" : ""}><span><b>${b.nama}</b><em>${fmtNo(b.no)}</em><small>A/N ${b.an}</small></span><button type="button" class="salin" data-no="${b.no}">Salin</button></label>`).join("")
    + `<label class="opsi${bank === "CS" ? " on" : ""}"><input type="radio" name="bank" value="CS"${bank === "CS" ? " checked" : ""}><span><b>Tanya CS dulu</b><small>Konfirmasi pembayaran lewat chat</small></span></label>`;
}
function cekDeteksi() {
  const el = $("ckDeteksi"); el.textContent = ""; el.className = "deteksi";
  if (kat.target !== "hp") return;
  const op = operatorDari($("ckTarget").value); if (!op || op === "?") return;
  if (cocokOperator(op, sub)) { el.textContent = `✓ Nomor ${op} — cocok`; el.classList.add("ok") }
  else { el.textContent = `⚠ Nomor ini terdeteksi ${op}, bukan ${sub}. Pastikan paket yang dipilih sudah benar.`; el.classList.add("warn") }
}
function bukaCheckout(nama, harga) {
  const promo = promoPaket(kat.id, harga);
  pesanan = { produk: kat.produk(sub), nama, harga: promo ? hargaPromo(harga, promo) : harga, normal: promo ? harga : "", promo };
  $("ckProduk").textContent = pesanan.produk; $("ckPaket").textContent = nama;
  $("ckHarga").innerHTML = promo ? `${pesanan.harga}<s>${harga}</s><small>${promo.nama} -${promo.diskon}%</small>` : harga;
  const [l, ph, h, im] = infoTarget();
  $("ckLabel").textContent = l; $("ckTarget").placeholder = ph; $("ckHint").textContent = h; $("ckTarget").inputMode = im;
  $("ckTarget").value = ambil("pd_t_" + kat.target + "_" + sub) || (kat.target === "hp" ? rapikanNomor($("cekNomor").value) : "");
  renderBayar(); cekDeteksi();
  $("sheet").hidden = false; document.body.classList.add("kunci");
  setTimeout(() => $("ckTarget").focus(), 50);
}
function tutupCheckout() { $("sheet").hidden = true; document.body.classList.remove("kunci") }
$("sheet").addEventListener("click", e => {
  if (e.target.closest("[data-tutup]")) return tutupCheckout();
  const s = e.target.closest(".salin");
  if (s) { e.preventDefault(); try { navigator.clipboard.writeText(s.dataset.no) } catch (x) {} s.textContent = "Tersalin ✓"; setTimeout(() => s.textContent = "Salin", 1500) }
});
$("bayar").addEventListener("change", e => { bank = e.target.value; simpan("pd_bank", bank); renderBayar() });
$("ckTarget").addEventListener("input", cekDeteksi);
addEventListener("keydown", e => { if (e.key === "Escape" && !$("sheet").hidden) tutupCheckout() });
$("ckForm").addEventListener("submit", e => {
  e.preventDefault();
  const t = $("ckTarget").value.trim(); simpan("pd_t_" + kat.target + "_" + sub, t);
  const b = BANK.find(x => x.id === bank);
  const total = pesanan.promo ? `*${pesanan.harga}* _(promo -${pesanan.promo.diskon}%)_` : `*${pesanan.harga}*`;
  const text = [
    "Halo Prima Digital, saya mau order 👋",
    "",
    `*${pesanan.produk} — ${pesanan.nama}*`,
    `${$("ckLabel").textContent}: ${t}`,
    `Metode Pembayaran: ${b ? b.id : "Tanya CS"}`,
    `Total Harga: ${total}`,
    "",
    "Terima kasih 🙏"
  ].join("\n");
  window.open("https://wa.me/" + CS + "?text=" + encodeURIComponent(text), "_blank");
});

/* ---------- Menu, hero, rekening ---------- */
document.querySelectorAll("[data-grup]").forEach(el => { if (TAMPILKAN[el.dataset.grup] === false) el.remove() });
document.querySelectorAll("[data-cat]").forEach(a => a.addEventListener("click", () => pilihKategori(a.dataset.cat)));
const stat = (n, l) => `<span><b>${n}</b> ${l}</span>`;
$("stats").innerHTML = stat(hitung(PAKET_DATA) + "+", "Paket Data") + stat(Object.keys(PAKET_DATA).length, "Operator") + (TAMPILKAN.ewallet ? stat(Object.keys(E_WALLET).length, "E-Wallet") : "") + stat(Object.keys(GAME).length, "Game");
$("burger").addEventListener("click", () => { const o = $("nav").classList.toggle("open"); $("burger").setAttribute("aria-expanded", o) });
$("menu").addEventListener("click", e => { if (e.target.closest("a")) { $("nav").classList.remove("open"); $("burger").setAttribute("aria-expanded", false) } });
const menuLinks = [...document.querySelectorAll("#menu a")];
function aktifMenu() {
  const y = id => { const el = $(id); return el ? el.getBoundingClientRect().top : 1e9 };
  const diPay = y("pembayaran") < 140, diProduk = y("produk") < 140 && !diPay;
  menuLinks.forEach(a => a.classList.toggle("active", diPay ? a.getAttribute("href") === "#pembayaran" : diProduk && a.dataset.cat === kat.id));
  $("nav").classList.toggle("scrolled", scrollY > 10);
}
addEventListener("scroll", aktifMenu, { passive: true });
function copyRek(no, b) { try { navigator.clipboard.writeText(no) } catch (e) {} $("copied").textContent = "✓ Nomor rekening " + b + " berhasil disalin"; setTimeout(() => $("copied").textContent = "", 2000) }

function renderPromo() {
  const el = $("promo"); const semua = DAFTAR_PROMO.filter(p => p.kategori.some(k => KATEGORI.find(x => x.id === k)));
  if (!semua.length) { el.hidden = true; return }
  const aktif = semua.filter(p => p.hari.includes(hariIni()));
  const teks = p => `diskon ${p.diskon}% ${p.kategori.map(k => NAMA_KAT[k]).join(" & ")}`;
  el.hidden = false; el.className = "promo-bar" + (aktif.length ? " on" : "");
  el.innerHTML = aktif.length
    ? aktif.map(p => `<b>${p.nama}!</b> D${teks(p).slice(1)}, hanya hari ini sampai 23.59 WIB.`).join(" &nbsp;•&nbsp; ")
    : semua.map(p => `<b>${gabungHari(p.hari)}:</b> ${teks(p)}`).join(" &nbsp;•&nbsp; ");
}
renderPromo();
pilihKategori(KATEGORI[0].id);
