const tombol = document.querySelector('.tombol-menu');
const menu = document.querySelector('nav ul');

tombol.addEventListener('click', function () {
  menu.classList.toggle('terbuka');
});

const tombolAtas = document.querySelector('.tombol-atas');

window.addEventListener('scroll', function () {
  if (window.scrollY > 300) {
    tombolAtas.classList.add('muncul');
  } else {
    tombolAtas.classList.remove('muncul');
  }
});