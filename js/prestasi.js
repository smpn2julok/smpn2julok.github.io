// =====================================================
// 1. DATA SISWA BERPRESTASI AKADEMIK (JUARA KELAS)
// Ganti 'Kelas ...' dan teks periode dengan data yang benar
// =====================================================
const periodePrestasi = 'Semester ... Tahun Ajaran ...';

const prestasiSiswa = [
  { kelas: 'Kelas ...', juara: 'Juara I',   nama: 'Asyikalillah' },
  { kelas: 'Kelas ...', juara: 'Juara II',  nama: 'Isna Zuhra' },
  { kelas: 'Kelas ...', juara: 'Juara III', nama: 'Fatimah Zuhra' },

  { kelas: 'Kelas ...', juara: 'Juara I',   nama: 'Tihajar' },
  { kelas: 'Kelas ...', juara: 'Juara II',  nama: 'Nova Rizki' },
  { kelas: 'Kelas ...', juara: 'Juara III', nama: 'Syakira Rahmatillah' },

  { kelas: 'Kelas ...', juara: 'Juara I',   nama: 'M. Alkhasyir' },
  { kelas: 'Kelas ...', juara: 'Juara II',  nama: 'Alifia Humaira' },
  { kelas: 'Kelas ...', juara: 'Juara III', nama: 'Munawarah' },

  { kelas: 'Kelas ...', juara: 'Juara I',   nama: 'Maisura' },
  { kelas: 'Kelas ...', juara: 'Juara II',  nama: 'Khairin Nufus' },
  { kelas: 'Kelas ...', juara: 'Juara III', nama: 'Nurul Husna' },

  { kelas: 'Kelas ...', juara: 'Juara I',   nama: 'Zaskia' },
  { kelas: 'Kelas ...', juara: 'Juara II',  nama: 'Safa Nursinta' },
  { kelas: 'Kelas ...', juara: 'Juara III', nama: 'Lutfia Munawarah' },

  { kelas: 'Kelas ...', juara: 'Juara I',   nama: 'Naurah Azkia' },
  { kelas: 'Kelas ...', juara: 'Juara II',  nama: 'Zulaikha' },
  { kelas: 'Kelas ...', juara: 'Juara III', nama: 'Nurhasanah' }
];

