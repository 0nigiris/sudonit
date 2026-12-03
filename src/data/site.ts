// Всё, что меняется чаще вёрстки: контакты, цены, проекты. Тексты идут тройками [RU, EN, ES].
export type T = readonly [string, string, string];
export const LOCALES = ['ru', 'en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const NAMES: Record<Locale, string> = { ru: 'Русский', en: 'English', es: 'Español' };
export const tr = (l: Locale) => (t: T) => t[LOCALES.indexOf(l)];
export const path = (l: Locale, p = '') => (l === 'ru' ? '/' : `/${l}/`) + (p ? `${p}/` : '');

export const BRAND = 'Sudonit';
export const ME: T = ['Александр', 'Alexander', 'Alexander'];
/** Возраст на странице «Обо мне». null = строка не показывается. */
export const AGE: number | null = 15;

export const EMAIL = 'fixkraftmine@gmail.com';
export const wa = (msg = '') => 'https://wa.me/34691809846' + (msg ? `?text=${encodeURIComponent(msg)}` : '');
export const TG = 'https://t.me/Sudonit';
export const MAIL = `mailto:${EMAIL}`;

type Item = { n: T; p: number };
export type Service = {
  key: string; layer: T; name: T; lead: T; short: T; unit: 'from' | 'hour'; min: number;
  groups: { t: T; items: Item[] }[]; notes: T[]; top?: string[];
};
const i = (p: number, ru: string, en: string, es: string): Item => ({ p, n: [ru, en, es] });

export const SERVICES: Service[] = [
  {
    key: 'repair', unit: 'from', min: 10,
    // Десять частых: начало русского названия. Остальное на странице под «Все работы».
    top: ['Ускорить медленный', 'Почистить от пыли', 'Переустановить', 'Поставить быстрый', 'Заменить экран', 'Восстановить разъём', 'Заменить батарею', 'Перенести всё', 'Попробовать вернуть', 'Подключить принтер'],
    layer: ['Плата', 'The board', 'La placa'],
    name: ['Ремонт и настройка', 'Repair and setup', 'Reparación y configuración'],
    short: ['Компьютеры, телефоны, консоли и домашняя техника', 'Computers, phones, consoles and home devices', 'Ordenadores, móviles, consolas y aparatos de casa'],
    lead: ['Опишите, что случилось, обычными словами. Я посмотрю, назову цену и начну только после вашего согласия.', 'Tell me what happened in your own words. I take a look, name the price and start only after you agree.', 'Cuéntame qué ha pasado con tus palabras. Lo miro, te digo el precio y empiezo solo si te parece bien.'],
    groups: [
      { t: ['Компьютеры и ноутбуки', 'Computers and laptops', 'Ordenadores y portátiles'], items: [
        i(25, 'Ускорить медленный компьютер', 'Speed up a slow computer', 'Acelerar un ordenador lento'),
        i(35, 'Полная чистка и настройка', 'Full clean-up and setup', 'Limpieza y configuración completas'),
        i(45, 'Переустановить систему', 'Reinstall the system', 'Reinstalar el sistema'),
        i(30, 'Поставить быстрый диск SSD', 'Fit a fast SSD', 'Instalar un disco SSD rápido'),
        i(45, 'Заменить экран ноутбука', 'Replace a laptop screen', 'Cambiar la pantalla del portátil'),
        i(30, 'Почистить от пыли, если шумит и греется', 'Clean out dust when it is loud and hot', 'Limpiar el polvo si hace ruido y se calienta'),
        i(40, 'Восстановить разъём зарядки', 'Repair the charging port', 'Reparar el conector de carga'),
        i(25, 'Перепаять разъём или кнопку', 'Re-solder a port or a button', 'Resoldar un conector o un botón'),
        i(50, 'Собрать новый компьютер', 'Build a new computer', 'Montar un ordenador nuevo'),
        i(30, 'Оживить старый ноутбук на Linux', 'Revive an old laptop with Linux', 'Revivir un portátil viejo con Linux'),
      ] },
      { t: ['Телефоны и консоли', 'Phones and consoles', 'Móviles y consolas'], items: [
        i(40, 'Заменить батарею телефона', 'Replace a phone battery', 'Cambiar la batería del móvil'),
        i(15, 'Ускорить телефон', 'Speed up a phone', 'Acelerar el móvil'),
        i(20, 'Перенести всё на новый телефон', 'Move everything to a new phone', 'Pasar todo a un móvil nuevo'),
        i(10, 'Наклеить защитное стекло', 'Fit a screen protector', 'Poner un cristal protector'),
        i(30, 'Убрать шум консоли или дрейф стика', 'Fix a loud console or stick drift', 'Arreglar el ruido de la consola o el stick'),
      ] },
      { t: ['Файлы и доступ', 'Files and access', 'Archivos y acceso'], items: [
        i(30, 'Попробовать вернуть пропавшие файлы', 'Try to recover lost files', 'Intentar recuperar archivos perdidos'),
        i(20, 'Вернуть доступ к вашему аккаунту', 'Regain access to your account', 'Recuperar el acceso a tu cuenta'),
        i(15, 'Настроить почту', 'Set up email', 'Configurar el correo'),
        i(20, 'Приватность и родительский контроль', 'Privacy and parental controls', 'Privacidad y control parental'),
      ] },
      { t: ['Дом', 'Home', 'Casa'], items: [
        i(15, 'Подключить принтер', 'Connect a printer', 'Conectar una impresora'),
        i(20, 'Настроить Smart TV или приставку', 'Set up a smart TV or a streaming box', 'Configurar una Smart TV o un reproductor'),
        i(25, 'Настроить умный дом', 'Set up a smart home', 'Configurar el hogar inteligente'),
      ] },
    ],
    notes: [
      ['Перед серьёзной работой делаю резервную копию', 'I make a backup before any serious work', 'Hago una copia de seguridad antes de un trabajo serio'],
      ['Не получилось решить, платить не нужно', 'If I cannot solve it, you do not pay', 'Si no lo resuelvo, no pagas'],
      ['Детали оплачиваются отдельно, цену узнаёте заранее', 'Parts are paid separately and you know the price beforehand', 'Las piezas se pagan aparte y sabes el precio de antemano'],
      ['Лично в Аликанте или удалённо через TeamViewer и AnyDesk', 'In person in Alicante or remotely with TeamViewer and AnyDesk', 'En persona en Alicante o a distancia con TeamViewer y AnyDesk'],
    ],
  },
  {
    key: 'tutoring', unit: 'hour', min: 7,
    layer: ['Клавиатура', 'The keyboard', 'El teclado'],
    name: ['Занятия', 'Lessons', 'Clases'],
    short: ['Школьные предметы, программирование, Linux', 'School subjects, coding, Linux', 'Asignaturas, programación, Linux'],
    lead: ['Разбираем то, что не идёт, на простых примерах. В технических темах сразу делаем что-то рабочее.', 'We work through what is not clicking with simple examples. In technical topics we build something that works from day one.', 'Vemos lo que cuesta con ejemplos sencillos. En temas técnicos hacemos algo que funciona desde el primer día.'],
    groups: [
      { t: ['Школьные предметы', 'School subjects', 'Asignaturas'], items: [
        i(7, 'Математика до 3º ESO', 'Maths up to 3º ESO', 'Matemáticas hasta 3º ESO'),
        i(7, 'Физика до 3º ESO', 'Physics up to 3º ESO', 'Física hasta 3º ESO'),
      ] },
      { t: ['Компьютеры', 'Computers', 'Informática'], items: [
        i(7, 'Программирование с нуля: HTML, CSS, JavaScript, Python', 'Coding from scratch: HTML, CSS, JavaScript, Python', 'Programación desde cero: HTML, CSS, JavaScript, Python'),
        i(7, 'Linux с нуля', 'Linux from scratch', 'Linux desde cero'),
        i(7, 'Нейросети для работы и учёбы', 'AI for work and study', 'IA para el trabajo y el estudio'),
        i(7, 'Компьютерная грамотность', 'Computer basics', 'Informática básica'),
      ] },
    ],
    notes: [
      ['Любой возраст и уровень', 'Any age and level', 'Cualquier edad y nivel'],
      ['Разово, чтобы разобрать одну тему, или курсом', 'One-off for a single topic, or as a course', 'Puntual para un tema o como curso'],
      ['Онлайн или лично в Аликанте', 'Online or in person in Alicante', 'Online o en persona en Alicante'],
    ],
  },
  {
    key: 'creation', unit: 'from', min: 15,
    layer: ['Экран', 'The screen', 'La pantalla'],
    name: ['Картинки, видео, сайты', 'Images, video, websites', 'Imágenes, vídeo, webs'],
    short: ['Делаю сам и с помощью нейросетей', 'Made by me, with the help of AI', 'Lo hago yo, con ayuda de la IA'],
    lead: ['Показываю черновик до оплаты, правим вместе, исходники остаются у вас.', 'I show a draft before you pay, we adjust it together and the source files are yours.', 'Te enseño un borrador antes de pagar, lo ajustamos juntos y los archivos originales son tuyos.'],
    groups: [
      { t: ['Картинки', 'Images', 'Imágenes'], items: [
        i(15, 'ИИ-фото, аватар или портрет', 'AI photo, avatar or portrait', 'Foto con IA, avatar o retrato'),
        i(20, 'Баннер, карточка товара или обложка', 'Banner, product card or cover', 'Banner, ficha de producto o portada'),
        i(20, 'Оформление канала', 'Channel branding', 'Imagen de canal'),
      ] },
      { t: ['Видео', 'Video', 'Vídeo'], items: [
        i(20, 'Монтаж для соцсетей', 'Editing for social media', 'Montaje para redes'),
        i(25, 'Ролик под тренд', 'A clip that follows a trend', 'Clip de tendencia'),
        i(30, 'ИИ-видео и анимация', 'AI video and animation', 'Vídeo y animación con IA'),
      ] },
      { t: ['Сайты и реклама', 'Websites and ads', 'Webs y publicidad'], items: [
        i(60, 'Простой сайт', 'A simple website', 'Una web sencilla'),
        i(20, 'Рекламный креатив', 'Ad creative', 'Creatividad publicitaria'),
        i(30, 'Презентация', 'Presentation', 'Presentación'),
      ] },
      { t: ['Обучение', 'Learning', 'Aprender'], items: [
        i(20, 'Научу пользоваться нейросетями', 'Learn to use AI tools', 'Aprende a usar la IA'),
      ] },
    ],
    notes: [
      ['Черновик до оплаты', 'A draft before you pay', 'Borrador antes de pagar'],
      ['Исходники остаются у вас', 'The source files are yours', 'Los archivos originales son tuyos'],
      ['Предупреждаю, если материал сделан нейросетью', 'I tell you when something was made with AI', 'Te aviso cuando algo está hecho con IA'],
    ],
  },
];

export type Project = {
  key: string; name: string; kind: T; lead: T; repo: string; meta: T; install?: string;
  facts: { t: T; d: T }[]; need?: T; stopped?: boolean; note?: T;
};
export const PROJECTS: Project[] = [
  {
    key: 'justday', name: 'JustDay', repo: 'JustDay',
    kind: ['Ассистент для Linux', 'An assistant for Linux', 'Un asistente para Linux'],
    lead: ['Попросите голосом или с клавиатуры. Он открывает программы, ставит софт, пишет письма и включает музыку, а ответ показывает в островке наверху экрана.', 'Ask by voice or keyboard. It opens apps, installs software, writes mail and plays music, and answers in an island at the top of the screen.', 'Pídelo por voz o con el teclado. Abre programas, instala software, escribe correos y pone música, y responde en una isla en lo alto de la pantalla.'],
    meta: ['Версия 0.9.0, GPL-3.0', 'Version 0.9.0, GPL-3.0', 'Versión 0.9.0, GPL-3.0'],
    install: 'curl -fsSL https://raw.githubusercontent.com/0nigiris/JustDay/main/install.sh | bash',
    facts: [
      { t: ['Компьютер', 'Your computer', 'Tu ordenador'], d: ['«Установи OBS» ставит программу из самого надёжного источника. Нажимает кнопки внутри других окон, переключает программы, запускает игры.', '“Install OBS” installs it from the most trusted source. It presses buttons inside other windows, switches apps and starts games.', '«Instala OBS» lo instala desde la fuente más fiable. Pulsa botones dentro de otras ventanas, cambia de programa y abre juegos.'] },
      { t: ['Музыка и видео', 'Music and video', 'Música y vídeo'], d: ['Играет в собственном плеере островка. Второй раз песня идёт с диска, даже без интернета.', 'Plays in the island’s own player. The second time a song comes from disk, even offline.', 'Suena en el reproductor de la isla. La segunda vez la canción sale del disco, incluso sin internet.'] },
      { t: ['Почта и день', 'Mail and your day', 'Correo y tu día'], d: ['Письма читает локальная модель. Сообщение сначала видно на островке и уходит только после вашего «да».', 'A local model reads your mail. A message appears on the island first and goes out only after your yes.', 'Un modelo local lee tu correo. El mensaje se ve primero en la isla y sale solo tras tu sí.'] },
      { t: ['С телефона', 'From your phone', 'Desde el móvil'], d: ['Те же просьбы и тот же плеер с телефона. Выключенный компьютер можно разбудить.', 'The same requests and player from your phone. A computer that is off can be woken up.', 'Las mismas peticiones y reproductor desde el móvil. Se puede encender un ordenador apagado.'] },
      { t: ['Приватность', 'Privacy', 'Privacidad'], d: ['Речь распознаётся на вашем компьютере. Пароль вводится только в системном окне, ассистент его не видит.', 'Speech is recognised on your computer. Your password goes only into the system dialog and the assistant never sees it.', 'La voz se reconoce en tu ordenador. La contraseña se escribe solo en el diálogo del sistema y el asistente no la ve.'] },
      { t: ['Модели', 'Models', 'Modelos'], d: ['Claude, бесплатные облачные или локальные через Ollama. Кончился лимит у одной, работу продолжает следующая.', 'Claude, free cloud models or local ones through Ollama. When one hits its limit the next carries on.', 'Claude, modelos gratuitos en la nube o locales con Ollama. Si uno llega a su límite, sigue el siguiente.'] },
    ],
    need: ['Для островка нужны KDE Plasma 6 на Wayland и PipeWire. Видеокарта NVIDIA по желанию. Без микрофона работает по тексту.', 'The island needs KDE Plasma 6 on Wayland and PipeWire. An NVIDIA GPU is optional. Without a microphone it works by text.', 'La isla necesita KDE Plasma 6 en Wayland y PipeWire. La GPU NVIDIA es opcional. Sin micrófono funciona por texto.'],
  },
  {
    key: 'jii', name: 'JII', repo: 'JII',
    kind: ['Установщик программ для Linux', 'A software installer for Linux', 'Un instalador para Linux'],
    lead: ['Вы называете программу. JII ищет её в 17 источниках, выбирает лучший вариант и объясняет почему.', 'You name a program. JII searches 17 sources, picks the best option and explains why.', 'Tú dices el programa. JII busca en 17 fuentes, elige la mejor opción y explica por qué.'],
    meta: ['Бета 0.1.21, GPL-3.0, Rust', 'Beta 0.1.21, GPL-3.0, Rust', 'Beta 0.1.21, GPL-3.0, Rust'],
    install: 'curl -fsSL https://sudonit.com/install.sh | sh',
    facts: [
      { t: ['Объясняет выбор', 'Explains its choice', 'Explica la elección'], d: ['Показывает источник, версию и причину, прежде чем что-то поставить.', 'Shows the source, the version and the reason before installing anything.', 'Muestra la fuente, la versión y el motivo antes de instalar nada.'] },
      { t: ['Без лишних прав', 'No extra rights', 'Sin permisos de más'], d: ['Никогда не работает целиком от суперпользователя. Под sudo уходят только нужные шаги.', 'It never runs fully as root. Only the steps that need it go through sudo.', 'Nunca se ejecuta entero como root. Solo los pasos necesarios pasan por sudo.'] },
      { t: ['Один файл', 'One file', 'Un solo archivo'], d: ['Статическая программа для x86_64 и aarch64. Контрольная сумма проверяется при установке.', 'A static binary for x86_64 and aarch64. The installer verifies its checksum.', 'Un binario estático para x86_64 y aarch64. El instalador comprueba su suma.'] },
    ],
  },
  {
    key: 'filin', name: 'Filin', repo: 'Filin',
    kind: ['Сторож для компьютера', 'A watchman for your computer', 'Un vigilante para tu ordenador'],
    lead: ['Вы отошли и оставили экран включённым. При первом касании мыши или клавиатуры Филин запирает экран и делает четыре снимка с вебкамеры.', 'You step away with the screen on. At the first touch of the mouse or keyboard Filin locks the screen and takes four webcam shots.', 'Te alejas con la pantalla encendida. Al primer toque del ratón o teclado, Filin bloquea la pantalla y hace cuatro fotos con la webcam.'],
    meta: ['Linux и Windows, GPL-3.0, Python', 'Linux and Windows, GPL-3.0, Python', 'Linux y Windows, GPL-3.0, Python'],
    install: 'pipx install git+https://github.com/0nigiris/Filin',
    facts: [
      { t: ['Снимки остаются у вас', 'Shots stay with you', 'Las fotos se quedan contigo'], d: ['Они лежат в папке с изображениями на вашем компьютере.', 'They are kept in your pictures folder on your own computer.', 'Se guardan en tu carpeta de imágenes, en tu propio ordenador.'] },
      { t: ['Один раз', 'Once', 'Una vez'], d: ['Сработал и вышел. Права администратора не нужны.', 'It fires once and exits. No admin rights needed.', 'Se activa una vez y termina. No necesita permisos de administrador.'] },
      { t: ['Своим компьютером', 'On your own computer', 'En tu propio ordenador'], d: ['Пользуйтесь на своём компьютере и предупреждайте тех, кто им пользуется: снимки людей без их ведома могут нарушать закон.', 'Use it on your own computer and tell the people who share it: photographing people without their knowledge can be illegal.', 'Úsalo en tu propio ordenador y avisa a quien lo comparta: fotografiar a personas sin que lo sepan puede ser ilegal.'] },
    ],
  },
  {
    key: 'jancher', name: 'Jancher', repo: 'Jancher',
    kind: ['Домашний экран для Android', 'A home screen for Android', 'Una pantalla de inicio para Android'],
    lead: ['Лаунчер с жестами. Вместо сетки иконок список того, чем вы пользуетесь, и поиск в одно движение.', 'A launcher driven by gestures. A list of what you use replaces the icon grid, and search is one swipe away.', 'Un lanzador con gestos. Una lista de lo que usas en lugar de la cuadrícula, y la búsqueda a un gesto.'],
    meta: ['Версия 0.3.1, ранняя разработка, GPL-3.0, Android 12+', 'Version 0.3.1, early development, GPL-3.0, Android 12+', 'Versión 0.3.1, desarrollo inicial, GPL-3.0, Android 12+'],
    facts: [
      { t: ['Всё на телефоне', 'All on the phone', 'Todo en el móvil'], d: ['Нет аккаунтов, облака и телеметрии.', 'No accounts, cloud or telemetry.', 'Sin cuentas, nube ni telemetría.'] },
      { t: ['Группы как вам удобно', 'Groups your way', 'Grupos a tu manera'], d: ['Состав, порядок, вид и вложенность настраиваются. Приложение может лежать в нескольких местах сразу.', 'Contents, order, look and nesting are yours to set. An app can live in several places at once.', 'Contenido, orden, aspecto y niveles se ajustan. Una app puede estar en varios sitios a la vez.'] },
    ],
  },
  {
    key: 'allo', name: 'AlloRU', repo: 'AlloRU',
    kind: ['Шрифт с кириллицей', 'A typeface with Cyrillic', 'Una tipografía con cirílico'],
    lead: ['Я добавил в шрифт Allo русский, украинский и белорусский алфавиты: 80 букв во всех мастерах. Этот сайт набран им.', 'I added the Russian, Ukrainian and Belarusian alphabets to Allo: 80 letters in every master. This site is set in it.', 'Añadí a Allo los alfabetos ruso, ucraniano y bielorruso: 80 letras en todos los másteres. Esta web lo usa.'],
    meta: ['18 начертаний и вариативный файл, OFL-1.1', '18 styles and a variable file, OFL-1.1', '18 estilos y un archivo variable, OFL-1.1'],
    facts: [
      { t: ['Основа', 'Where it comes from', 'De dónde viene'], d: ['Латиница: Allo Джоша Пакетта. Формы кириллицы взяты из Inter и подогнаны скриптом под Allo.', 'Latin: Allo by Josh Puckett. The Cyrillic shapes come from Inter and a script fits them to Allo.', 'Latino: Allo de Josh Puckett. Las formas cirílicas vienen de Inter y un script las ajusta a Allo.'] },
      { t: ['Что ещё не сделано', 'What is missing', 'Lo que falta'], d: ['Кернинг кириллических пар и ручная доводка отдельных букв. Это первая версия.', 'Kerning of Cyrillic pairs and hand finishing of some letters. This is the first version.', 'El kerning de pares cirílicos y el acabado manual de algunas letras. Es la primera versión.'] },
    ],
  },
  {
    key: 'glasses', name: 'Sudonit Glasses', repo: 'sudonit-glasses', stopped: true,
    kind: ['Модуль для обычных очков', 'A module for ordinary glasses', 'Un módulo para gafas normales'],
    lead: ['Блок с камерой, динамиком, Wi-Fi и кнопкой, который крепится на дужку ваших очков. Нажали кнопку, камера сняла, голос ответил.', 'A pod with a camera, speaker, Wi-Fi and a button that clips to the temple of your glasses. Press the button, the camera shoots, a voice answers.', 'Un módulo con cámara, altavoz, Wi-Fi y botón que se sujeta a la patilla de tus gafas. Pulsas, la cámara capta y una voz responde.'],
    meta: ['ESP32-S3, Apache 2.0', 'ESP32-S3, Apache 2.0', 'ESP32-S3, Apache 2.0'],
    note: ['Проект пока остановлен. Код и заметки открыты, купить модуль нельзя.', 'The project is paused for now. The code and notes are open, the module is not for sale.', 'El proyecto está en pausa por ahora. El código y las notas están abiertos, el módulo no se vende.'],
    facts: [
      { t: ['Железо прототипа', 'Prototype hardware', 'Hardware del prototipo'], d: ['ESP32-S3, камера OV5640, динамик с усилителем MAX98357A, одна кнопка.', 'ESP32-S3, an OV5640 camera, a speaker with a MAX98357A amplifier, one button.', 'ESP32-S3, cámara OV5640, altavoz con amplificador MAX98357A, un botón.'] },
      { t: ['Идея', 'The idea', 'La idea'], d: ['Оправа остаётся вашей, деталь можно заменить, ИИ выбираете вы.', 'The frame stays yours, parts can be replaced and you choose the AI.', 'La montura sigue siendo tuya, las piezas se cambian y tú eliges la IA.'] },
    ],
  },
];
export const ACTIVE = PROJECTS.filter((p) => !p.stopped);
export const gh = (r: string) => `https://github.com/0nigiris/${r}`;
