# Nothing — Responsive Landing Page

Адаптивний промо-лендінг бренду **Nothing** (`Phone (1)`, `Ear (2)`, `Ear (stick)` та аксесуари), розроблений за підходом **Mobile First** для брейкпоінтів `320px`, `744px` та `1260px` без використання JavaScript.

## Посилання

- **Live Demo (GitHub Pages):** https://Roman-Tsp8.github.io/landing-nothing/
- **Макет у Figma:** [Nothing — Responsive (`v2 Nothing`)](https://www.figma.com/design/ZMpmNEBMsLPHJF7GyoHu2f/Keepsake-%E2%80%94-Responsive?node-id=0-1&p=f)

## Технології та архітектура

- **Збірка:** Vite + Vituum (Pug, SCSS, PostCSS, Autoprefixer, CSSNano)
- **Архітектура стилів:** ITCSS (`1-settings` → `7-utilities`) у поєднанні з BEM (`c-*`, `o-*`, `u-*`)
- **Адаптивна сітка:** CSS Grid на `2` (320px), `6` (744px) та `12` (1260px) колонок з асиметричними рядами категорій (`8+4` / `4+8`)
- **Інтерактивність без JS:** повноекранне меню-оверлей на `:target`, анімовані підкреслення, стани кнопок і полів форми (`:hover`, `:focus-visible`, `:not(:placeholder-shown)`, `:user-invalid`)
- **Оптимізація графіки:** векторні SVG-іконки (`currentColor`) та автоматична генерація форматів **AVIF**, **WebP** і **JPG** (`400px`, `800px`, `1200px`, `1920px`) через скрипт `scripts/images.js` (`sharp`)
- **Контроль якості та CI/CD:** Stylelint (BEM-правила), Prettier, Husky, Commitlint, lint-staged та автодеплой на GitHub Pages через GitHub Actions

## Локальний запуск

```bash
npm install
npm run images   # генерація AVIF / WebP / JPG із images-src/
npm run dev      # запуск локального сервера розробки
npm run lint     # перевірка SCSS через Stylelint
npm run build    # виробнича збірка у директорію dist/
```

## Перевірка якості

- **PerfectPixel:** верстку звірено з макетом Figma на ширинах `320px`, `744px` та `1260px`
- **W3C HTML & CSS Validator:** розмітка та стилі пройшли перевірку без помилок
- **Google PageSpeed Insights:** перевірено показники Performance, Accessibility, Best Practices та SEO
