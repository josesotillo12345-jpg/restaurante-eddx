// ============================================================
// TERRA & SAL — interacciones del sitio
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Menú móvil ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Fecha mínima en el formulario de reservas ---------- */
  const fechaInput = document.getElementById('fecha');
  if (fechaInput) {
    const hoy = new Date();
    fechaInput.min = hoy.toISOString().split('T')[0];
  }

  /* ---------- Validación del formulario de reservas ---------- */
  const reservaForm = document.getElementById('reserva-form');
  if (reservaForm) {
    const confirmacion = document.getElementById('confirmacion');

    const validarCampo = (campo) => {
      const wrapper = campo.closest('.field');
      if (!wrapper) return true;
      const valido = campo.checkValidity();
      wrapper.classList.toggle('has-error', !valido);
      return valido;
    };

    reservaForm.querySelectorAll('input[required], select[required]').forEach(campo => {
      campo.addEventListener('blur', () => validarCampo(campo));
      campo.addEventListener('input', () => {
        if (campo.closest('.field')?.classList.contains('has-error')) validarCampo(campo);
      });
    });

    reservaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const campos = reservaForm.querySelectorAll('input[required], select[required]');
      let todoValido = true;
      campos.forEach(campo => { if (!validarCampo(campo)) todoValido = false; });

      if (!todoValido) {
        reservaForm.querySelector('.has-error input, .has-error select')?.focus();
        return;
      }

      // Simulación de envío: en producción, conectar con el backend/API de reservas
      const nombre = document.getElementById('nombre')?.value || '';
      const fecha = document.getElementById('fecha')?.value || '';
      const hora = document.getElementById('hora')?.value || '';
      const comensales = document.getElementById('comensales')?.value || '';

      const resumen = document.getElementById('resumen-reserva');
      if (resumen) {
        const fechaFmt = fecha ? new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
        resumen.textContent = `${nombre.split(' ')[0]}, tu mesa para ${comensales} persona(s) el ${fechaFmt} a las ${hora} está en camino de confirmarse.`;
      }

      reservaForm.style.display = 'none';
      confirmacion?.classList.add('is-visible');
      confirmacion?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- Pestañas del menú (categorías) ---------- */
  const menuTabs = document.querySelectorAll('.menu-tab');
  if (menuTabs.length) {
    menuTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-target');
        menuTabs.forEach(t => t.setAttribute('aria-selected', 'false'));
        tab.setAttribute('aria-selected', 'true');
        const target = document.getElementById(targetId);
        if (target) {
          const y = target.getBoundingClientRect().top + window.pageYOffset - 96;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    });
  }

  /* ---------- Galería con lightbox ---------- */
  const galeriaBotones = Array.from(document.querySelectorAll('.galeria button'));
  const lightbox = document.getElementById('lightbox');
  if (galeriaBotones.length && lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const lightboxCaption = lightbox.querySelector('figcaption');
    let indiceActual = 0;

    const abrir = (i) => {
      indiceActual = i;
      const btn = galeriaBotones[i];
      const img = btn.querySelector('img');
      lightboxImg.src = img.src.replace(/w=\d+/, 'w=1400').replace(/q=\d+/, 'q=85');
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = btn.getAttribute('data-caption') || img.alt;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightbox.querySelector('.lightbox-close').focus();
    };

    const cerrar = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    const siguiente = () => abrir((indiceActual + 1) % galeriaBotones.length);
    const anterior = () => abrir((indiceActual - 1 + galeriaBotones.length) % galeriaBotones.length);

    galeriaBotones.forEach((btn, i) => btn.addEventListener('click', () => abrir(i)));
    lightbox.querySelector('.lightbox-close').addEventListener('click', cerrar);
    lightbox.querySelector('.lightbox-next').addEventListener('click', siguiente);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', anterior);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) cerrar(); });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') cerrar();
      if (e.key === 'ArrowRight') siguiente();
      if (e.key === 'ArrowLeft') anterior();
    });
  }

});
