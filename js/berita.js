// =====================================================
// BERITA.JS
// Data semua berita ada di data/berita.json (diisi lewat panel admin Pages CMS).
// File ini dipakai di DUA halaman:
//   - kegiatan.html : menampilkan daftar berita (berita utama + kartu)
//   - berita.html   : menampilkan satu berita lengkap (berita.html?id=...)
// =====================================================

// ----- fungsi bantu: membuat elemen dengan kelas & teks -----
function buatEl(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

// ----- nama kategori yang tampil -----
const namaKategoriBerita = {
  'kegiatan': 'Kegiatan',
  'prestasi': 'Prestasi',
  'pengumuman': 'Pengumuman'
};
function labelKategori(k) {
  return namaKategoriBerita[k] || k || 'Berita';
}

// ----- tanggal "2026-12-14" menjadi "14 Desember 2026" -----
const namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
                   'Agustus', 'September', 'Oktober', 'November', 'Desember'];
function tanggalIndonesia(teks) {
  if (!teks) return '';
  const bagian = String(teks).slice(0, 10).split('-');
  if (bagian.length !== 3) return teks;
  return Number(bagian[2]) + ' ' + namaBulan[Number(bagian[1]) - 1] + ' ' + bagian[0];
}

// ----- foto: isi kotak .foto-kosong dengan gambar -----
function isiFoto(kotak, alamat, teksAlt) {
  kotak.textContent = '';
  if (!alamat) return;
  const img = document.createElement('img');
  img.src = alamat;
  img.alt = teksAlt || '';
  img.loading = 'lazy';
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;';
  kotak.appendChild(img);
}

// ----- alamat halaman baca untuk satu berita -----
function alamatBerita(item) {
  return 'berita.html?id=' + encodeURIComponent(item.id);
}

// =====================================================
// A. HALAMAN KEGIATAN: daftar berita
// =====================================================
function tampilkanDaftarBerita(semua) {
  const sorot = document.getElementById('berita-sorot');
  const kisi = document.getElementById('kisi-berita');
  const wadahTombol = document.getElementById('saring-berita');
  if (!kisi) return;

  if (semua.length === 0) {
    kisi.appendChild(buatEl('p', 'pengantar', 'Belum ada berita. Berita terbaru akan tampil di sini.'));
    return;
  }

  // berita utama: yang dicentang "utama", kalau tidak ada pakai yang terbaru
  const utama = semua.find(function (x) { return x.utama; }) || semua[0];
  const lainnya = semua.filter(function (x) { return x !== utama; });

  // ----- kartu berita utama -----
  if (sorot) {
    sorot.href = alamatBerita(utama);
    const foto = buatEl('div', 'foto-kosong');
    isiFoto(foto, utama.foto, utama.judul);

    const teks = buatEl('div', 'berita-sorot-teks');
    teks.appendChild(buatEl('span', 'berita-tag', 'Berita utama · ' + tanggalIndonesia(utama.tanggal)));
    teks.appendChild(buatEl('h3', '', utama.judul));
    if (utama.ringkasan) teks.appendChild(buatEl('p', '', utama.ringkasan));
    teks.appendChild(buatEl('span', 'baca', 'Baca selengkapnya →'));

    sorot.appendChild(foto);
    sorot.appendChild(teks);
    sorot.style.display = '';
  }

  // ----- kartu berita lainnya -----
  lainnya.forEach(function (item) {
    const kartu = buatEl('a', 'kartu-berita');
    kartu.href = alamatBerita(item);
    kartu.dataset.kategori = item.kategori;

    const foto = buatEl('div', 'foto-kosong');
    isiFoto(foto, item.foto, item.judul);

    const teks = buatEl('div', 'kartu-berita-teks');
    teks.appendChild(buatEl('span', 'berita-tag', labelKategori(item.kategori) + ' · ' + tanggalIndonesia(item.tanggal)));
    teks.appendChild(buatEl('strong', '', item.judul));
    if (item.ringkasan) teks.appendChild(buatEl('p', '', item.ringkasan));

    kartu.appendChild(foto);
    kartu.appendChild(teks);
    kisi.appendChild(kartu);
  });

  // ----- tombol saring: hanya kategori yang ada beritanya -----
  if (!wadahTombol || lainnya.length === 0) return;
  const adaKategori = [];
  lainnya.forEach(function (item) {
    if (item.kategori && adaKategori.indexOf(item.kategori) === -1) adaKategori.push(item.kategori);
  });

  ['semua'].concat(adaKategori).forEach(function (kategori) {
    const tombol = buatEl('button', 'saring-tombol' + (kategori === 'semua' ? ' aktif' : ''),
                          kategori === 'semua' ? 'Semua' : labelKategori(kategori));
    tombol.addEventListener('click', function () {
      wadahTombol.querySelectorAll('.saring-tombol').forEach(function (t) { t.classList.remove('aktif'); });
      tombol.classList.add('aktif');
      kisi.querySelectorAll('.kartu-berita').forEach(function (kartu) {
        const cocok = kategori === 'semua' || kartu.dataset.kategori === kategori;
        kartu.classList.toggle('sembunyi', !cocok);
      });
    });
    wadahTombol.appendChild(tombol);
  });
}

