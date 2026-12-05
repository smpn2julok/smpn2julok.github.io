const tombol = document.querySelector('.tombol-menu');
const menu = document.querySelector('nav ul');

tombol.addEventListener('click', function () {
  menu.classList.toggle('terbuka');
});