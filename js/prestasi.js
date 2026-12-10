// =====================================================
// PRESTASI.JS
// Semua data prestasi sekarang ada di file data/prestasi.json
// (file itu yang nanti diubah lewat panel admin Pages CMS).
// File ini hanya MEMBACA data lalu MENAMPILKANNYA ke halaman.
// =====================================================

const geraknyaDimatikan = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----- fungsi bantu: membuat elemen dengan kelas & teks -----
function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

// ----- warna lencana sesuai juara -----
function warnaLencana(juara) {
  if (juara === 'Juara I' || juara === 'Juara 1') return 'emas';
  if (juara === 'Juara II' || juara === 'Juara 2') return 'perak';
  return 'perunggu';
}

// ----- nama singkat tingkat lomba (untuk kolom kanan tabel) -----
const singkatanTingkat = {
  'Kecamatan': 'Kec.',
  'Kabupaten': 'Kab.',
  'Provinsi': 'Prov.',
  'Nasional': 'Nas.',
  'Internasional': 'Int.'
};

// ----- nama kategori yang tampil di tabel -----
const namaKategori = {
  'permainan': 'Permainan',
  'lainnya': 'Lainnya',
  'olahraga': 'Olahraga',
  'seni': 'Seni',
  'akademik': 'Akademik',
  'keagamaan': 'Keagamaan',
  'pramuka': 'Pramuka'
};

// =====================================================
// 1. ANGKA DI BANNER (dihitung otomatis dari data)
// =====================================================
function tampilkanAngka(lomba) {
  const jumlah = {
    'angka-juara1': lomba.filter(function (x) { return x.juara === 'Juara 1'; }).length,
    'angka-juara2': lomba.filter(function (x) { return x.juara === 'Juara 2'; }).length,
    'angka-juara3': lomba.filter(function (x) { return x.juara === 'Juara 3'; }).length,
    'angka-total': lomba.length
  };

  Object.keys(jumlah).forEach(function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    const tujuan = jumlah[id];

    if (geraknyaDimatikan) { el.textContent = tujuan; return; }

    // animasi menghitung naik (sama seperti di halaman lain)
    const waktuMulai = performance.now();
    function langkah(sekarang) {
      const kemajuan = Math.min((sekarang - waktuMulai) / 1600, 1);
      const halus = 1 - Math.pow(1 - kemajuan, 3);
      el.textContent = Math.round(tujuan * halus);
      if (kemajuan < 1) requestAnimationFrame(langkah);
    }
    requestAnimationFrame(langkah);
  });
}

