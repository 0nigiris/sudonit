# Sudonit

Сайт Александра из Аликанте: [sudonit.com](https://sudonit.com). Ремонт техники, занятия, картинки и сайты на заказ,
а также мои программы с открытым кодом: JustDay, JII, Filin, Jancher и AlloRU.

Русский, English (`/en/`), español (`/es/`).

## Как устроено

- [Astro](https://astro.build), статическая сборка, обычный CSS, около 12 КБ своего JavaScript без сжатия.
- Цены и проекты: `src/data/site.ts`. Тексты на трёх языках: `src/data/ui.ts`, шаги, случаи и вопросы: `src/data/more.ts`.
- Ноутбук на главной собран из HTML и CSS, разбирается прокруткой и островком: `src/components/Laptop.astro`, `src/scripts/site.ts`.
- Без JavaScript и при уменьшенной анимации показывается неподвижная версия с теми же текстами и ссылками.
- Стекло: размытие фона везде, преломление только в Chromium на компьютере (функция `lens` в `site.ts`). Приём подсмотрен в [shuding/liquid-glass](https://github.com/shuding/liquid-glass) (MIT), код свой.
- Фото: положите файл `portrait`, `repair`, `tutoring`, `creation`, `bench`, `phones`, `files`, `code`, `video`, `web` или `sample1`–`sample4` (jpg, png, webp) в `src/assets/photos/`, место под него появится само.
- Настоящие фото «до и после» (`before1`/`after1`…) и видео JustDay (`public/video/justday.mp4`): как снять, в `docs/photo-prompts.md`.
- Тема: как в системе или выбранная в меню островка (хранится в localStorage).
- Прошлая версия сайта: `archive/site-2026-06/`.

```sh
npm install
npm run dev
npm run build
```

Push в `master` публикует сайт через GitHub Actions.

Шрифт AlloRU (SIL OFL 1.1, лицензия в `public/fonts/OFL.txt`). Обои на снимках JustDay: MacTahoe, vinceliuice, CC BY-SA 4.0.
