// ===== DATA GURU =====
const dataGuru = [
  { nama: 'Admah, S.Pd',            mapel: 'IPA',          lengkap: 'Guru IPA' },
  { nama: 'Ajidah, S.Pd',           mapel: 'B. Indonesia', lengkap: 'Guru Bahasa Indonesia' },
  { nama: 'Azizah, S.Pd',           mapel: 'B. Inggris',   lengkap: 'Guru Bahasa Inggris' },
  { nama: 'Ernawati, S.Pd',         mapel: 'IPS',          lengkap: 'Guru IPS' },
  { nama: 'Feri, S.Pd',             mapel: 'Matematika',   lengkap: 'Guru Matematika' },
  { nama: 'Lizawati, S.Pd',         mapel: 'B. Inggris',   lengkap: 'Guru Bahasa Inggris' },
  { nama: 'Mariati, S.E.',          mapel: 'IPS',          lengkap: 'Guru IPS' },
  { nama: 'Maulida Zelfi, S.Si',    mapel: 'Matematika',   lengkap: 'Guru Matematika' },
  { nama: 'Muhammad Iqbal, S.E.',   mapel: 'IPS',          lengkap: 'Guru IPS' },
  { nama: 'Mursyidah',              mapel: 'Koding & KA',  lengkap: 'Guru Koding dan Kecerdasan Artifisial' },
  { nama: 'Nurfazla, S.H.',         mapel: 'PPKn',         lengkap: 'Guru Pendidikan Pancasila' },
  { nama: 'Nurjannah, S.Pd',        mapel: 'PAI',          lengkap: 'Guru Pendidikan Agama Islam' },
  { nama: 'Rahmatillah, S.Pd',      mapel: 'B. Indonesia', lengkap: 'Guru Bahasa Indonesia' },
  { nama: 'Riska Nurrahmah, S.Pd',  mapel: 'PPKn',         lengkap: 'Guru Pendidikan Pancasila' },
  { nama: 'Riski Nanda, S.Pd',      mapel: 'PJOK',         lengkap: 'Guru PJOK' },
  { nama: 'Rita Zahara, S.E.',      mapel: 'Koding & KA',  lengkap: 'Guru Koding dan Kecerdasan Artifisial' },
  { nama: 'Rosnidar, S.Pd',         mapel: 'B. Indonesia', lengkap: 'Guru Bahasa Indonesia' },
  { nama: 'Siti Zahara, S.Si',      mapel: 'IPA',          lengkap: 'Guru IPA' },
  { nama: 'Sofyan, S.Pd, M.Pd',     mapel: 'Seni Budaya',  lengkap: 'Guru Seni Budaya dan Prakarya' },
  { nama: 'Sopian, S.Pd',           mapel: 'PJOK',         lengkap: 'Guru PJOK' },
  { nama: 'Tisanah, S.Ag',          mapel: 'PAI',          lengkap: 'Guru Pendidikan Agama Islam' },
  { nama: 'Tuti Handayani, S.Ag',   mapel: 'PAI',          lengkap: 'Guru Pendidikan Agama Islam' },
  { nama: 'Ulfa Mahera, S.Pd',      mapel: 'BK',           lengkap: 'Guru Bimbingan dan Konseling' },
  { nama: 'Via Savira, S.Si',       mapel: 'Koding & KA',  lengkap: 'Guru Koding dan Kecerdasan Artifisial' },
  { nama: 'Wahyuni, S.Pd',          mapel: 'Informatika',  lengkap: 'Guru Informatika' },
  { nama: 'Wardani, S.Pd',          mapel: 'IPA',          lengkap: 'Guru IPA dan Informatika' },
  { nama: 'Yusniati, S.Pd',         mapel: 'IPA',          lengkap: 'Guru IPA' }
];

// ===== DATA TENAGA KEPENDIDIKAN =====
const dataStaf = [
  { nama: 'Ainul Syarifah',                 tugas: 'Tenaga administrasi sekolah' },
  { nama: 'Ainun',                          tugas: 'Tenaga administrasi sekolah' },
  { nama: 'Aizuddin, S.E.',                 tugas: 'Tenaga administrasi sekolah' },
  { nama: 'Fauziah',                        tugas: 'Bendahara BOS' },
  { nama: 'Maftuh Ihsan, S.E.',             tugas: 'Tenaga administrasi sekolah' },
  { nama: 'Muhammad Ridha Rizki, S.Kom',    tugas: 'Tenaga administrasi sekolah' },
  { nama: 'Nurjannah',                      tugas: 'Tenaga administrasi sekolah' },
  { nama: 'Yuni Rahmayanti, A.Ma.Pd',       tugas: 'Tenaga administrasi sekolah' },
  { nama: 'Zulkarnain',                     tugas: 'Petugas kebersihan dan taman' }
];

// ===== CETAKAN KARTU =====
function kartuGuru(guru) {
  return `
    <div class="kartu-guru">
      <div class="foto-kosong">[Foto guru]</div>
      <span class="mapel">${guru.mapel}</span>
      <div class="info-guru">
        <strong>${guru.nama}</strong>
        <span>${guru.lengkap}</span>
        <em>“[Moto atau pesan singkat untuk siswa]”</em>
      </div>
    </div>`;
}

function kartuStaf(staf) {
  return `
    <div class="staf">
      <div class="staf-foto">[Foto]</div>
      <span><strong>${staf.nama}</strong><small>${staf.tugas}</small></span>
    </div>`;
}

// ===== MEMASANG KARTU KE HALAMAN =====
// guru dibagi dua: setengah di baris atas, sisanya di baris bawah
const setengah = Math.ceil(dataGuru.length / 2);
const guruAtas = dataGuru.slice(0, setengah);
const guruBawah = dataGuru.slice(setengah);

function isiBaris(id, daftar) {
  const kartu = daftar.map(kartuGuru).join('');
  // ditulis 2 kali supaya gerakan bergesernya tidak putus
  document.getElementById(id).innerHTML = kartu + kartu;
}

isiBaris('baris-atas', guruAtas);
isiBaris('baris-bawah', guruBawah);

document.getElementById('kisi-staf').innerHTML = dataStaf.map(kartuStaf).join('');