const NAMA_MUSEUM = "Voyage 26";
let lenis = null;

const KENANGAN = [
  { judul:"Main", tanggal:"2026-08-17", tempat:"Lapangan Barbis", kategori:"Sehari-hari",   foto:"kenangan/01.jpg", cerita:"Kami tiba terlambat, tapi langitnya menunggu." },
  { judul:"Tahap 2",         tanggal:"2025-11-25", tempat:"SMAN 2 Tambun Selatan", kategori:"Acara", foto:"kenangan/02.jpg", cerita:"Awal perjalanan kita." },
  { judul:"Penyematan Pin",   tanggal:"2026-04-25", tempat:"SMAN 2 Tambun Selatan", kategori:"Acara", foto:"kenangan/03.jpg", cerita:"First step." },
  { judul:"Penyematan Blazzer",         tanggal:"2026-06-16", tempat:"SMAN 2 Tambun Selatan", kategori:"Acara", foto:"kenangan/04.jpg", cerita:"Capek, tapi bikin kangen." },
];

const T = (nama,kata,foto,judul,artis,file,alasan,sampul="") => ({ nama, kata, foto, lagu:{ judul, artis, file, alasan, sampul } });
const TEMAN = [
  T("Adha Muflih Dendimas","Ketua Osis","foto/01.jpg","From The Start","Laufey","lagu/01.aac","Alasan memilih lagu ini."),
  T("Annisa Salsa Billa","Wakil Ketua OSIS","foto/02.jpg","Judul lagu 2","Nama artis","lagu/02.mp3","Alasan memilih lagu ini."),
  T("Habib Al Faridzi","Sekretaris 1","foto/03.jpg","Judul lagu 3","Nama artis","lagu/03.mp3","Alasan memilih lagu ini."),
  T("Tania Rahma Ginanjar","Sekretaris 2","foto/04.jpg","Judul lagu 4","Nama artis","lagu/04.mp3","Alasan memilih lagu ini."),
  T("M. Najwan Putra Gumelar","Bendahara 1","foto/05.jpg","Judul lagu 5","Nama artis","lagu/05.mp3","Alasan memilih lagu ini."),
  T("Maria Joshevine Angel Paulus","Bendahara 2","foto/06.jpg","Heaven","Bryan Adams","lagu/06.aac","Alasan memilih lagu ini."),
  T("Rachmadhania Mentari Putri","Koor Sekbid 1","foto/07.jpg","Judul lagu 7","Nama artis","lagu/07.mp3","Alasan memilih lagu ini."),
  T("Fayyadh Abdul Basith","Anggota Sekbid 1","foto/08.jpg","Judul lagu 8","Nama artis","lagu/08.mp3","Alasan memilih lagu ini."),
  T("M. Rafif Ramadhan Putra Prasetio","Koor Sekbid 2","foto/09.jpg","Judul lagu 9","Nama artis","lagu/09.mp3","Alasan memilih lagu ini."),
  T("Inayah Dwi Ramadhani","Anggota Sekbid 2","foto/10.jpg","Judul lagu 10","Nama artis","lagu/10.mp3","Alasan memilih lagu ini."),
  T("Pity Fellow Surwa","Koor Sekbid 3","foto/11.jpg","Hanya Untukmu","Ten2Five","lagu/11.mp3","Alasan memilih lagu ini."),
  T("Luthfi Falah","Anggota Sekbid 3","foto/12.jpg","Judul lagu 12","Nama artis","lagu/12.mp3","Alasan memilih lagu ini."),
  T("Verlita Makayla Salim","Koor Sekbid 4","foto/13.jpg","Judul lagu 13","Nama artis","lagu/13.mp3","Alasan memilih lagu ini."),
  T("Ganapatih Arradjuna Keanu Alvaro","Anggota Sekbid 4","foto/14.jpg","Judul lagu 14","Nama artis","lagu/14.mp3","Alasan memilih lagu ini."),
  T("Yusuf Muhammad Rafa","Koor Sekbid 5","foto/15.jpg","Judul lagu 15","Nama artis","lagu/15.mp3","Alasan memilih lagu ini."),
  T("Deans Noer Fauzi","Anggota Sekbid 5","foto/16.jpg","Judul lagu 16","Nama artis","lagu/16.mp3","Alasan memilih lagu ini."),
  T("Keshia Azka Zafirah","Koor Sekbid 6","foto/17.jpg","Judul lagu 17","Nama artis","lagu/17.mp3","Alasan memilih lagu ini."),
  T("Anisa Alfiana","Anggota Sekbid 6","foto/18.jpg","Judul lagu 18","Nama artis","lagu/18.mp3","Alasan memilih lagu ini."),
  T("Nimas Sekar Ayu","Koor Sekbid 7","foto/19.jpg","Judul lagu 19","Nama artis","lagu/19.mp3","Alasan memilih lagu ini."),
  T("Muhammad Akhsay","Anggota Sekbid 7","foto/20.jpg","Judul lagu 20","Nama artis","lagu/20.mp3","Alasan memilih lagu ini."),
  T("Zafina Suci Aryani","Koor Sekbid 8","foto/21.jpg","Judul lagu 21","Nama artis","lagu/21.mp3","Alasan memilih lagu ini."),
  T("Gemail Khairul Tsaqib","Anggota Sekbid 8","foto/22.jpg","Judul lagu 22","Nama artis","lagu/22.mp3","Alasan memilih lagu ini."),
  T("Rahma Khairunnisa","Koor Sekbid 9","foto/23.jpg","Judul lagu 23","Nama artis","lagu/23.mp3","Alasan memilih lagu ini."),
  T("Ananda Zaki Irawan","Anggota Sekbid 9","foto/24.jpg","Judul lagu 24","Nama artis","lagu/24.mp3","Alasan memilih lagu ini."),
  T("Danah Dzakira Maharani","Koor Sekbid 10","foto/25.jpg","Judul lagu 25","Nama artis","lagu/25.mp3","Alasan memilih lagu ini."),
  T("Muhammad Zaid Hanif Albani","Anggota Sekbid 10","foto/26.jpg","Judul lagu 26","Nama artis","lagu/26.mp3","Alasan memilih lagu ini.")
];
/* ============================================================ */

