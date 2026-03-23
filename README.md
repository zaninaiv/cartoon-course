# Английский для детей в мультфильмах

Сайт-анонс курса английского языка для детей 9–13 лет.

## Стек

- **Vite** + **React 18**
- CSS-модули (`.module.css`) для каждого компонента
- Google Fonts: Nunito + Baloo 2

## Структура проекта

```
src/
├── components/
│   ├── Navbar.jsx / Navbar.module.css      # Фиксированная навигация
│   ├── Hero.jsx   / Hero.module.css        # Главный экран
│   ├── ForWhom.jsx / ForWhom.module.css    # Для кого курс
│   ├── Inside.jsx / Inside.module.css      # Что будет на курсе
│   ├── Program.jsx / Program.module.css    # Программа занятий
│   ├── Why.jsx    / Why.module.css         # Почему нравится
│   ├── How.jsx    / How.module.css         # Как проходят занятия
│   ├── Price.jsx  / Price.module.css       # Стоимость
│   └── Footer.jsx / Footer.module.css      # Подвал
├── hooks/
│   └── useReveal.js                        # Scroll-анимации
├── styles/
│   └── global.css                          # Глобальные переменные и базовые стили
├── App.jsx
└── main.jsx
```

## Быстрый старт

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Цветовая палитра

| Роль       | Цвет      |
|------------|-----------|
| Основной   | `#22C55E` |
| Акцент     | `#3B82F6` |
| Доп.       | `#FACC15` |
| Фон        | `#F9FAFB` |
| Кнопка     | `#F97316` |
