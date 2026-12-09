// ===== 1. TOMBOL SARING BERITA =====
const tombolSaring = document.querySelectorAll('.saring-tombol');
const kartuBerita = document.querySelectorAll('[data-kategori]');

tombolSaring.forEach(function (tombol) {
  tombol.addEventListener('click', function () {
    // pindahkan tanda aktif ke tombol yang ditekan
    tombolSaring.forEach(function (t) { t.classList.remove('aktif'); });
    tombol.classList.add('aktif');

    // tampilkan kartu yang cocok, sembunyikan yang lain
    const pilihan = tombol.dataset.saring;
    kartuBerita.forEach(function (kartu) {
      if (pilihan === 'semua' || kartu.dataset.kategori === pilihan) {
        kartu.classList.remove('sembunyi');
      } else {
        kartu.classList.add('sembunyi');
      }
    });
  });
});

// ===== 2. MEMBUAT 30 FOTO SPIRAL OTOMATIS =====
const spiral = document.querySelector('#spiral');
const warna = ['#dfe8f3', '#9cc6ee', '#ffffff', '#c7d8ec', '#6f9fd4', '#eef4fb'];

if (spiral) {
  for (let i = 0; i < 30; i++) {
    const foto = document.createElement('div');
    foto.className = 'foto-spiral';
    foto.textContent = '[Foto]';
    foto.style.background = warna[i % warna.length];
    foto.style.transform =
      'rotateY(' + (i * 24) + 'deg) translateZ(300px) translateY(' + (-220 + i * 15) + 'px)';
    spiral.appendChild(foto);
  }
}