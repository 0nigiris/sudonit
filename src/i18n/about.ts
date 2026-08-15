// Content for the dedicated /about and /portfolio pages (localized, structured).
// RU is the source of truth; EN/ES are faithful, natural translations.
// Honest voice: personal strokes here are true and modest — capability, values
// and how Alexander works, NOT a life story. Keep every claim 1:1 with reality.

import type { Locale } from '../data/site';

/** A named value, reused for principles and capabilities. */
export interface Point {
  t: string; // title
  d: string; // detail
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  lead: string;
  intro: string[]; // paragraphs — who I am / how I work
  valuesTitle: string;
  values: Point[];
  canTitle: string;
  can: Point[];
  portfolioTitle: string;
  portfolioLead: string;
  portfolioCta: string;
}

/** A portfolio entry. `link` resolves to a real URL in the template. */
export interface PortfolioItem {
  tag: string; // small category label
  title: string;
  desc: string;
  link?: 'glasses' | 'home' | 'youtube' | 'creation'; // resolved at render
  photoId?: string; // real photo id (only shown if the file exists)
  status?: string; // honest "in progress" / "coming soon"
}

export interface PortfolioContent {
  eyebrow: string;
  title: string;
  lead: string;
  items: PortfolioItem[];
  skillsTitle: string;
  skills: string[]; // honest "what else I can do" tags — real skills, not fake work
  ctaTitle: string;
  ctaLead: string;
}

export const about: Record<Locale, AboutContent> = {
  ru: {
    eyebrow: 'Обо мне',
    title: 'Кто стоит за Sudonit',
    lead: 'Александр — из Аликанте. Техника и собственные проекты, на трёх языках.',
    intro: [
      'Меня зовут Александр. Мне нравится понимать, как устроены вещи: я разбираюсь в проблеме до самой сути и не спешу выбрасывать то, что ещё можно починить. Почти всему, что умею, я научился сам — по ходу реальных задач, а не по учебнику.',
      'Говорю на русском, английском и испанском, живу в Аликанте — одинаково спокойно объясню и местному клиенту, и тому, кому проще по-русски. Берусь только за то, в чём уверен, и честно скажу, если задача не моя.',
    ],
    valuesTitle: 'Почему со мной спокойно',
    values: [
      { t: 'Понятный язык', d: 'Объясняю простыми словами, что и почему. Без жаргона и снисходительности.' },
      { t: 'Ремонт, а не навязывание', d: 'Если вещь можно восстановить — восстанавливаю. Не предлагаю менять на новое без необходимости.' },
      { t: 'Честная цена', d: 'Сначала называю стоимость. Платите, когда всё работает.' },
    ],
    canTitle: 'Что я умею',
    can: [
      { t: 'Ремонт и настройка', d: 'Компьютеры, телефоны, системы — диагностика и восстановление.' },
      { t: 'Код', d: 'Сайты, боты, небольшие скрипты и автоматизация.' },
      { t: 'ИИ и нейросети', d: 'Настрою и научу пользоваться в работе и учёбе.' },
    ],
    portfolioTitle: 'Мои работы',
    portfolioLead: 'Что я уже сделал сам и над чем работаю сейчас.',
    portfolioCta: 'Смотреть портфолио',
  },
  en: {
    eyebrow: 'About me',
    title: 'Who is behind Sudonit',
    lead: 'Alexander — from Alicante. Tech and my own projects, in three languages.',
    intro: [
      "I'm Alexander. I like understanding how things work: I get to the root of a problem, and I don't throw something away before trying to fix it. Almost everything I can do I taught myself — through real tasks, not textbooks.",
      "I speak Russian, English and Spanish and live in Alicante — equally at ease explaining things to a local client or to someone who'd rather speak Russian. I only take on what I'm sure of, and I'll tell you plainly when a job isn't mine.",
    ],
    valuesTitle: 'Why you can relax with me',
    values: [
      { t: 'Plain language', d: 'I explain what and why in plain words. No jargon, no talking down.' },
      { t: "Repair, not upsell", d: "If something can be repaired, I repair it. I won't push a replacement you don't need." },
      { t: 'Honest price', d: 'I name the price first. You pay once it works.' },
    ],
    canTitle: 'What I can do',
    can: [
      { t: 'Repair & setup', d: 'Computers, phones, systems — diagnosis and recovery.' },
      { t: 'Code', d: 'Websites, bots, small scripts and automation.' },
      { t: 'AI & neural nets', d: "I'll set them up and teach you to use them for work and study." },
    ],
    portfolioTitle: 'My work',
    portfolioLead: "What I've already built myself, and what I'm working on now.",
    portfolioCta: 'See the portfolio',
  },
  es: {
    eyebrow: 'Sobre mí',
    title: 'Quién está detrás de Sudonit',
    lead: 'Alexander — de Alicante. Tecnología y proyectos propios, en tres idiomas.',
    intro: [
      'Me llamo Alexander. Me gusta entender cómo funcionan las cosas: voy a la raíz del problema y no tiro algo sin intentar repararlo antes. Casi todo lo que sé lo aprendí por mi cuenta — con tareas reales, no con libros de texto.',
      'Hablo ruso, inglés y español y vivo en Alicante — me manejo igual de bien explicando a un cliente local o a quien prefiere hablar en ruso. Solo acepto lo que domino, y te digo claro cuando un trabajo no es lo mío.',
    ],
    valuesTitle: 'Por qué estás tranquilo conmigo',
    values: [
      { t: 'Lenguaje claro', d: 'Te explico qué y por qué en palabras claras. Sin jerga ni condescendencia.' },
      { t: 'Reparo, no vendo de más', d: 'Si algo se puede reparar, lo reparo. No te empujo a cambiarlo sin necesidad.' },
      { t: 'Precio honesto', d: 'Primero te digo el precio. Pagas cuando funciona.' },
    ],
    canTitle: 'Qué sé hacer',
    can: [
      { t: 'Reparación y configuración', d: 'Ordenadores, móviles, sistemas — diagnóstico y recuperación.' },
      { t: 'Código', d: 'Webs, bots, pequeños scripts y automatización.' },
      { t: 'IA y redes neuronales', d: 'Las configuro y te enseño a usarlas para trabajo y estudio.' },
    ],
    portfolioTitle: 'Mi trabajo',
    portfolioLead: 'Lo que ya he hecho yo mismo y en lo que trabajo ahora.',
    portfolioCta: 'Ver el portafolio',
  },
};

