/* АэроNova — модуль поиска и бронирования билетов */

const FLIGHTS_DB = [
  { id: 1, from: 'Москва', to: 'Санкт-Петербург', depart: '07:30', arrive: '09:00', duration: '1ч 30м', price: 4500, seats: 12, direct: true, baggage: true, class: 'economy' },
  { id: 2, from: 'Москва', to: 'Санкт-Петербург', depart: '12:15', arrive: '13:45', duration: '1ч 30м', price: 5200, seats: 8, direct: true, baggage: true, class: 'economy' },
  { id: 3, from: 'Москва', to: 'Санкт-Петербург', depart: '18:00', arrive: '19:30', duration: '1ч 30м', price: 8900, seats: 4, direct: true, baggage: true, class: 'business' },
  { id: 4, from: 'Москва', to: 'Казань', depart: '08:00', arrive: '09:45', duration: '1ч 45м', price: 5800, seats: 15, direct: true, baggage: true, class: 'economy' },
  { id: 5, from: 'Москва', to: 'Казань', depart: '14:30', arrive: '16:15', duration: '1ч 45м', price: 6200, seats: 6, direct: true, baggage: false, class: 'economy' },
  { id: 6, from: 'Москва', to: 'Сочи', depart: '06:45', arrive: '09:30', duration: '2ч 45м', price: 7500, seats: 20, direct: true, baggage: true, class: 'economy' },
  { id: 7, from: 'Москва', to: 'Сочи', depart: '11:00', arrive: '13:45', duration: '2ч 45м', price: 8200, seats: 10, direct: true, baggage: true, class: 'economy' },
  { id: 8, from: 'Москва', to: 'Сочи', depart: '16:20', arrive: '19:05', duration: '2ч 45м', price: 14500, seats: 3, direct: true, baggage: true, class: 'business' },
  { id: 9, from: 'Москва', to: 'Екатеринбург', depart: '09:15', arrive: '12:00', duration: '2ч 45м', price: 6800, seats: 18, direct: true, baggage: true, class: 'economy' },
  { id: 10, from: 'Москва', to: 'Новосибирск', depart: '07:00', arrive: '12:30', duration: '4ч 30м', price: 9800, seats: 14, direct: true, baggage: true, class: 'economy' },
  { id: 11, from: 'Москва', to: 'Дубай', depart: '10:30', arrive: '17:45', duration: '5ч 15м', price: 28500, seats: 9, direct: true, baggage: true, class: 'economy' },
  { id: 12, from: 'Москва', to: 'Дубай', depart: '22:00', arrive: '05:15', duration: '5ч 15м', price: 42000, seats: 5, direct: true, baggage: true, class: 'business' },
  { id: 13, from: 'Москва', to: 'Стамбул', depart: '08:45', arrive: '12:30', duration: '3ч 45м', price: 15600, seats: 11, direct: true, baggage: true, class: 'economy' },
  { id: 14, from: 'Санкт-Петербург', to: 'Москва', depart: '10:00', arrive: '11:30', duration: '1ч 30м', price: 4800, seats: 16, direct: true, baggage: true, class: 'economy' },
  { id: 15, from: 'Санкт-Петербург', to: 'Сочи', depart: '13:00', arrive: '16:30', duration: '3ч 30м', price: 9200, seats: 7, direct: false, baggage: true, class: 'economy' },
  { id: 16, from: 'Казань', to: 'Москва', depart: '11:00', arrive: '12:45', duration: '1ч 45м', price: 5500, seats: 22, direct: true, baggage: true, class: 'economy' },
  { id: 17, from: 'Москва', to: 'Алматы', depart: '06:00', arrive: '13:30', duration: '5ч 30м', price: 32000, seats: 8, direct: true, baggage: true, class: 'economy' },
  { id: 18, from: 'Москва', to: 'Минск', depart: '15:30', arrive: '17:00', duration: '1ч 30м', price: 7200, seats: 13, direct: true, baggage: true, class: 'economy' },
];

const CITIES = [...new Set(FLIGHTS_DB.flatMap(f => [f.from, f.to]))].sort();

document.addEventListener('DOMContentLoaded', () => {
  populateCitySelects();
  prefillFromURL();
  initSearchForms();
  renderAllFlights();
});