const WARNA = ["#6ec1f5","#2ec4b6","#ffd23f","#ff6b5e","#a8d8f0"];
const BULAN = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const $ = id => document.getElementById(id);

const tglIndo = t => { const [y,m,d] = t.split("-").map(Number); return `${d} ${BULAN[m-1]} ${y}`; };

// Gambar sementara berupa kotak warna dengan judul
function placeholder(judul, i, rasio){
  const w = 600, h = Math.round(w * rasio), c = WARNA[i % WARNA.length];
  const teks = judul.length > 26 ? judul.slice(0,25) + "…" : judul;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="100%" height="100%" fill="${c}"/>
    <circle cx="${w*0.78}" cy="${h*0.26}" r="${w*0.09}" fill="#fff" opacity=".55"/>
    <text x="50%" y="${h-28}" text-anchor="middle" font-family="sans-serif" font-size="26" fill="#1f2a44">${teks.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const RASIO = [1.25, 0.8, 1, 1.3, 0.9, 1.15, 0.85, 1.1];

// Urutkan dari terbaru dan siapkan gambar
function siapkan(){
  KENANGAN.sort((a,b) => b.tanggal.localeCompare(a.tanggal));
  KENANGAN.forEach((k,i) => { const r = RASIO[i % RASIO.length]; k.fallback = placeholder(k.judul, i, r); k.src = k.foto || k.fallback; });
}
siapkan();

/* Filter + galeri */
let aktif = "Semua", daftar = KENANGAN.slice(), posisi = 0;
let kategori = [];
function hitungKategori(){
  kategori = ["Semua", ...new Set(KENANGAN.map(k => k.kategori))];
  if(!kategori.includes(aktif)) aktif = "Semua";
}
hitungKategori();

function buatFilter(){
  $("filter").innerHTML = "";
  kategori.forEach(n => {
    const b = document.createElement("button");
    b.textContent = n; b.type = "button";
    b.setAttribute("aria-pressed", n === aktif);
    b.onclick = () => { aktif = n; buatFilter(); buatGaleri(); };
    $("filter").appendChild(b);
  });
}
function buatGaleri(){
  daftar = aktif === "Semua" ? KENANGAN.slice() : KENANGAN.filter(k => k.kategori === aktif);
  const rak = $("rak"); rak.innerHTML = "";
  if(!daftar.length){ rak.innerHTML = '<p class="kosong">Belum ada foto di kategori ini.</p>'; return; }
  daftar.forEach((k,i) => {
    const b = document.createElement("button");
    b.className = "karya"; b.type = "button";
    b.setAttribute("aria-label", `Buka foto: ${k.judul}`);
    b.innerHTML = `<div class="foto"><img loading="lazy" alt=""></div>
      <div class="label"><b></b><small></small></div>`;
    const img = b.querySelector("img");
    img.src = k.src; img.alt = k.judul;
    img.onerror = () => { img.onerror = null; img.src = k.fallback; };
    b.querySelector("b").textContent = k.judul;
    b.querySelector("small").textContent = `${tglIndo(k.tanggal)} · ${k.tempat}`;
    b.onclick = () => bukaLb(i);
    rak.appendChild(b);
  });
  pasangKartu(".karya");
}

/* Lightbox */
const lb = $("lb"); let pemicu = null;
function isiLb(){
  const k = daftar[posisi], img = $("lbImg");
  img.onerror = () => { img.onerror = null; img.src = k.fallback; };
  img.src = k.src; img.alt = k.judul;
  $("lbJudul").textContent = k.judul;
  $("lbInfo").textContent = `${tglIndo(k.tanggal)} · ${k.tempat}`;
  $("lbCerita").textContent = k.cerita || "";
}
function bukaLb(i){ pemicu = document.activeElement; posisi = i; isiLb(); lb.classList.add("buka"); document.body.style.overflow = "hidden"; if(lenis) lenis.stop(); $("lbTutup").focus(); }
function tutupLb(){ lb.classList.remove("buka"); document.body.style.overflow = ""; if(lenis) lenis.start(); if(pemicu) pemicu.focus(); }
function geser(n){ posisi = (posisi + n + daftar.length) % daftar.length; isiLb(); }
$("lbTutup").onclick = tutupLb;
$("lbSebelum").onclick = () => geser(-1);
$("lbSesudah").onclick = () => geser(1);
lb.addEventListener("click", e => { if(e.target === lb) tutupLb(); });
document.addEventListener("keydown", e => {
  if(!lb.classList.contains("buka")) return;
  if(e.key === "Escape") tutupLb();
  if(e.key === "ArrowLeft") geser(-1);
  if(e.key === "ArrowRight") geser(1);
});
let sentuhX = null;
lb.addEventListener("touchstart", e => { sentuhX = e.touches[0].clientX; }, {passive:true});
lb.addEventListener("touchend", e => {
  if(sentuhX === null) return;
  const d = e.changedTouches[0].clientX - sentuhX;
  if(Math.abs(d) > 50) geser(d < 0 ? 1 : -1);
  sentuhX = null;
});

/* Linimasa */
function buatLinimasa(){
  $("linimasaList").innerHTML = "";
  KENANGAN.forEach((k,i) => {
    const li = document.createElement("li");
    li.style.setProperty("--warna", WARNA[i % WARNA.length]);
    li.innerHTML = "<h3></h3><div class='tgl'></div><p></p>";
    li.querySelector("h3").textContent = k.judul;
    li.querySelector(".tgl").textContent = `${tglIndo(k.tanggal)} · ${k.tempat}`;
    li.querySelector("p").textContent = k.cerita || "";
    $("linimasaList").appendChild(li);
  });
}
buatLinimasa();

/* Armada: tiap orang satu kapal */
const LAMBUNG = ["#ffd23f","#ff9a8b","#7fe0d4","#b9a8ff","#ffc08a"];
const no = i => String(i + 1).padStart(2,"0");
TEMAN.forEach((t,i) => {
  const f = document.createElement("figure");
  f.className = "kapal";
  f.style.setProperty("--warna", LAMBUNG[i % LAMBUNG.length]);
  f.innerHTML = "<div class='tiang'></div><div class='layar'></div><div class='lambung'><b></b><span></span></div><div class='ombak'></div>";
  const layar = f.querySelector(".layar");
  layar.textContent = no(i);
  if(t.foto){
    const im = new Image();
    im.alt = "Foto " + t.nama;
    im.onload = () => { layar.textContent = ""; layar.appendChild(im); };
    im.src = t.foto;
  }
  f.querySelector("b").textContent = t.nama;
  f.querySelector("span").textContent = t.kata;
  $("teman").appendChild(f);
});

/* Lagu favorit: sampul bergaya coverflow + pemutar */
const SAMPUL = [["#ffd23f","#ff6b5e"],["#6ec1f5","#1f78c8"],["#2ec4b6","#0f6f86"],["#c9b8ff","#5b6fd6"],["#ffb38a","#e8505b"]];
function sampulSVG(i){
  const [a,b] = SAMPUL[i % SAMPUL.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="150" cy="52" r="20" fill="#fff" opacity=".6"/><path d="M96 40v68H60z" fill="#fff"/><path d="M104 52v56h34z" fill="#fff" opacity=".85"/><path d="M52 114h96l-14 18H66z" fill="#0b2a4a"/><path d="M0 138c25-12 50-12 75 0s50 12 75 0 35-8 50-3v65H0z" fill="#0b2a4a" opacity=".55"/><path d="M0 160c25-10 50-10 75 0s50 10 75 0 35-6 50-2v42H0z" fill="#0b2a4a"/><text x="14" y="30" font-family="sans-serif" font-size="16" font-weight="700" fill="#0b2a4a">${no(i)}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
// Sampul lagu: pakai gambar sendiri bila diisi, kalau tidak (atau gagal dimuat) pakai gambar kapal otomatis
function pasangSampul(img, i){
  img.onerror = () => { img.onerror = null; img.src = sampulSVG(i); };
  img.src = TEMAN[i].lagu.sampul || sampulSVG(i);
}
const audio = new Audio(); audio.preload = "none";
let terpilih = 0, sumber = null;
const alur = $("alur"), panel = $("panelPilih"), item = [], butir = [];
const waktu = s => { s = Math.floor(s || 0); return Math.floor(s/60) + ":" + String(s % 60).padStart(2,"0"); };

TEMAN.forEach((t,i) => {
  const b = document.createElement("button");
  b.className = "sampul-item"; b.type = "button";
  b.setAttribute("aria-label", `${t.lagu.judul}, pilihan ${t.nama}`);
  const im = new Image(); im.alt = ""; pasangSampul(im, i); b.appendChild(im);
  b.onclick = () => i === terpilih ? toggle() : pilih(i);
  alur.appendChild(b); item.push(b);

  const d = document.createElement("button");
  d.className = "butir"; d.type = "button";
  d.innerHTML = "<img alt=''><b></b><small></small>";
  pasangSampul(d.querySelector("img"), i);
  d.querySelector("b").textContent = t.lagu.judul;
  d.querySelector("small").textContent = t.nama;
  d.onclick = () => pilih(i, true);
  $("daftarPutar").appendChild(d); butir.push(d);
});

function tata(){
  const u = item[0].offsetWidth, jarak = u * .62;
  item.forEach((b,i) => {
    const d = i - terpilih, ad = Math.abs(d), s = Math.sign(d);
    if(ad > 3){ b.style.opacity = 0; b.style.pointerEvents = "none"; b.style.transform = `translate(-50%,-50%) translateX(${s*3*jarak}px) scale(.5)`; return; }
    b.style.pointerEvents = "";
    b.style.opacity = ad === 0 ? 1 : Math.max(.3, .8 - ad * .2);
    b.style.zIndex = 10 - ad;
    b.style.transform = `translate(-50%,-50%) translateX(${d*jarak + s*(ad ? u*.2 : 0)}px) scale(${ad === 0 ? 1.18 : 1 - ad*.1}) rotateY(${-s*Math.min(ad,1)*28}deg)`;
    b.setAttribute("aria-current", ad === 0);
  });
}
function perbarui(){
  const t = TEMAN[terpilih], L = t.lagu;
  tata();
  pasangSampul($("pSampul"), terpilih);
  $("pJudul").textContent = L.judul;
  $("pArtis").textContent = L.artis;
  $("pOleh").textContent = "Pilihan " + t.nama;
  $("pAlasan").textContent = L.alasan || "";
  $("pCatatan").textContent = "";
  $("pRange").value = 0; $("pWaktu").textContent = "0:00";
  panel.style.setProperty("--warna", SAMPUL[terpilih % SAMPUL.length][0]);
  butir.forEach((d,i) => d.classList.toggle("aktif", i === terpilih));
  $("laguSebelum").disabled = terpilih === 0;
  $("laguSesudah").disabled = terpilih === TEMAN.length - 1;
}
function pilih(i, putar){
  i = Math.max(0, Math.min(TEMAN.length - 1, i));
  if(i !== terpilih){ audio.pause(); terpilih = i; sumber = null; perbarui(); }
  if(putar) setel();
}
function setel(){
  const L = TEMAN[terpilih].lagu;
  $("pCatatan").textContent = "";
  if(!L.file){ $("pCatatan").textContent = "Belum ada file lagu. Isi di script.js."; return; }
  if(sumber !== L.file){ audio.src = L.file; sumber = L.file; }
  audio.play().catch(() => {});
}
function toggle(){ audio.paused ? setel() : audio.pause(); }

audio.onplay = () => { panel.classList.add("diputar"); $("pTombol").innerHTML = "&#10074;&#10074;"; $("pTombol").setAttribute("aria-label","Jeda lagu"); };
audio.onpause = audio.onended = () => { panel.classList.remove("diputar"); $("pTombol").innerHTML = "&#9654;"; $("pTombol").setAttribute("aria-label","Putar lagu"); };
audio.ontimeupdate = () => { if(audio.duration){ $("pRange").value = audio.currentTime / audio.duration * 100; $("pWaktu").textContent = waktu(audio.currentTime); } };
audio.onerror = () => { $("pCatatan").textContent = "File lagu tidak ditemukan: " + TEMAN[terpilih].lagu.file; };
$("pTombol").onclick = toggle;
$("pRange").oninput = () => { if(audio.duration) audio.currentTime = $("pRange").value / 100 * audio.duration; };
$("laguSebelum").onclick = () => pilih(terpilih - 1);
$("laguSesudah").onclick = () => pilih(terpilih + 1);
alur.addEventListener("keydown", e => { if(e.key === "ArrowLeft") pilih(terpilih - 1); if(e.key === "ArrowRight") pilih(terpilih + 1); });
let geserX = null;
alur.addEventListener("touchstart", e => { geserX = e.touches[0].clientX; }, { passive:true });
alur.addEventListener("touchend", e => {
  if(geserX === null) return;
  const d = e.changedTouches[0].clientX - geserX;
  if(Math.abs(d) > 40) pilih(terpilih + (d < 0 ? 1 : -1));
  geserX = null;
});
window.addEventListener("resize", tata);
perbarui();

/* Menu ponsel */
const burger = $("burger"), menu = $("menu");
burger.onclick = () => { const b = menu.classList.toggle("buka"); burger.setAttribute("aria-expanded", b); };
menu.addEventListener("click", e => { if(e.target.tagName === "A"){ menu.classList.remove("buka"); burger.setAttribute("aria-expanded","false"); } });

buatFilter(); buatGaleri();

/* Animasi judul: GSAP + ScrollTrigger (judul muncul satu per satu) */
(function(){
  if(!window.gsap || !window.ScrollTrigger) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);

  // Pecah judul jadi huruf; teks asli tetap terbaca oleh pembaca layar
  function pecah(el){
    const teks = el.textContent.trim();
    el.setAttribute("aria-label", teks);
    el.textContent = "";
    const huruf = [];
    const kata = teks.split(" ");
    kata.forEach((k,i) => {
      const w = document.createElement("span");
      w.className = "kata"; w.setAttribute("aria-hidden","true");
      [...k].forEach(ch => {
        const sp = document.createElement("span");
        sp.className = "huruf"; sp.textContent = ch;
        w.appendChild(sp); huruf.push(sp);
      });
      el.appendChild(w);
      if(i < kata.length - 1) el.appendChild(document.createTextNode(" "));
    });
    return huruf;
  }

  // Beranda: judul, kalimat, tombol muncul berurutan
  const hh = pecah(document.querySelector(".hero h1"));
  gsap.timeline({ defaults:{ ease:"power3.out" } })
    .from(hh, { yPercent:110, autoAlpha:0, duration:.6, stagger:.07 })
    .from(".hero p", { y:16, autoAlpha:0, duration:.5 }, "-=.2")
    .from(".hero .tombol", { y:16, autoAlpha:0, duration:.5 }, "-=.25");

  // Judul tiap bagian muncul saat di-scroll
  gsap.utils.toArray(".judul-bagian").forEach(el => {
    const sub = el.nextElementSibling && el.nextElementSibling.classList.contains("sub") ? el.nextElementSibling : null;
    const hs = pecah(el);
    const tl = gsap.timeline({ scrollTrigger:{ trigger:el, start:"top 85%", once:true } });
    tl.from(hs, { yPercent:110, autoAlpha:0, duration:.55, ease:"power3.out", stagger:.06 });
    if(sub) tl.from(sub, { y:14, autoAlpha:0, duration:.45, ease:"power3.out" }, "-=.2");
  });
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();

/* Motion: animasi masuk dan hover pada kartu */
function pasangKartu(selector, opsi = {}){
  const M = window.Motion;
  if(!M || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { animate, inView, hover } = M;
  const els = [...document.querySelectorAll(selector)];
  if(!els.length) return;
  const T = (y = 0, r = 0, s = 1) => `translateY(${y}px) rotate(${r}deg) scale(${s})`;
  if(opsi.masuk !== false){
    els.forEach(e => { e.style.opacity = 0; e.style.transform = T(28, 0, .98); });
    let antre = [], timer = null;
    inView(els, el => {
      antre.push(el); clearTimeout(timer);
      timer = setTimeout(() => {
        antre.forEach((e,k) => animate(e, { opacity:[0,1], transform:[T(28,0,.98), T()] }, { duration:.6, delay:k*.07, ease:[.2,.7,.2,1] }));
        antre = [];
      }, 30);
    }, { margin:"0px 0px -8% 0px" });
  }
  if(opsi.hover !== false){
    const naik = selector === ".kapal" ? [-8,-1.5,1] : [-6,0,1.02];
    hover(els, el => {
      animate(el, { transform:T(...naik) }, { duration:.25, ease:"easeOut" });
      return () => animate(el, { transform:T() }, { duration:.35, ease:"easeOut" });
    });
  }
}
pasangKartu(".linimasa li");
pasangKartu(".kapal");
pasangKartu(".kaca", { hover:false });
pasangKartu(".butir", { masuk:false });

/* Lenis: gulir halus */
(function(){
  if(!window.Lenis || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  lenis = new Lenis({ duration:1.1, smoothWheel:true });
  if(window.gsap && window.ScrollTrigger){
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href"), el = id.length > 1 ? document.querySelector(id) : null;
    if(!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset:-90 });
  }));
})();

/* Menu aktif sesuai bagian yang terlihat */
const tautan = [...document.querySelectorAll("nav a")];
const pengamat = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting) tautan.forEach(a => a.classList.toggle("aktif", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin:"-45% 0px -50% 0px" });
["beranda","galeri","linimasa","lagu","tentang","pesan"].forEach(id => { const s = document.getElementById(id); if(s) pengamat.observe(s); });

/* ===== Kenangan dan pesan dari pengunjung ===== */
const KONFIG = window.KONFIG_MUSEUM || {};
const db = (KONFIG.SUPABASE_URL && KONFIG.SUPABASE_KEY && window.supabase)
  ? window.supabase.createClient(KONFIG.SUPABASE_URL, KONFIG.SUPABASE_KEY) : null;
const AWAL = KENANGAN.slice();
const baca = k => { try{ return JSON.parse(localStorage.getItem("museum26:" + k)) || []; }catch(e){ return []; } };
const simpan = (k,v) => localStorage.setItem("museum26:" + k, JSON.stringify(v));
const buatId = () => Date.now().toString(36) + Math.random().toString(36).slice(2,8);
const tglLengkap = iso => { const d = new Date(iso); return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`; };
const dgnPengirim = (cerita, nama) => cerita + (cerita ? " " : "") + "(oleh " + nama + ")";
const jeda = () => Date.now() - (+localStorage.getItem("museum26:terakhir") || 0) < 15000;
const catatKirim = () => localStorage.setItem("museum26:terakhir", Date.now());

async function perkecil(file, maks, mutu){
  const bmp = await createImageBitmap(file);
  const skala = Math.min(1, maks / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * skala); c.height = Math.round(bmp.height * skala);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, gagal) => c.toBlob(b => b ? ok(b) : gagal(new Error("gagal")), "image/jpeg", mutu));
}
const keDataURL = blob => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); });

function muatUlang(){ siapkan(); hitungKategori(); buatFilter(); buatGaleri(); buatLinimasa(); pasangKartu(".linimasa li"); }

function buatPesan(list){
  const w = $("daftarPesan"); w.innerHTML = "";
  if(!list.length){ w.innerHTML = '<p class="kosong">Belum ada pesan. Jadilah yang pertama.</p>'; return; }
  list.forEach((p,i) => {
    const a = document.createElement("article");
    a.className = "pesan-kartu";
    a.style.setProperty("--warna", WARNA[i % WARNA.length]);
    a.innerHTML = "<p></p><div class='pengirim'><b></b><small></small></div>";
    a.querySelector("p").textContent = p.isi;
    a.querySelector("b").textContent = p.nama;
    a.querySelector("small").textContent = p.dibuat ? tglLengkap(p.dibuat) : "";
    w.appendChild(a);
  });
  pasangKartu(".pesan-kartu");
}

async function muatData(){
  let kenangan = [], pesan = [];
  try{
    if(db){
      const [k, p] = await Promise.all([
        db.from("kenangan").select("*").order("dibuat", { ascending:false }),
        db.from("pesan").select("*").order("dibuat", { ascending:false }).limit(100)
      ]);
      if(k.error || p.error) throw (k.error || p.error);
      kenangan = k.data.map(r => ({
        judul:r.judul, tanggal:r.tanggal, tempat:r.tempat, kategori:r.kategori,
        cerita:dgnPengirim(r.cerita, r.pengirim),
        foto: r.foto_path ? db.storage.from("kenangan").getPublicUrl(r.foto_path).data.publicUrl : ""
      }));
      pesan = p.data;
    } else { kenangan = baca("kenangan"); pesan = baca("pesan"); }
  }catch(e){ console.error(e); $("statusPesan").textContent = "Data tambahan belum bisa dimuat."; }
  if(kenangan.length){ KENANGAN.length = 0; KENANGAN.push(...AWAL, ...kenangan); muatUlang(); }
  buatPesan(pesan);
}

const dlg = $("dlgKenangan"), fk = $("formKenangan"), fp = $("formPesan");
$("tambahKenangan").onclick = () => {
  fk.elements.tanggal.value = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0,10);
  $("statusKenangan").textContent = "";
  dlg.showModal(); if(lenis) lenis.stop();
};
$("batalKenangan").onclick = () => dlg.close();
dlg.addEventListener("close", () => { if(lenis) lenis.start(); });

fk.onsubmit = async e => {
  e.preventDefault();
  const st = $("statusKenangan"), tb = $("kirimKenangan");
  if(fk.elements.situs.value) return;
  if(jeda()){ st.textContent = "Tunggu sebentar sebelum mengirim lagi."; return; }
  tb.disabled = true; st.textContent = "Mengirim…";
  try{
    const f = fk.elements.foto.files[0];
    const d = { judul:fk.elements.judul.value.trim(), tanggal:fk.elements.tanggal.value, tempat:fk.elements.tempat.value.trim(),
      kategori:fk.elements.kategori.value, cerita:fk.elements.cerita.value.trim(), pengirim:fk.elements.pengirim.value.trim() };
    if(db){
      let path = null;
      if(f){
        const blob = await perkecil(f, 1400, .82);
        path = buatId() + ".jpg";
        const u = await db.storage.from("kenangan").upload(path, blob, { contentType:"image/jpeg" });
        if(u.error) throw u.error;
      }
      const r = await db.from("kenangan").insert({ ...d, foto_path:path });
      if(r.error) throw r.error;
      st.textContent = KONFIG.LANGSUNG_TAMPIL ? "Terkirim! Kenangan sudah ditambahkan." : "Terkirim! Kenanganmu muncul setelah disetujui pemilik museum.";
    } else {
      const lokal = baca("kenangan");
      lokal.push({ judul:d.judul, tanggal:d.tanggal, tempat:d.tempat, kategori:d.kategori,
        cerita:dgnPengirim(d.cerita, d.pengirim), foto: f ? await keDataURL(await perkecil(f, 900, .7)) : "" });
      simpan("kenangan", lokal);
      st.textContent = "Tersimpan di perangkat ini (mode percobaan).";
    }
    catatKirim(); fk.reset(); await muatData();
    setTimeout(() => dlg.close(), 1400);
  }catch(err){
    console.error(err);
    st.textContent = err && err.name === "QuotaExceededError" ? "Penyimpanan perangkat penuh." : "Gagal mengirim. Periksa koneksi atau coba foto lain (JPG atau PNG).";
  }
  tb.disabled = false;
};

fp.elements.isi.addEventListener("input", () => { $("hitung").textContent = fp.elements.isi.value.length + "/200"; });
fp.onsubmit = async e => {
  e.preventDefault();
  const st = $("statusPesan"), tb = $("kirimPesan");
  if(fp.elements.situs.value) return;
  if(jeda()){ st.textContent = "Tunggu sebentar sebelum mengirim lagi."; return; }
  const nama = fp.elements.nama.value.trim(), isi = fp.elements.isi.value.trim();
  tb.disabled = true; st.textContent = "Mengirim…";
  try{
    if(db){
      const r = await db.from("pesan").insert({ nama, isi });
      if(r.error) throw r.error;
      st.textContent = KONFIG.LANGSUNG_TAMPIL ? "Terkirim!" : "Terkirim! Pesanmu muncul setelah disetujui.";
    } else {
      const l = baca("pesan");
      l.unshift({ nama, isi, dibuat:new Date().toISOString() });
      simpan("pesan", l);
      st.textContent = "Tersimpan di perangkat ini (mode percobaan).";
    }
    catatKirim(); fp.reset(); $("hitung").textContent = "0/200";
    const msg = st.textContent; await muatData(); st.textContent = msg;
  }catch(err){ console.error(err); st.textContent = "Gagal mengirim. Coba lagi sebentar lagi."; }
  tb.disabled = false;
};

muatData();

(function(){
  const header = document.querySelector("header"), pil = header.querySelector(".pil"), logo = pil.querySelector(".logo");
  // Bungkus teks logo dan buat label bagian aktif, jadi index.html tidak perlu diubah
  if(!logo.querySelector(".nama")){
    const nama = document.createElement("span");
    nama.className = "nama"; nama.textContent = logo.textContent.trim();
    [...logo.childNodes].filter(n => n.nodeType === 3).forEach(n => n.remove());
    logo.appendChild(nama);
  }
  let konteks = document.getElementById("konteks");
  if(!konteks){
    konteks = document.createElement("span");
    konteks.id = "konteks"; konteks.className = "konteks"; konteks.setAttribute("aria-hidden", "true");
    konteks.textContent = "Beranda";
    logo.after(konteks);
  }
  const NAMA = { beranda:"Beranda", galeri:"Galeri", linimasa:"Linimasa", lagu:"Lagu", tentang:"Kami", pesan:"Pesan" };
  const pengamat = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting) konteks.textContent = NAMA[e.target.id] || "";
  }), { rootMargin:"-45% 0px -50% 0px" });
  Object.keys(NAMA).forEach(id => { const el = document.getElementById(id); if(el) pengamat.observe(el); });

  let buka = false, timer = null, yBuka = 0;
  const atur = () => header.classList.toggle("buka-pulau", buka);
  const bukaPulau = () => { clearTimeout(timer); buka = true; yBuka = window.scrollY; atur(); };
  const tutupPulau = (tunda = 250) => { clearTimeout(timer); timer = setTimeout(() => { buka = false; atur(); }, tunda); };
  const menuTerbuka = () => document.getElementById("menu").classList.contains("buka");
  function perbarui(){
    const kecil = window.scrollY > 80;
    header.classList.toggle("mengecil", kecil);
    if(!kecil || (buka && Math.abs(window.scrollY - yBuka) > 40 && !menuTerbuka())){ buka = false; atur(); }
  }
  window.addEventListener("scroll", perbarui, { passive:true });
  if(matchMedia("(hover: hover)").matches){
    pil.addEventListener("mouseenter", bukaPulau);
    pil.addEventListener("mouseleave", () => { if(!menuTerbuka()) tutupPulau(); });
  }
  pil.addEventListener("focusin", bukaPulau);
  pil.addEventListener("focusout", e => { if(!pil.contains(e.relatedTarget) && !menuTerbuka()) tutupPulau(100); });
  // Saat mengecil, ketukan pertama hanya membesarkan pil
  pil.addEventListener("click", e => {
    if(header.classList.contains("mengecil") && !buka){ e.preventDefault(); e.stopPropagation(); bukaPulau(); }
  }, true);
  perbarui();
})();
