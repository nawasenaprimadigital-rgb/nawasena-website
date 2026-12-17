/* Efek salju turun — otomatis hanya di bulan yang dipilih (waktu WIB).
   Ubah BULAN_SALJU untuk mengganti bulannya, atau kosongkan [] untuk mematikan. */
const BULAN_SALJU = [12]; // 12 = Desember

(function () {
  let bulan;
  try { bulan = +new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jakarta", month: "numeric" }).format(new Date()) }
  catch (e) { bulan = new Date().getMonth() + 1 }
  if (!BULAN_SALJU.includes(bulan)) return;

  const tenang = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");
  const cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  let W, H, dpr, flakes = [], jalan = null;

  function ukur() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(120, Math.max(45, W * H / 11000)));
    while (flakes.length < n) flakes.push(buat(true));
    flakes.length = n;
  }
  function buat(awal) {
    const r = 2 + Math.random() * 3.4;
    return { x: Math.random() * W, y: awal ? Math.random() * H : -10, r, vy: 0.4 + r * 0.2, ayun: Math.random() * 6.28, va: 0.008 + Math.random() * 0.012, o: 0.7 + Math.random() * 0.3 };
  }
  function gambar(gerak) {
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      if (gerak) {
        f.ayun += f.va; f.y += f.vy; f.x += Math.sin(f.ayun) * 0.45;
        if (f.y > H + 6) Object.assign(f, buat(false));
        if (f.x < -6) f.x = W + 6; else if (f.x > W + 6) f.x = -6;
      }
      ctx.shadowColor = "rgba(13,37,99,.25)"; ctx.shadowBlur = 4;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fillStyle = `rgba(255,255,255,${f.o})`; ctx.fill();
      ctx.lineWidth = 0.8; ctx.strokeStyle = `rgba(13,37,99,${f.o * 0.3})`; ctx.stroke();
    }
  }
  function loop() { gambar(true); jalan = requestAnimationFrame(loop) }
  function mulai() { cancelAnimationFrame(jalan); if (tenang && tenang.matches) gambar(false); else loop() }

  ukur(); mulai();
  addEventListener("resize", () => { ukur(); if (tenang && tenang.matches) gambar(false) });
  if (tenang && tenang.addEventListener) tenang.addEventListener("change", mulai);
})();
