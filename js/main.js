// Menu mobile
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });

  // Fecha o menu ao clicar em um link (mobile)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 760 && !link.classList.contains('dropdown-toggle')) {
        mainNav.classList.remove('open');
      }
    });
  });

  // Dropdowns no mobile: tocar para expandir
  mainNav.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 760) {
        e.preventDefault();
        toggle.parentElement.classList.toggle('open');
      }
    });
  });
}

// Slideshow
const slidesWrap = document.querySelector('.slideshow .slides');
if (slidesWrap) {
  const slides = Array.from(slidesWrap.querySelectorAll('img'));
  const prevBtn = document.querySelector('.slide-arrow.prev');
  const nextBtn = document.querySelector('.slide-arrow.next');
  const dotsWrap = document.querySelector('.slide-dots');
  let current = 0;

  function showSlide(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('active', idx === current));
    if (dotsWrap) {
      dotsWrap.querySelectorAll('button').forEach((d, idx) =>
        d.classList.toggle('active', idx === current));
    }
  }

  if (slides.length > 1) {
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(current + 1));

    if (dotsWrap) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', 'Slide ' + (i + 1));
        dot.addEventListener('click', () => showSlide(i));
        dotsWrap.appendChild(dot);
      });
      dotsWrap.querySelectorAll('button')[0].classList.add('active');
    }

    // Troca automática
    setInterval(() => showSlide(current + 1), 6000);
  } else {
    // Uma única imagem: oculta setas e dots
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    if (dotsWrap) dotsWrap.style.display = 'none';
  }
}

// Formulário de contato — Web3Forms (envia para contato.vterra@gmail.com)
const form = document.getElementById('contactForm');
if (form) {
  const okMsg = document.getElementById('formMsg');
  const errMsg = document.getElementById('formError');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    okMsg.style.display = 'none';
    errMsg.style.display = 'none';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    try {
      const data = new FormData(form);
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data
      });
      const json = await res.json();
      if (json.success) {
        okMsg.style.display = 'block';
        form.reset();
      } else {
        errMsg.style.display = 'block';
      }
    } catch (err) {
      errMsg.style.display = 'block';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar';
    }
  });
}
