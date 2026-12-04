# BL@CK:LOTUS — сайт + Press Kit

Тёмный неоновый сайт диджея BL@CK:LOTUS: техно и хаус, чёрный лотос, глитч-фризы, 3D-параллакс, эмбиент-дрон и полноценный Electronic Press Kit.

## Структура

```
index.html            — главная (герой, о нём, звук, даты, booking)
presskit.html         — Press Kit / EPK (био RU+EN, фото, райдер, контакты)
assets/
  lotus-hero.jpg      — твоя картинка (фон героя + фото для прессы)
  lotus-portrait.jpg  — портретный кроп 4:5
  lotus-dark.jpg      — затемнённый фон секций
  og-image.jpg        — обложка для соцсетей (1200×630)
  lotus-emblem*.png   — неоновая эмблема лотоса (512 / 1600 / dark)
  black-lotus-epk.pdf — PDF-версия пресс-кита (2 страницы, A4)
  favicon.png
css/style.css         — вся тема
js/main.js            — частицы, параллакс, фризы, эмбиент-дрон
```

## Что заменить (ищи `TODO` в HTML)

1. **Ссылки на миксы** — в блоке «Звук» замени `#` на ссылки SoundCloud / YouTube.
2. **Соцсети** — SoundCloud, Instagram, Beatport, Bandcamp, RA в `index.html` и `presskit.html`.
3. **Email** — сейчас заглушки `booking@blacklotus.dj` / `press@blacklotus.dj`.
4. **Даты** — блок «Даты», строки `20__ — TBA`.
5. **Фото себя** — когда появятся живые фото, просто переложи их в `assets/` и поменяй `src` (герой: `.hero-bg` в `style.css` и `.frame-neon img` в `index.html`).

## Фишки

- **❄ FRZ** (внизу справа) — режим фриза: останавливает все анимации + случайные «замороженные кадры» с глитч-стробом.
- **◉ AMB** — генеративный тёмный эмбиент-дрон на WebAudio (без файлов).
- 3D-параллакс героя мышью, наклон карточек, частицы-светлячки, глитч-заголовок.

## Публикация

Статика — подойдёт любой бесплатный хостинг:

- **GitHub Pages**: Settings → Pages → deploy from branch (root).
- **Netlify / Vercel**: перетащить папку в интерфейс — готово.

Домен вида `blacklotus.dj` прикручивается в настройках хостинга.