export const portfolio: Record<Locale, PortfolioContent> = {
  ru: {
    eyebrow: 'Портфолио',
    title: 'Мои работы',
    lead: 'Собираю здесь то, что сделал сам, — и то, над чем работаю прямо сейчас. Пополняется.',
    items: [
      {
        tag: 'Своё железо',
        title: 'Умные очки Sudonit',
        desc: 'ИИ-очки, которые цепляются на любые обычные очки: камера, плата ESP32-S3, динамик. Пока концепт — собираю железо; на сайте есть 3D-разбор модуля.',
        link: 'glasses',
        photoId: 'e1',
        status: 'В разработке',
      },
      {
        tag: 'ИИ',
        title: 'Графика с нейросетями',
        desc: 'Изображения и визуал, собранные с помощью нейросетей, — в том числе в актуальной, трендовой стилистике. Больше примеров — в услуге «Создание и ИИ».',
        photoId: 'gen2',
        link: 'creation',
      },
      {
        tag: 'Сайт',
        title: 'Sudonit.com',
        desc: 'Сайт, на котором вы сейчас, — сделан с нуля, на трёх языках, без готовых шаблонов.',
        link: 'home',
      },
      {
        tag: 'Видео и монтаж',
        title: 'YouTube-канал',
        desc: 'Снимаю и монтирую сам: процесс, проекты, эксперименты. Живые примеры монтажа — прямо на канале.',
        link: 'youtube',
      },
      {
        tag: 'Бот',
        title: 'Discord-бот',
        desc: 'Написал бота под запрос другого сервера — ему он был нужен, я собрал и передал в работу.',
      },
      {
        tag: 'Бот',
        title: 'Telegram-бот',
        desc: 'Учебный бот, на котором разбирался с механикой ботов. Рабочий прототип; сейчас офлайн — закончился хостинг.',
      },
      {
        tag: 'Ремонт',
        title: 'Ремонт техники',
        desc: 'Работы были, но по просьбе клиентов я их не публикую — это чужие устройства и личные данные. Расскажу голосом или на примерах при разговоре.',
      },
    ],
    skillsTitle: 'Что я ещё умею',
    skills: [
      'Linux с нуля',
      'Автоматизация на Python',
      'Инструменты ИИ',
      'Компьютерная грамотность',
      'Три языка: RU · EN · ES',
    ],
    ctaTitle: 'Хотите что-то похожее?',
    ctaLead: 'Напишите — обсудим вашу задачу.',
  },
  en: {
    eyebrow: 'Portfolio',
    title: 'My work',
    lead: "A place for what I've built myself — and what I'm working on right now. Growing over time.",
    items: [
      {
        tag: 'My own hardware',
        title: 'Sudonit smart glasses',
        desc: 'AI glasses that clip onto any ordinary pair: camera, ESP32-S3 board, speaker. A concept for now — I\'m building the hardware; the site has a 3D breakdown of the module.',
        link: 'glasses',
        photoId: 'e1',
        status: 'In progress',
      },
      {
        tag: 'AI',
        title: 'Neural-net graphics',
        desc: 'Images and visuals put together with neural nets — including current, on-trend styles. More examples in the Creation & AI service.',
        photoId: 'gen2',
        link: 'creation',
      },
      {
        tag: 'Website',
        title: 'Sudonit.com',
        desc: "The site you're on now — built from scratch, in three languages, no off-the-shelf templates.",
        link: 'home',
      },
      {
        tag: 'Video & editing',
        title: 'YouTube channel',
        desc: 'I film and edit it all myself: the process, projects, experiments. Live examples of my editing are right on the channel.',
        link: 'youtube',
      },
      {
        tag: 'Bot',
        title: 'Discord bot',
        desc: 'I built a bot on request for another server that needed it — put it together and handed it over to run.',
      },
      {
        tag: 'Bot',
        title: 'Telegram bot',
        desc: 'A learning bot I used to get the hang of how bots work. A working prototype; offline now — the hosting ran out.',
      },
      {
        tag: 'Repair',
        title: 'Device repair',
        desc: "I've done the work, but I don't publish it at my clients' request — these are other people's devices and private data. I'll happily talk you through examples.",
      },
    ],
    skillsTitle: 'What else I can do',
    skills: [
      'Linux from scratch',
      'Python automation',
      'AI tools',
      'Computer literacy',
      'Three languages: RU · EN · ES',
    ],
    ctaTitle: 'Want something similar?',
    ctaLead: "Message me — let's talk it through.",
  },
  es: {
    eyebrow: 'Portafolio',
    title: 'Mi trabajo',
    lead: 'Reúno aquí lo que he hecho yo mismo — y en lo que trabajo ahora mismo. Se va ampliando.',
    items: [
      {
        tag: 'Hardware propio',
        title: 'Gafas inteligentes Sudonit',
        desc: 'Gafas con IA que se enganchan a unas gafas normales: cámara, placa ESP32-S3, altavoz. De momento es un concepto — estoy montando el hardware; en la web hay un despiece 3D del módulo.',
        link: 'glasses',
        photoId: 'e1',
        status: 'En desarrollo',
      },
      {
        tag: 'IA',
        title: 'Gráficos con redes neuronales',
        desc: 'Imágenes y visuales creados con redes neuronales — también en estilos actuales y de tendencia. Más ejemplos en el servicio «Creación e IA».',
        photoId: 'gen2',
        link: 'creation',
      },
      {
        tag: 'Web',
        title: 'Sudonit.com',
        desc: 'La web en la que estás ahora — hecha desde cero, en tres idiomas, sin plantillas.',
        link: 'home',
      },
      {
        tag: 'Vídeo y montaje',
        title: 'Canal de YouTube',
        desc: 'Grabo y monto todo yo mismo: el proceso, proyectos, experimentos. Ejemplos de montaje en vivo, directamente en el canal.',
        link: 'youtube',
      },
      {
        tag: 'Bot',
        title: 'Bot de Discord',
        desc: 'Hice un bot a petición de otro servidor que lo necesitaba — lo monté y lo entregué para su uso.',
      },
      {
        tag: 'Bot',
        title: 'Bot de Telegram',
        desc: 'Un bot de práctica con el que aprendí cómo funcionan los bots. Un prototipo funcional; ahora sin conexión — se acabó el hosting.',
      },
      {
        tag: 'Reparación',
        title: 'Reparación de equipos',
        desc: 'He hecho trabajos, pero no los publico a petición de los clientes — son equipos ajenos y datos personales. Te cuento ejemplos encantado al hablar.',
      },
    ],
    skillsTitle: 'Qué más sé hacer',
    skills: [
      'Linux desde cero',
      'Automatización con Python',
      'Herramientas de IA',
      'Alfabetización informática',
      'Tres idiomas: RU · EN · ES',
    ],
    ctaTitle: '¿Quieres algo parecido?',
    ctaLead: 'Escríbeme y lo hablamos.',
  },
};

export function aboutT(locale: Locale): AboutContent {
  return about[locale] ?? about.ru;
}
export function portfolioT(locale: Locale): PortfolioContent {
  return portfolio[locale] ?? portfolio.ru;
}