// =====================================================
// 2. TABEL "SEMUA PRESTASI" + TOMBOL SARING KATEGORI
// =====================================================
function tampilkanTabel(lomba) {
  const tabel = document.getElementById('tabel-lomba');
  if (!tabel) return;

  lomba.forEach(function (item) {
    const baris = buat('div', 'baris-prestasi');
    baris.dataset.kategori = item.kategori;

    const nama = buat('span');
    nama.appendChild(buat('strong', '', item.lomba));
    nama.appendChild(buat('small', '', item.keterangan || ('Tingkat ' + item.tingkat)));

    const singkat = singkatanTingkat[item.tingkat] || item.tingkat;

    baris.appendChild(buat('span', 'tahun-kecil', item.tahun));
    baris.appendChild(nama);
    baris.appendChild(buat('span', 'bidang-label', namaKategori[item.kategori] || item.kategori));
    baris.appendChild(buat('strong', '', item.juara + ' · ' + singkat));
    tabel.appendChild(baris);
  });

  // tombol saring kategori: dibuat otomatis, hanya kategori yang ada datanya
  const wadahTombol = document.getElementById('saring-kategori');
  if (!wadahTombol) return;

  const urutanKategori = ['akademik', 'olahraga', 'seni', 'keagamaan', 'pramuka', 'permainan', 'lainnya'];
  const adaKategori = [];
  lomba.forEach(function (item) {
    if (adaKategori.indexOf(item.kategori) === -1) adaKategori.push(item.kategori);
  });
  adaKategori.sort(function (a, b) {
    const ia = urutanKategori.indexOf(a), ib = urutanKategori.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  // nama tombol (sedikit lebih panjang dari label di tabel)
  const namaTombol = { 'permainan': 'Lomba Permainan' };

  ['semua'].concat(adaKategori).forEach(function (kategori) {
    const label = kategori === 'semua' ? 'Semua'
                : (namaTombol[kategori] || namaKategori[kategori] || kategori);
    const tombol = buat('button', 'saring-tombol' + (kategori === 'semua' ? ' aktif' : ''), label);
    tombol.dataset.saring = kategori;

    tombol.addEventListener('click', function () {
      wadahTombol.querySelectorAll('.saring-tombol').forEach(function (t) { t.classList.remove('aktif'); });
      tombol.classList.add('aktif');
      tabel.querySelectorAll('.baris-prestasi').forEach(function (baris) {
        const cocok = kategori === 'semua' || baris.dataset.kategori === kategori;
        baris.classList.toggle('sembunyi', !cocok);
      });
    });
    wadahTombol.appendChild(tombol);
  });
}

// =====================================================
// 3. FOTO PIALA + TOMBOL SARING TAHUN
// =====================================================
function tampilkanFoto(lomba) {
  const wadahLomba = document.getElementById('daftar-lomba');
  const wadahTahun = document.getElementById('saring-tahun');
  if (!wadahLomba) return;

  // hanya lomba yang punya foto
  const adaFoto = lomba.filter(function (item) { return item.foto; });

  adaFoto.forEach(function (item) {
    const kartu = buat('div', 'kartu-lomba');
    kartu.dataset.tahun = item.tahun;

    const gambar = document.createElement('img');
    gambar.src = item.foto;
    gambar.alt = 'Piala ' + item.juara + ' ' + item.lomba;
    gambar.loading = 'lazy';

    const isi = buat('div', 'isi-lomba');
    isi.appendChild(buat('span', 'lencana ' + warnaLencana(item.juara), item.juara));
    isi.appendChild(buat('h3', '', item.lomba));
    isi.appendChild(buat('p', '', (item.keterangan || ('Tingkat ' + item.tingkat)) + ' · ' + item.tahun));

    kartu.appendChild(gambar);
    kartu.appendChild(isi);
    wadahLomba.appendChild(kartu);
  });

  if (!wadahTahun) return;

  // daftar tahun, dari yang terbaru
  const daftarTahun = [];
  adaFoto.forEach(function (item) {
    if (daftarTahun.indexOf(item.tahun) === -1) daftarTahun.push(item.tahun);
  });
  daftarTahun.sort(function (a, b) { return b - a; });
  daftarTahun.unshift('semua');

  daftarTahun.forEach(function (tahun) {
    const tombol = buat('button', 'tombol-tahun' + (tahun === 'semua' ? ' aktif' : ''),
                        tahun === 'semua' ? 'Semua' : tahun);
    tombol.addEventListener('click', function () {
      wadahTahun.querySelectorAll('.tombol-tahun').forEach(function (t) { t.classList.remove('aktif'); });
      tombol.classList.add('aktif');
      wadahLomba.querySelectorAll('.kartu-lomba').forEach(function (kartu) {
        const cocok = tahun === 'semua' || kartu.dataset.tahun == tahun;
        kartu.classList.toggle('sembunyi', !cocok);
      });
    });
    wadahTahun.appendChild(tombol);
  });
}

// =====================================================
// 3b. PRESTASI UNGGULAN & LEMARI PIALA
// Admin mencentang "Jadikan prestasi unggulan" / "Tampilkan di lemari piala".
// Kalau belum ada yang dicentang, dipilih otomatis yang juaranya paling tinggi.
// =====================================================

// peringkat juara: makin kecil makin tinggi
function peringkat(juara) {
  const urutan = ['Juara 1', 'Juara 2', 'Juara 3', 'Harapan 1', 'Harapan 2', 'Harapan 3'];
  const i = urutan.indexOf(juara);
  return i === -1 ? 99 : i;
}

// urutkan: juara tertinggi dulu, lalu tahun terbaru
function urutTerbaik(daftar) {
  return daftar.slice().sort(function (a, b) {
    return (peringkat(a.juara) - peringkat(b.juara)) || (b.tahun - a.tahun);
  });
}

// gambar piala (SVG) dengan ukuran & warna tertentu
function gambarPiala(lebar, warna) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', lebar);
  svg.setAttribute('height', Math.round(lebar * 1.25));
  svg.setAttribute('viewBox', '0 0 40 50');
  svg.setAttribute('fill', warna);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML =
    '<path d="M10 4h20v10a10 10 0 0 1-20 0zM10 7H4v4a7 7 0 0 0 7 7M30 7h6v4a7 7 0 0 1-7 7"/>' +
    '<rect x="17" y="24" width="6" height="10"/>' +
    '<rect x="11" y="34" width="18" height="5" rx="1"/>' +
    '<rect x="8" y="40" width="24" height="6" rx="1"/>';
  return svg;
}

function tampilkanUnggulan(lomba) {
  const wadah = document.getElementById('kisi-unggulan');
  if (!wadah) return;

  let pilihan = lomba.filter(function (x) { return x.unggulan; });
  if (pilihan.length === 0) pilihan = urutTerbaik(lomba);
  pilihan = pilihan.slice(0, 3);

  const gaya = ['kilau-gelap', 'kilau-biru', 'kilau-terang'];

  pilihan.forEach(function (item, i) {
    const kartu = buat('div', 'kilau ' + gaya[i % 3]);

    const atas = buat('div', 'kilau-atas');
    atas.appendChild(gambarPiala(48, '#ffffff'));
    const tingkat = item.tingkat === 'Lainnya'
      ? (item.keterangan || 'Prestasi')
      : 'Tingkat ' + item.tingkat;
    atas.appendChild(buat('span', 'tingkat', tingkat));

    kartu.appendChild(atas);
    kartu.appendChild(buat('span', 'juara', item.juara));
    kartu.appendChild(buat('strong', '', item.lomba));
    kartu.appendChild(buat('small', '', (namaKategori[item.kategori] || item.kategori) + ' · ' + item.tahun));
    wadah.appendChild(kartu);
  });
}

function tampilkanLemari(lomba) {
  const lemari = document.getElementById('lemari-piala');
  if (!lemari) return;

  let pilihan = lomba.filter(function (x) { return x.lemari; });
  if (pilihan.length === 0) pilihan = urutTerbaik(lomba).slice(0, 7);

  // ukuran & warna piala sesuai juara
  function gaya(juara) {
    if (juara === 'Juara 1') return { lebar: 54, warna: '#0a1f3c' };
    if (juara === 'Juara 2') return { lebar: 46, warna: '#0b4f8a' };
    if (juara === 'Juara 3') return { lebar: 40, warna: '#3f78b5' };
    return { lebar: 34, warna: '#9cb7d6' };
  }

  // 4 piala per rak
  for (let i = 0; i < pilihan.length; i += 4) {
    const rak = buat('div', 'rak');
    pilihan.slice(i, i + 4).forEach(function (item) {
      const g = gaya(item.juara);
      const piala = buat('div', 'piala');
      piala.appendChild(gambarPiala(g.lebar, g.warna));
      piala.appendChild(buat('span', '', item.juara + ' ' + item.lomba + ', ' + item.tahun));
      rak.appendChild(piala);
    });
    lemari.appendChild(rak);
    lemari.appendChild(buat('div', 'papan-rak'));
  }
}

// =====================================================
// 4. JUARA KELAS
// =====================================================
function tampilkanJuaraKelas(periode, daftar) {
  const wadah = document.getElementById('daftar-prestasi');
  if (!wadah) return;

  if (periode) wadah.before(buat('p', 'prestasi-periode', periode));

  daftar.forEach(function (siswa) {
    const kartu = buat('div', 'kartu-prestasi');
    kartu.appendChild(buat('span', 'lencana ' + warnaLencana(siswa.juara), siswa.juara));
    kartu.appendChild(buat('h3', '', siswa.nama));
    kartu.appendChild(buat('p', '', siswa.kelas));
    wadah.appendChild(kartu);
  });
}

// =====================================================
// 5. AMBIL DATA DARI data/prestasi.json, LALU TAMPILKAN
// =====================================================
fetch('data/prestasi.json')
  .then(function (jawaban) {
    if (!jawaban.ok) throw new Error('File data tidak ditemukan');
    return jawaban.json();
  })
  .then(function (data) {
    // urutkan lomba dari tahun terbaru
    const lomba = (data.lomba || []).slice().sort(function (a, b) { return b.tahun - a.tahun; });

    tampilkanAngka(lomba);
    tampilkanTabel(lomba);
    tampilkanFoto(lomba);
    tampilkanUnggulan(lomba);
    tampilkanLemari(lomba);
    tampilkanJuaraKelas(data.periode, data.juara_kelas || []);
  })
  .catch(function (salah) {
    console.error('Gagal memuat data prestasi:', salah);
    const tabel = document.getElementById('tabel-lomba');
    if (tabel) {
      tabel.appendChild(buat('p', 'prestasi-periode',
        'Data prestasi belum bisa dimuat. Buka halaman ini lewat Live Server atau dari alamat web online.'));
    }
  });
