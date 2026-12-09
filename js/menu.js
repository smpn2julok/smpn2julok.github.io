const tombol = document.querySelector('.tombol-menu');
const menu = document.querySelector('nav ul');

tombol.addEventListener('click', function () {
  menu.classList.toggle('terbuka');
});

const tombolAtas = document.querySelector('.tombol-atas');

window.addEventListener('scroll', function () {
  if (window.scrollY > 300) { tombolAtas.classList.add('tampil'); }
else { tombolAtas.classList.remove('tampil'); }
});

// ===== MUNCUL SAAT DIGULIR =====
const tidakMauGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// cek apakah sebuah elemen adalah grid kartu (namanya diawali "kisi-")
function adalahKisi(el) {
  return Array.from(el.classList).some(function (nama) {
    return nama.indexOf('kisi-') === 0;
  });
}

if (!tidakMauGerak) {
  const pengamatMuncul = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (item) {
      if (item.isIntersecting) {
        item.target.classList.replace('akan-muncul', 'sudah-muncul');
        pengamatMuncul.unobserve(item.target); // cukup muncul sekali
      }
    });
  // threshold 0 = langsung muncul begitu ujung atasnya masuk layar.
  // (dulu 0.15: elemen yang sangat tinggi, misalnya daftar 21 kartu di layar HP,
  //  tidak pernah 15% terlihat sekaligus, jadi tidak pernah muncul)
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });

  const semuaBagian = document.querySelectorAll('main .wadah > *, main [class*="kisi-"] > *, main [data-bergantian] > *');

  semuaBagian.forEach(function (el) {
    // grid dan wadah "bergantian" tidak ikut, cukup isi di dalamnya
    if (adalahKisi(el) || el.hasAttribute('data-bergantian')) return;

    el.classList.add('akan-muncul');

    // kartu di dalam grid (atau wadah "bergantian") muncul bergantian
    if (adalahKisi(el.parentElement) || el.parentElement.hasAttribute('data-bergantian')) {
      const urutan = Array.from(el.parentElement.children).indexOf(el);
      el.style.animationDelay = (urutan % 4) * 0.1 + 's';
    }

    pengamatMuncul.observe(el);
  });
}

// ===== PARALLAX FOTO BESAR DI BERANDA =====
const fotoHero = document.querySelector('.hero-foto');

if (fotoHero && !tidakMauGerak) {
  window.addEventListener('scroll', function () {
    // foto bergerak 30% dari kecepatan guliran, jadi terlihat lebih "jauh"
    fotoHero.style.translate = '0 ' + window.scrollY * 0.3 + 'px';
  });
}

// ===== ANGKA MENGHITUNG NAIK =====
const semuaAngka = document.querySelectorAll('[data-angka]');

const pengamatAngka = new IntersectionObserver(function (daftar) {
  daftar.forEach(function (item) {
    if (!item.isIntersecting) return;

    const el = item.target;
    const tujuan = Number(el.dataset.angka);
    const mulai = Number(el.dataset.mulai || 0);
    const lama = 1600; // 1,6 detik
    const waktuMulai = performance.now();

    function langkah(sekarang) {
      // kemajuan dari 0 sampai 1
      const kemajuan = Math.min((sekarang - waktuMulai) / lama, 1);
      // cepat di awal, melambat di akhir
      const halus = 1 - Math.pow(1 - kemajuan, 3);

      el.textContent = Math.round(mulai + (tujuan - mulai) * halus);

      if (kemajuan < 1) {
        requestAnimationFrame(langkah);
      }
    }

    requestAnimationFrame(langkah);
    pengamatAngka.unobserve(el); // cukup menghitung sekali
  });
}, { threshold: 0.5 });

semuaAngka.forEach(function (el) {
  // yang mematikan animasi: langsung tampilkan angka akhirnya
  if (tidakMauGerak) return;

  el.textContent = el.dataset.mulai || 0;
  pengamatAngka.observe(el);
});

// ===== BUKA-TUTUP HALUS UNTUK SEMUA <details> =====
document.querySelectorAll('details').forEach(function (kotak) {
  const judul = kotak.querySelector('summary');

  judul.addEventListener('click', function (e) {
    if (tidakMauGerak) return;      // biarkan cara bawaan browser
    e.preventDefault();             // jangan langsung buka/tutup
    if (kotak.dataset.sibuk) return; // tunggu animasi sebelumnya selesai
    kotak.dataset.sibuk = 'ya';

    const tinggiAwal = kotak.offsetHeight;
    const mauBuka = !kotak.open;
    let tinggiAkhir;

    if (mauBuka) {
      kotak.open = true;                 // buka dulu supaya isinya bisa diukur
      tinggiAkhir = kotak.scrollHeight;  // tinggi penuh dengan isinya
    } else {
      // tinggi saat tertutup = tinggi judulnya saja (+ garis tepi)
      tinggiAkhir = judul.offsetHeight + (kotak.offsetHeight - kotak.clientHeight);
    }

    kotak.style.overflow = 'hidden';
    const animasi = kotak.animate(
      { height: [tinggiAwal + 'px', tinggiAkhir + 'px'] },
      { duration: 550, easing: 'cubic-bezier(.2, .8, .2, 1)' }
    );

    animasi.onfinish = function () {
      if (!mauBuka) kotak.open = false;  // baru benar-benar ditutup di akhir
      kotak.style.overflow = '';
      delete kotak.dataset.sibuk;
    };
  });
});

// ===== KARTU FASILITAS: KETUK UNTUK MEMBALIK =====
const layarSentuh = window.matchMedia('(hover: none)').matches;

document.querySelectorAll('.kartu-balik').forEach(function (kartu) {
  // HP: ketuk sekali berbalik, ketuk lagi kembali
  kartu.addEventListener('click', function () {
    if (layarSentuh) {
      kartu.classList.toggle('terbalik');
    }
  });

  // keyboard: tombol Enter atau Spasi juga bisa membalik kartu
  kartu.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      kartu.classList.toggle('terbalik');
    }
  });
});