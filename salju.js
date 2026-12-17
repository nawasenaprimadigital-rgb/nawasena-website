/* Efek salju turun — otomatis hanya di bulan yang dipilih (waktu WIB).
   Ubah BULAN_SALJU untuk mengganti bulannya, atau kosongkan [] untuk mematikan. */
const BULAN_SALJU = [12]; // 12 = Desember

(function () {
  let bulan;
  try { bulan = +new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jakarta", month: "numeric" }).format(new Date()) }
  catch (e) { bulan = new Date().getMonth() + 1 }
  if (!BULAN_SALJU.includes(bulan)) return;
  document.documentElement.classList.add("musim-salju");

  const tenang = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");
  const cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");

  /* ---- Gambar kristal salju (6 lengan bercabang) sekali, dipakai ulang ---- */
  const UK = 96; // ukuran sprite (px)
  function kristal(varian) {
    const c = document.createElement("canvas"); c.width = c.height = UK;
    const g = c.getContext("2d"), R = UK * 0.44;
    g.translate(UK / 2, UK / 2); g.lineCap = "round"; g.lineJoin = "round";
    const cabang = [
      [[0.32, 0.22], [0.55, 0.28], [0.76, 0.2]],
      [[0.38, 0.3], [0.66, 0.24], [0.86, 0.12]],
      [[0.28, 0.16], [0.48, 0.3], [0.68, 0.26], [0.85, 0.14]]
    ][varian % 3];
    const lengan = () => {
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -R);
      for (const [pos, pj] of cabang) {
        const y = -R * pos, l = R * pj;
        g.moveTo(0, y); g.lineTo(-l * 0.87, y - l * 0.5);
        g.moveTo(0, y); g.lineTo(l * 0.87, y - l * 0.5);
      }
      g.stroke();
      if (varian === 1) { g.beginPath(); g.moveTo(0, -R * 0.92); g.lineTo(-R * 0.07, -R * 0.82); g.lineTo(0, -R * 0.72); g.lineTo(R * 0.07, -R * 0.82); g.closePath(); g.stroke() }
    };
    const lapis = (lebar, warna, blur) => {
      g.save(); g.lineWidth = lebar; g.strokeStyle = warna; g.shadowColor = "rgba(186,230,253,.9)"; g.shadowBlur = blur;
      for (let i = 0; i < 6; i++) { lengan(); g.rotate(Math.PI / 3) }
      g.beginPath();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2, r = R * 0.14; i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r) }
      g.closePath(); g.stroke(); g.restore();
    };
    lapis(UK * 0.05, "rgba(224,242,254,.55)", UK * 0.08);   // kilau es
    lapis(UK * 0.022, "rgba(255,255,255,.98)", 0);           // garis kristal
    return c;
  }
  const SPRITE = [0, 1, 2].map(kristal);

  let W, H, dpr, flakes = [], jalan = null;
  function buat(awal) {
    const s = 9 + Math.pow(Math.random(), 1.6) * 24;        // banyak kecil, sedikit besar
    return { x: Math.random() * W, y: awal ? Math.random() * H : -s, s, vy: 0.3 + s * 0.025, ayun: Math.random() * 6.28, va: 0.006 + Math.random() * 0.01, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.012, o: 0.65 + Math.random() * 0.35, sp: SPRITE[(Math.random() * 3) | 0] };
  }
  function ukur() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    const n = Math.round(Math.min(70, Math.max(26, W * H / 20000)));
    while (flakes.length < n) flakes.push(buat(true));
    flakes.length = n;
  }
  function gambar(gerak) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    for (const f of flakes) {
      if (gerak) {
        f.ayun += f.va; f.y += f.vy; f.x += Math.sin(f.ayun) * 0.4; f.rot += f.vr;
        if (f.y > H + f.s) Object.assign(f, buat(false));
        if (f.x < -f.s) f.x = W + f.s; else if (f.x > W + f.s) f.x = -f.s;
      }
      const k = dpr * f.s / UK;
      ctx.setTransform(Math.cos(f.rot) * k, Math.sin(f.rot) * k, -Math.sin(f.rot) * k, Math.cos(f.rot) * k, f.x * dpr, f.y * dpr);
      ctx.globalAlpha = f.o; ctx.drawImage(f.sp, -UK / 2, -UK / 2);
    }
    ctx.globalAlpha = 1;
  }
  function loop() { gambar(true); jalan = requestAnimationFrame(loop) }
  function mulai() { cancelAnimationFrame(jalan); if (tenang && tenang.matches) gambar(false); else loop() }

  ukur(); mulai();
  addEventListener("resize", () => { ukur(); if (tenang && tenang.matches) gambar(false) });
  if (tenang && tenang.addEventListener) tenang.addEventListener("change", mulai);
})();
