# АэроNova — сайт авиакомпании

Современный многостраничный сайт авиакомпании **АэроNova** с адаптивным дизайном, анимациями и демо-системой поиска билетов.

## Фирменные цвета

| Цвет | HEX | Назначение |
|------|-----|------------|
| Тёмно-синий | `#0D2B5E` | Основной, заголовки |
| Голубой | `#1E88E5` | Акцент, кнопки, ссылки |
| Золотой | `#F5A623` | CTA-кнопки, бейджи |
| Светлый фон | `#F8FAFC` | Фон страниц |

## Структура сайта

- `index.html` — Главная (hero, поиск, преимущества, акции)
- `schedule.html` — Расписание и билеты (поиск, результаты, FAQ)
- `destinations.html` — Направления (карта, карточки городов, гид)
- `about.html` — О компании (история, миссия, авиапарк, команда)
- `services.html` — Услуги (классы, питание, багаж, лояльность)
- `contacts.html` — Контакты (форма, чат, документы)

## Локальный запуск

Откройте `index.html` в браузере или запустите локальный сервер:

```bash
# Python
python -m http.server 8080

# Node.js (если установлен npx)
npx serve .
```

Сайт будет доступен по адресу `http://localhost:8080`

## Публикация на GitHub Pages

### 1. Создайте репозиторий на GitHub

1. Зайдите на [github.com](https://github.com) и нажмите **New repository**
2. Назовите репозиторий, например: `aeronova`
3. Выберите **Public**
4. Нажмите **Create repository**

### 2. Загрузите проект

В папке проекта выполните команды (замените `YOUR_USERNAME` на ваш логин GitHub):

```bash
git init
git add .
git commit -m "Initial commit: АэроNova airline website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aeronova.git
git push -u origin main
```

### 3. Включите GitHub Pages

1. Откройте репозиторий на GitHub
2. Перейдите в **Settings** → **Pages**
3. В разделе **Source** выберите **Deploy from a branch**
4. Branch: **main**, Folder: **/ (root)**
5. Нажмите **Save**

Через 1–2 минуты сайт будет доступен по адресу:

```
https://YOUR_USERNAME.github.io/aeronova/
```

## Технологии

- HTML5, CSS3, JavaScript (vanilla)
- Адаптивная вёрстка (mobile-first)
- Scroll-анимации (Intersection Observer)
- Schema.org микроразметка для SEO
- Демо-модуль бронирования (`js/booking.js`)

## Лицензия

Учебный проект. Свободное использование.