// =====================================================
// 2. DATA PRESTASI LOMBA (DENGAN FOTO PIALA)
// Semua lomba: tingkat SMP/MTs se-Kecamatan Julok, kecuali O2SN
// =====================================================
const prestasiLomba = [
  // ----- 2026 -----
  { tahun: 2026, juara: 'Juara 3', lomba: 'Karnaval HUT RI (18 Agustus 2026)', tingkat: 'Se-Kecamatan Julok', foto: 'piala-17.jpg' },
  { tahun: 2026, juara: 'Juara 1', lomba: 'Lompat Goni Putri', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-18.jpg' },
  { tahun: 2026, juara: 'Juara 1', lomba: 'Bawa Bola Keseimbangan Putri', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-19.jpg' },
  { tahun: 2026, juara: 'Juara 3', lomba: 'Bawa Bola Keseimbangan Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-20.jpg' },
  { tahun: 2026, juara: 'Juara 2', lomba: 'Sepak Penalti', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-21.jpg' },

  // ----- 2025 -----
  { tahun: 2025, juara: 'Juara 2', lomba: 'Engrang', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-11.jpg' },
  { tahun: 2025, juara: 'Juara 2', lomba: 'Lari Goni Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-12.jpg' },
  { tahun: 2025, juara: 'Juara 1', lomba: 'Lari Goni Putri', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-13.jpg' },
  { tahun: 2025, juara: 'Juara 3', lomba: 'Tarik Tambang Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-14.jpg' },
  { tahun: 2025, juara: 'Juara 2', lomba: 'Bakiak Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-15.jpg' },
  { tahun: 2025, juara: 'Juara 3', lomba: 'Bakiak Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-16.jpg' },

  // ----- 2024 -----
  { tahun: 2024, juara: 'Juara 3', lomba: 'Lari Goni Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-05.jpg' },
  { tahun: 2024, juara: 'Juara 1', lomba: 'Bakiak Putri', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-06.jpg' },
  { tahun: 2024, juara: 'Juara 3', lomba: 'Bakiak Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-07.jpg' },
  { tahun: 2024, juara: 'Juara 2', lomba: 'Engrang Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-08.jpg' },
  { tahun: 2024, juara: 'Juara 3', lomba: 'Karnaval', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-09.jpg' },
  { tahun: 2024, juara: 'Juara 2', lomba: 'Atletik O2SN', tingkat: 'Tingkat SMP', foto: 'piala-10.jpg' },

  // ----- 2023 -----
  { tahun: 2023, juara: 'Juara 3', lomba: 'Lari Goni Putra', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-01.jpg' },
  { tahun: 2023, juara: 'Juara 1', lomba: 'Engrang', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-02.jpg' },
  { tahun: 2023, juara: 'Juara 2', lomba: 'Bakiak', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-03.jpg' },
  { tahun: 2023, juara: 'Juara 3', lomba: 'Karnaval', tingkat: 'SMP/MTs se-Kecamatan Julok', foto: 'piala-04.jpg' }
];

// =====================================================
// 3. FUNGSI BANTU: WARNA LENCANA SESUAI JUARA
// =====================================================
function warnaLencana(juara) {
  if (juara === 'Juara I' || juara === 'Juara 1') return 'emas';
  if (juara === 'Juara II' || juara === 'Juara 2') return 'perak';
  return 'perunggu';
}

// =====================================================
// 4. TAMPILKAN JUARA KELAS
// =====================================================
const wadahPrestasi = document.querySelector('#daftar-prestasi');

if (wadahPrestasi) {
  const judulPeriode = document.createElement('p');
  judulPeriode.className = 'prestasi-periode';
  judulPeriode.textContent = periodePrestasi;
  wadahPrestasi.before(judulPeriode);

  prestasiSiswa.forEach(function (siswa) {
    const kartu = document.createElement('div');
    kartu.className = 'kartu-prestasi';
    kartu.innerHTML =
      '<span class="lencana ' + warnaLencana(siswa.juara) + '">' + siswa.juara + '</span>' +
      '<h3>' + siswa.nama + '</h3>' +
      '<p>' + siswa.kelas + '</p>';
    wadahPrestasi.appendChild(kartu);
  });
}

// =====================================================
// 5. TAMPILKAN PRESTASI LOMBA + TOMBOL SARING TAHUN
// =====================================================
const wadahLomba = document.querySelector('#daftar-lomba');
const wadahTahun = document.querySelector('#saring-tahun');

if (wadahLomba) {
  // buat kartu untuk setiap lomba
  prestasiLomba.forEach(function (item) {
    const kartu = document.createElement('div');
    kartu.className = 'kartu-lomba';
    kartu.dataset.tahun = item.tahun;
    kartu.innerHTML =
      '<img src="img/prestasi/' + item.foto + '" alt="Piala ' + item.juara + ' ' + item.lomba + '" loading="lazy">' +
      '<div class="isi-lomba">' +
        '<span class="lencana ' + warnaLencana(item.juara) + '">' + item.juara + '</span>' +
        '<h3>' + item.lomba + '</h3>' +
        '<p>' + item.tingkat + ' &middot; ' + item.tahun + '</p>' +
      '</div>';
    wadahLomba.appendChild(kartu);
  });

  // buat tombol saring: Semua, 2026, 2025, ...
  if (wadahTahun) {
    const daftarTahun = ['semua'];
    prestasiLomba.forEach(function (item) {
      if (!daftarTahun.includes(item.tahun)) daftarTahun.push(item.tahun);
    });

    daftarTahun.forEach(function (tahun) {
      const tombol = document.createElement('button');
      tombol.className = 'tombol-tahun' + (tahun === 'semua' ? ' aktif' : '');
      tombol.textContent = tahun === 'semua' ? 'Semua' : tahun;
      tombol.addEventListener('click', function () {
        wadahTahun.querySelectorAll('.tombol-tahun').forEach(function (t) {
          t.classList.remove('aktif');
        });
        tombol.classList.add('aktif');
        wadahLomba.querySelectorAll('.kartu-lomba').forEach(function (kartu) {
          const cocok = tahun === 'semua' || kartu.dataset.tahun == tahun;
          kartu.style.display = cocok ? '' : 'none';
        });
      });
      wadahTahun.appendChild(tombol);
    });
  }
}
