/* АэроNova — основной JavaScript */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initScrollAnimations();
  initHeroSlideshow();
  initCarousel();
  initFAQ();
  initChatWidget();
  initForms();
  setActiveNav();
});

function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

function initMobileNav() {
  const toggle = document.querySelector('.nav__toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero__slide');
  if (slides.length < 2) return;

  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
}

function initCarousel() {
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.carousel__track');
  const slides = carousel.querySelectorAll('.carousel__slide');
  const prevBtn = carousel.querySelector('.carousel__btn--prev');
  const nextBtn = carousel.querySelector('.carousel__btn--next');
  if (!track || !slides.length) return;

  let index = 0;

  function getVisibleCount() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function updateCarousel() {
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, slides.length - visible);
    index = Math.min(index, maxIndex);
    const slideWidth = slides[0].offsetWidth + 24;
    track.style.transform = `translateX(-${index * slideWidth}px)`;
  }

  prevBtn?.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    updateCarousel();
  });

  nextBtn?.addEventListener('click', () => {
    const visible = getVisibleCount();
    index = Math.min(slides.length - visible, index + 1);
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
}

function initFAQ() {
  document.querySelectorAll('.faq__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq__item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}

function initChatWidget() {
  const widget = document.querySelector('.chat-widget');
  if (!widget) return;

  const toggle = widget.querySelector('.chat-widget__toggle');
  const input = widget.querySelector('.chat-widget__input input');
  const sendBtn = widget.querySelector('.chat-widget__input button');
  const body = widget.querySelector('.chat-widget__body');

  toggle?.addEventListener('click', () => widget.classList.toggle('open'));

  function sendMessage() {
    const text = input?.value.trim();
    if (!text || !body) return;

    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message chat-message--user';
    userMsg.textContent = text;
    body.appendChild(userMsg);

    input.value = '';

    setTimeout(() => {
      const reply = document.createElement('div');
      reply.className = 'chat-message';
      reply.textContent = 'Спасибо за обращение! Оператор ответит вам в ближайшее время. Среднее время ожидания — 2 минуты.';
      body.appendChild(reply);
      body.scrollTop = body.scrollHeight;
    }, 1000);

    body.scrollTop = body.scrollHeight;
  }

  sendBtn?.addEventListener('click', sendMessage);
  input?.addEventListener('keypress', e => {
    if (e.key === 'Enter') sendMessage();
  });
}

function initForms() {
  document.querySelectorAll('form[data-prevent-default]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const originalText = btn?.textContent;
      if (btn) {
        btn.textContent = 'Отправлено ✓';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
          form.reset();
        }, 3000);
      }
    });
  });
}

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* Карта направлений — клик по городу */
function initMapCities() {
  document.querySelectorAll('.map-city').forEach(city => {
    city.addEventListener('click', () => {
      const cityName = city.dataset.city;
      if (cityName) {
        window.location.href = `schedule.html?to=${encodeURIComponent(cityName)}`;
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initMapCities);

/* Калькулятор багажа */
function initBaggageCalc() {
  const form = document.getElementById('baggage-calc');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const extra = parseInt(document.getElementById('extra-bags')?.value || 0, 10);
    const weight = parseInt(document.getElementById('extra-weight')?.value || 0, 10);
    const flightClass = document.getElementById('bag-class')?.value || 'economy';

    const bagPrice = flightClass === 'business' ? 2500 : 3500;
    const weightPrice = flightClass === 'business' ? 400 : 600;

    const total = extra * bagPrice + Math.max(0, weight - extra * 23) * weightPrice;
    const resultEl = document.getElementById('baggage-result');
    if (resultEl) {
      resultEl.textContent = total > 0 ? `${total.toLocaleString('ru-RU')} ₽` : 'Бесплатно';
    }
  });
}

document.addEventListener('DOMContentLoaded', initBaggageCalc);

/* Подписка на направления */
function initSubscribe() {
  const form = document.getElementById('subscribe-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Спасибо! Вы подписаны на спецпредложения по выбранным направлениям.');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', initSubscribe);
