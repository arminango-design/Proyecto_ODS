// 1. Barra de navegación
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// 2. Línea de pasos que se dibuja al llegar a la sección
const steps = document.getElementById('steps');
new IntersectionObserver((entradas, obs) => {
  if (entradas[0].isIntersecting) {
    steps.classList.add('go');
    obs.disconnect();
  }
}, { threshold: 0.4 }).observe(steps);

// 3. Calculadora de impacto
const slider = document.getElementById('slider');
const bolsasEl = document.getElementById('bolsas');
const salidas = {
  kg: document.getElementById('kg'),
  co2: document.getElementById('co2'),
  dinero: document.getElementById('dinero')
};
const actual = { kg: 0, co2: 0, dinero: 0 };

function animarHacia(clave, destino) {
  const inicio = actual[clave];
  const t0 = performance.now();
  function paso(ahora) {
    const p = Math.min((ahora - t0) / 600, 1);
    const valor = inicio + (destino - inicio) * p;
    salidas[clave].textContent = Math.round(valor).toLocaleString('es-EC');
    if (p < 1) requestAnimationFrame(paso);
    else actual[clave] = destino;
  }
  requestAnimationFrame(paso);
}

function calcular() {
  const bolsas = +slider.value;
  const porAnio = bolsas * 52;
  bolsasEl.textContent = bolsas;
  animarHacia('kg', porAnio * 1.5);
  animarHacia('co2', porAnio * 1.5 * 2.5);
  animarHacia('dinero', porAnio * 5);
}
slider.addEventListener('input', calcular);
calcular();

// 4. Formulario
const form = document.getElementById('form');
const msg = document.getElementById('msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre');
  const correo = document.getElementById('correo');
  const okCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value);
  nombre.classList.toggle('error', !nombre.value.trim());
  correo.classList.toggle('error', !okCorreo);
  if (!nombre.value.trim() || !okCorreo) {
    msg.className = 'msg bad';
    msg.textContent = 'Escribe tu nombre y un correo válido.';
    return;
  }
  msg.className = 'msg';
  msg.textContent = '¡Gracias, ' + nombre.value.trim() + '! Te avisaremos pronto.';
  form.reset();
});