function populateCitySelects() {
  document.querySelectorAll('select[data-cities]').forEach(select => {
    CITIES.forEach(city => {
      const opt = document.createElement('option');
      opt.value = city;
      opt.textContent = city;
      select.appendChild(opt);
    });
  });
}

function prefillFromURL() {
  const params = new URLSearchParams(window.location.search);
  const to = params.get('to');
  const from = params.get('from');

  if (to) {
    document.querySelectorAll('[name="to"], #search-to, #hero-to').forEach(el => {
      el.value = to;
    });
  }
  if (from) {
    document.querySelectorAll('[name="from"], #search-from, #hero-from').forEach(el => {
      el.value = from;
    });
  }

  if (to || from) {
    searchFlights(getSearchParams());
  }
}

function getSearchParams(form) {
  const source = form || document.querySelector('.search-form');
  if (!source) return {};

  const getVal = name => {
    const el = source.querySelector(`[name="${name}"]`);
    return el ? el.value : '';
  };

  return {
    from: getVal('from'),
    to: getVal('to'),
    direct: source.querySelector('[name="direct"]')?.checked ?? false,
    baggage: source.querySelector('[name="baggage"]')?.checked ?? false,
    class: source.querySelector('[name="class"]')?.value || '',
  };
}

function searchFlights(params) {
  let results = [...FLIGHTS_DB];

  if (params.from) {
    results = results.filter(f => f.from.toLowerCase().includes(params.from.toLowerCase()));
  }
  if (params.to) {
    results = results.filter(f => f.to.toLowerCase().includes(params.to.toLowerCase()));
  }
  if (params.direct) {
    results = results.filter(f => f.direct);
  }
  if (params.baggage) {
    results = results.filter(f => f.baggage);
  }
  if (params.class) {
    results = results.filter(f => f.class === params.class);
  }

  renderFlights(results);
}

function renderFlights(flights) {
  const container = document.getElementById('flights-results');
  if (!container) return;

  if (flights.length === 0) {
    container.innerHTML = `
      <div class="empty-state animate visible">
        <div class="empty-state__icon">✈️</div>
        <p>Рейсы по вашему запросу не найдены.<br>Попробуйте изменить параметры поиска.</p>
      </div>`;
    return;
  }

  container.innerHTML = flights.map(f => `
    <div class="flight-card animate visible">
      <div class="flight-card__route">
        <div>
          <div class="flight-card__time">${f.depart}</div>
          <div class="flight-card__city">${f.from}</div>
        </div>
        <div class="flight-card__line"></div>
        <div>
          <div class="flight-card__time">${f.arrive}</div>
          <div class="flight-card__city">${f.to}</div>
        </div>
      </div>
      <div class="flight-card__duration">
        <div>${f.duration}</div>
        <div>${f.direct ? 'Прямой' : 'С пересадкой'}</div>
        <span class="flight-card__class">${f.class === 'business' ? 'Бизнес' : 'Эконом'}</span>
      </div>
      <div class="flight-card__price">
        <div class="flight-card__price-value">${f.price.toLocaleString('ru-RU')} ₽</div>
        <div class="flight-card__price-label">за пассажира</div>
        <div class="flight-card__seats">Осталось ${f.seats} мест</div>
        <button class="btn btn--primary btn--sm" style="margin-top:12px" onclick="selectFlight(${f.id})">Выбрать</button>
      </div>
    </div>
  `).join('');
}

function renderAllFlights() {
  const container = document.getElementById('flights-results');
  if (container && !window.location.search) {
    renderFlights(FLIGHTS_DB.slice(0, 6));
  }
}

function initSearchForms() {
  document.querySelectorAll('.search-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const params = getSearchParams(form);

      if (window.location.pathname.includes('schedule')) {
        searchFlights(params);
        document.getElementById('flights-results')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        const qs = new URLSearchParams();
        if (params.from) qs.set('from', params.from);
        if (params.to) qs.set('to', params.to);
        window.location.href = `schedule.html?${qs.toString()}`;
      }
    });
  });
}

function selectFlight(id) {
  const flight = FLIGHTS_DB.find(f => f.id === id);
  if (flight) {
    alert(`Вы выбрали рейс ${flight.from} → ${flight.to}\nВылет: ${flight.depart}\nСтоимость: ${flight.price.toLocaleString('ru-RU')} ₽\n\nПереход к оплате будет доступен после интеграции с системой бронирования.`);
  }
}

window.selectFlight = selectFlight;
window.searchFlights = searchFlights;
