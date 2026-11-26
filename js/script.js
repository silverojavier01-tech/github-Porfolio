// Portfolio de Javier Silvero

// 1) Visor: al hacer clic en una imagen se ve grande
const visor = document.createElement('dialog');
visor.className = 'visor';
visor.innerHTML = '<button type="button" aria-label="Cerrar">×</button><img alt=""><p></p>';
document.body.appendChild(visor);
const visorImg = visor.querySelector('img');
const visorTexto = visor.querySelector('p');

function abrirVisor(img) {
  const pie = img.closest('figure') && img.closest('figure').querySelector('figcaption');
  visorImg.src = img.src;
  visorImg.alt = img.alt;
  visorTexto.textContent = pie ? pie.textContent : img.alt;
  visor.showModal();
}

document.querySelectorAll('figure img, .miniatura img').forEach(function (img) {
  img.addEventListener('click', function () { abrirVisor(img); });
});
visor.addEventListener('click', function () { visor.close(); }); // clic en cualquier parte cierra; Esc también

// 2) Menú: marca la sección que se está viendo
const enlaces = document.querySelectorAll('nav ul a');
const secciones = Array.from(enlaces).map(function (a) {
  return document.querySelector(a.getAttribute('href'));
});

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      enlaces.forEach(function (a) {
        a.removeAttribute('aria-current');
        if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  secciones.forEach(function (s) { if (s) observador.observe(s); });
}