// =====================================================
// B. HALAMAN BERITA: satu berita lengkap
// =====================================================
function tampilkanArtikel(semua) {
  const judul = document.getElementById('artikel-judul');
  if (!judul) return;

  const id = new URLSearchParams(window.location.search).get('id');
  // tanpa ?id= : tampilkan berita terbaru
  const item = id ? semua.find(function (x) { return String(x.id) === id; }) : semua[0];

  if (!item) {
    judul.textContent = semua.length === 0 ? 'Belum ada berita' : 'Berita tidak ditemukan';
    document.getElementById('artikel-isi').appendChild(
      buatEl('p', '', 'Silakan kembali ke halaman Kegiatan untuk melihat berita lainnya.'));
    return;
  }

  document.title = item.judul + ' - SMP Negeri 2 Julok';
  document.getElementById('artikel-label').textContent =
    labelKategori(item.kategori) + ' · ' + tanggalIndonesia(item.tanggal);
  judul.textContent = item.judul;
  if (item.penulis) document.getElementById('artikel-penulis').textContent = item.penulis;

  // ----- isi berita (dari editor teks di panel admin) -----
  const isi = document.getElementById('artikel-isi');
  isi.innerHTML = item.isi || '';

  // perkiraan lama membaca: 200 kata per menit
  const jumlahKata = (isi.textContent || '').trim().split(/\s+/).filter(Boolean).length;
  document.getElementById('artikel-menit').textContent =
    Math.max(1, Math.round(jumlahKata / 200)) + ' menit membaca';

  // ----- foto utama -----
  const kotakFoto = document.getElementById('artikel-foto');
  if (item.foto) {
    isiFoto(kotakFoto, item.foto, item.judul);
  } else {
    kotakFoto.parentElement.style.display = 'none';
  }
  document.getElementById('artikel-keterangan').textContent = item.keterangan_foto || '';

  // ----- foto tambahan (ditampilkan berdua-dua) -----
  const fotoLain = (item.foto_tambahan || []).filter(Boolean);
  for (let i = 0; i < fotoLain.length; i += 2) {
    const baris = buatEl('div', 'foto-dua');
    fotoLain.slice(i, i + 2).forEach(function (alamat) {
      const kotak = buatEl('div', 'foto-kosong');
      isiFoto(kotak, alamat, 'Foto kegiatan');
      baris.appendChild(kotak);
    });
    isi.appendChild(baris);
  }

  // ----- tagar -----
  const tagar = (item.tagar || []).filter(Boolean);
  if (tagar.length) {
    const daftar = buatEl('div', 'daftar-tagar');
    tagar.forEach(function (t) {
      daftar.appendChild(buatEl('span', 'tagar', '#' + String(t).replace(/^#/, '')));
    });
    isi.appendChild(daftar);
  }

  // ----- tombol bagikan -----
  const alamatIni = window.location.href;
  document.getElementById('bagikan-wa').href =
    'https://wa.me/?text=' + encodeURIComponent(item.judul + ' ' + alamatIni);
  document.getElementById('bagikan-fb').href =
    'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(alamatIni);
  document.getElementById('bagikan-salin').addEventListener('click', function (e) {
    e.preventDefault();
    const teks = document.getElementById('teks-bagikan');
    function tandai(pesan) {
      teks.textContent = pesan;
      setTimeout(function () { teks.textContent = 'Bagikan'; }, 2000);
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(alamatIni).then(
        function () { tandai('Tersalin!'); },
        function () { tandai('Gagal menyalin'); });
    } else {
      tandai('Gagal menyalin');
    }
  });

  // ----- berita lainnya (3 terbaru selain yang sedang dibaca) -----
  const wadahLain = document.getElementById('berita-lain');
  semua.filter(function (x) { return x !== item; }).slice(0, 3).forEach(function (lain) {
    const tautan = buatEl('a', 'berita-lain-item');
    tautan.href = alamatBerita(lain);
    const foto = buatEl('div', 'foto-kosong');
    isiFoto(foto, lain.foto, lain.judul);
    const teks = buatEl('span');
    teks.appendChild(buatEl('span', 'berita-tag', labelKategori(lain.kategori)));
    teks.appendChild(buatEl('strong', '', lain.judul));
    tautan.appendChild(foto);
    tautan.appendChild(teks);
    wadahLain.appendChild(tautan);
  });
}

// =====================================================
// C. GARIS KEMAJUAN MEMBACA (halaman berita)
// =====================================================
const barBaca = document.getElementById('bar-baca');
if (barBaca) {
  window.addEventListener('scroll', function () {
    const tinggi = document.documentElement.scrollHeight - window.innerHeight;
    const persen = tinggi > 0 ? (window.scrollY / tinggi) * 100 : 0;
    barBaca.style.width = persen + '%';
  });
}

// =====================================================
// D. AMBIL DATA, URUTKAN DARI TERBARU, LALU TAMPILKAN
// =====================================================
fetch('data/berita.json')
  .then(function (jawaban) {
    if (!jawaban.ok) throw new Error('File data berita tidak ditemukan');
    return jawaban.json();
  })
  .then(function (data) {
    const semua = (data.berita || [])
      .filter(function (x) { return x && x.judul; })
      .sort(function (a, b) { return String(b.tanggal || '').localeCompare(String(a.tanggal || '')); });

    tampilkanDaftarBerita(semua);
    tampilkanArtikel(semua);
  })
  .catch(function (salah) {
    console.error('Gagal memuat berita:', salah);
    const kisi = document.getElementById('kisi-berita');
    if (kisi) kisi.appendChild(buatEl('p', 'pengantar',
      'Berita belum bisa dimuat. Buka halaman ini lewat Live Server atau dari alamat web online.'));
    const judul = document.getElementById('artikel-judul');
    if (judul) judul.textContent = 'Berita belum bisa dimuat';
  });
