// Наполнение главной и страниц услуг. Всё правдивое: цены берутся из site.ts по началу русского названия.
import type { T } from './site';
export const M = {
  stepsH: ['Как это проходит', 'How it goes', 'Cómo funciona'],
  example: ['Пример разговора, написан для сайта', 'Sample conversation written for this site', 'Conversación de ejemplo, escrita para esta web'],
  you: ['Вы', 'You', 'Tú'], me: ['Александр', 'Alexander', 'Alexander'],
  pickH: ['С чем пришли?', 'What brings you here?', '¿Qué necesitas?'],
  pickD: ['Выберите похожее. Скажу, что это обычно бывает и сколько стоит.', 'Pick the closest one. I will say what it usually is and what it costs.', 'Elige lo más parecido. Te digo qué suele ser y cuánto cuesta.'],
  other: ['Моего случая здесь нет', 'My case is not here', 'Mi caso no está aquí'],
  faqH: ['Что обычно спрашивают', 'Common questions', 'Preguntas habituales'],
  faq: ['Вопросы', 'Questions', 'Preguntas'],
  jdH: ['JustDay', 'JustDay', 'JustDay'],
  jdD: ['Ассистент, которого я пишу для Linux. Просите голосом или с клавиатуры, отвечает островок вверху экрана. Попробуйте сами.', 'An assistant I am writing for Linux. Ask by voice or keyboard and the island at the top of the screen replies. Try it.', 'Un asistente que programo para Linux. Pides por voz o con el teclado y responde la isla de arriba. Pruébalo.'],
  jdTry: ['Демонстрация на этой странице. Стекло можно потянуть.', 'A demonstration on this page. You can pull the glass.', 'Una demostración en esta página. Puedes tirar del cristal.'],
  jdWall: ['Обои: MacTahoe, vinceliuice, CC BY-SA 4.0, обрезаны', 'Wallpaper: MacTahoe by vinceliuice, CC BY-SA 4.0, cropped', 'Fondo: MacTahoe de vinceliuice, CC BY-SA 4.0, recortado'],
  baH: ['До и после', 'Before and after', 'Antes y después'],
  baD: ['Настоящие работы. Фото мои, без обработки нейросетью.', 'Real jobs. My own photos, not made or edited with AI.', 'Trabajos reales. Fotos mías, sin IA.'],
  before: ['До', 'Before', 'Antes'], after: ['После', 'After', 'Después'],
  video: ['Десять секунд работы JustDay, запись экрана', 'Ten seconds of JustDay, a screen recording', 'Diez segundos de JustDay, grabación de pantalla'],
  samples: ['Примеры', 'Samples', 'Ejemplos'],
  samplesD: ['Примеры сделаны для этого сайта с помощью нейросети, это не заказы клиентов', 'Samples made for this site with AI, not client work', 'Ejemplos hechos para esta web con IA, no son encargos'],
} satisfies Record<string, T>;

export const STEPS: { t: T; d: T }[] = [
  { t: ['Вы пишете', 'You write', 'Me escribes'], d: ['В WhatsApp, Telegram или на почту. По-русски, по-английски или по-испански.', 'On WhatsApp, Telegram or by email. In Russian, English or Spanish.', 'Por WhatsApp, Telegram o correo. En ruso, inglés o español.'] },
  { t: ['Я называю цену', 'I name the price', 'Te digo el precio'], d: ['До начала работы и вместе с деталями, если они нужны.', 'Before starting, parts included if any are needed.', 'Antes de empezar y con las piezas, si hacen falta.'] },
  { t: ['Делаю и объясняю', 'I do it and explain', 'Lo hago y lo explico'], d: ['Говорю, что нашёл и что сделал, простыми словами.', 'I tell you what I found and what I did, in plain words.', 'Te cuento qué encontré y qué hice, con palabras sencillas.'] },
  { t: ['Вы проверяете и платите', 'You check and pay', 'Lo compruebas y pagas'], d: ['Наличными или переводом. Не получилось, за работу платить не нужно.', 'In cash or by transfer. If I could not solve it, you do not pay for the work.', 'En efectivo o por transferencia. Si no lo resuelvo, no pagas el trabajo.'] },
];
/** 1 = пишет клиент, 0 = отвечает Александр */
export const CHAT: [0 | 1, T][] = [
  [1, ['Ноутбук шумит и греется. Сколько это стоит?', 'My laptop is loud and hot. How much is it?', 'El portátil hace ruido y se calienta. ¿Cuánto sería?']],
  [0, ['Похоже на пыль. Чистка от 30 €. Точную цену назову, когда посмотрю.', 'Sounds like dust. Cleaning starts at €30. I will name the exact price once I see it.', 'Parece polvo. La limpieza cuesta desde 30 €. El precio exacto te lo digo al verlo.']],
  [1, ['Хорошо, давайте', 'All right, go ahead', 'Vale, adelante']],
  [0, ['Готово. Вентилятор был забит пылью, почистил и проверил под нагрузкой.', 'Done. The fan was clogged with dust. I cleaned it and tested it under load.', 'Listo. El ventilador estaba lleno de polvo. Lo limpié y lo probé a plena carga.']],
  [1, ['Тихо! Сколько с меня?', 'It is quiet! What do I owe you?', '¡Ya no suena! ¿Cuánto te debo?']],
  [0, ['30 €, как договорились', '€30, as agreed', '30 €, lo acordado']],
];
/** item: начало русского названия в site.ts */
export const CASES: { s: 'repair' | 'tutoring' | 'creation'; item: string; t: T; d: T }[] = [
  { s: 'repair', item: 'Ускорить медленный', t: ['Компьютер тормозит', 'The computer is slow', 'El ordenador va lento'], d: ['Чаще всего мешают лишние программы в автозапуске или старый жёсткий диск. Сначала убираю первое, и только если не помогло, предлагаю SSD.', 'Usually it is too many programs at startup or an old hard drive. I clear the first and suggest an SSD only if that is not enough.', 'Suele ser por programas al inicio o por un disco duro viejo. Primero quito lo que sobra y solo propongo un SSD si no basta.'] },
  { s: 'repair', item: 'Почистить от пыли', t: ['Шумит и греется', 'Loud and hot', 'Hace ruido y se calienta'], d: ['Обычно внутри пыль. Не держите ноутбук на одеяле: так он забирает меньше воздуха.', 'There is usually dust inside. Keep the laptop off blankets, they block the air.', 'Suele haber polvo dentro. No lo uses sobre una manta: le tapa el aire.'] },
  { s: 'repair', item: 'Восстановить разъём', t: ['Не заряжается', 'Not charging', 'No carga'], d: ['Попробуйте другой кабель и зарядку. Если не помогло, чаще всего дело в разъёме или батарее.', 'Try another cable and charger. If that does not help, it is usually the port or the battery.', 'Prueba otro cable y cargador. Si no ayuda, suele ser el conector o la batería.'] },
  { s: 'repair', item: 'Заменить экран', t: ['Разбит экран ноутбука', 'Broken laptop screen', 'Pantalla del portátil rota'], d: ['Экран подбирается под модель и оплачивается отдельно. Пришлите название с наклейки снизу, посчитаю всё сразу.', 'The panel depends on the model and is paid separately. Send the name from the sticker underneath and I will add it all up.', 'La pantalla depende del modelo y se paga aparte. Mándame el nombre de la pegatina de abajo y lo calculo todo.'] },
  { s: 'repair', item: 'Заменить батарею', t: ['Телефон быстро садится', 'The phone drains fast', 'El móvil dura poco'], d: ['Сначала проверяю, не виновата ли программа. Если батарея изношена, меняю её.', 'First I check whether an app is to blame. If the battery is worn out, I replace it.', 'Primero miro si la culpa es de una aplicación. Si la batería está gastada, la cambio.'] },
  { s: 'repair', item: 'Попробовать вернуть', t: ['Пропали файлы', 'Files are gone', 'He perdido archivos'], d: ['Перестаньте пользоваться этим диском прямо сейчас: каждая новая запись уменьшает шансы. Обещать полный возврат нельзя, попробовать можно.', 'Stop using that drive right now: every new write lowers the odds. I cannot promise full recovery, but I can try.', 'Deja de usar ese disco ya: cada escritura reduce las posibilidades. No puedo prometer recuperarlo todo, pero sí intentarlo.'] },
  { s: 'repair', item: 'Оживить старый', t: ['Старый ноутбук жалко выбросить', 'An old laptop too good to bin', 'Un portátil viejo que da pena tirar'], d: ['С лёгким Linux многие старые ноутбуки снова годятся для интернета, учёбы и видео.', 'With a light Linux many old laptops work again for browsing, study and video.', 'Con un Linux ligero muchos portátiles viejos vuelven a servir para internet, estudiar y ver vídeos.'] },
  { s: 'tutoring', item: 'Математика', t: ['Не идёт математика', 'Stuck with maths', 'Se atascan las mates'], d: ['Разбираем одну тему на простых примерах, до 3º ESO. Можно прийти один раз, перед контрольной.', 'We take one topic with simple examples, up to 3º ESO. You can come just once, before a test.', 'Vemos un tema con ejemplos sencillos, hasta 3º ESO. Puedes venir una sola vez, antes de un examen.'] },
  { s: 'creation', item: 'Простой сайт', t: ['Нужен сайт', 'I need a website', 'Necesito una web'], d: ['Одна понятная страница с контактами и ценами. Черновик видите до оплаты, исходники остаются у вас.', 'One clear page with contacts and prices. You see a draft before paying and keep the source files.', 'Una página clara con contacto y precios. Ves un borrador antes de pagar y los archivos son tuyos.'] },
];
export const FAQ: { f: string; q: T; a: T }[] = [
  { f: 'home repair creation', q: ['Сколько стоит узнать цену?', 'What does a quote cost?', '¿Cuánto cuesta saber el precio?'], a: ['Нисколько. Опишите задачу, и я назову ориентир. Точную цену скажу до начала работы.', 'Nothing. Describe the job and I will give an estimate. The exact price comes before I start.', 'Nada. Describe lo que necesitas y te doy una estimación. El precio exacto te lo digo antes de empezar.'] },
  { f: 'home repair', q: ['Что, если не получится?', 'What if it does not work out?', '¿Y si no se resuelve?'], a: ['За работу платить не нужно. Если задача не моя, скажу сразу и подскажу, к кому обратиться.', 'You do not pay for the work. If the job is not for me, I say so at once and suggest who to ask.', 'No pagas el trabajo. Si no es lo mío, lo digo enseguida y te indico a quién acudir.'] },
  { f: 'repair', q: ['А если поломка вернётся?', 'What if the fault comes back?', '¿Y si vuelve a fallar?'], a: ['Напишите. Сначала проверю и исправлю, а если исправить нельзя, верну деньги за работу.', 'Write to me. I check and correct it first, and if that is impossible I refund the work.', 'Escríbeme. Primero lo reviso y corrijo, y si no es posible devuelvo el importe del trabajo.'] },
  { f: 'home repair', q: ['Что будет с моими файлами?', 'What happens to my files?', '¿Qué pasa con mis archivos?'], a: ['Открываю только то, что нужно для работы. Перед серьёзной работой делаю копию и удаляю её, когда вы подтвердили, что всё на месте.', 'I open only what the work needs. Before serious work I make a backup and delete it once you confirm everything is in place.', 'Abro solo lo necesario. Antes de un trabajo serio hago una copia y la borro cuando confirmas que todo está en su sitio.'] },
  { f: 'home', q: ['Где вы работаете?', 'Where do you work?', '¿Dónde trabajas?'], a: ['В Аликанте лично. Настройку делаю и удалённо, через TeamViewer или AnyDesk. Занятия бывают онлайн.', 'In person in Alicante. I also do setup remotely with TeamViewer or AnyDesk. Lessons can be online.', 'En persona en Alicante. La configuración también a distancia, con TeamViewer o AnyDesk. Las clases pueden ser online.'] },
  { f: 'home repair tutoring creation', q: ['Как платить?', 'How do I pay?', '¿Cómo se paga?'], a: ['Наличными или переводом, после результата. Предоплаты за работу нет.', 'In cash or by transfer, after the result. No prepayment for the work.', 'En efectivo o por transferencia, tras el resultado. Sin pago previo por el trabajo.'] },
  { f: 'tutoring', q: ['До какого класса вы занимаетесь?', 'Up to what level do you teach?', '¿Hasta qué curso das clase?'], a: ['Математика и физика до 3º ESO. Программирование и Linux с нуля, в любом возрасте.', 'Maths and physics up to 3º ESO. Coding and Linux from scratch, at any age.', 'Matemáticas y física hasta 3º ESO. Programación y Linux desde cero, a cualquier edad.'] },
  { f: 'tutoring', q: ['Нужно брать целый курс?', 'Do I have to take a course?', '¿Hay que hacer un curso entero?'], a: ['Нет. Можно прийти один раз, чтобы разобрать одну тему.', 'No. You can come once to work through a single topic.', 'No. Puedes venir una vez para ver un solo tema.'] },
  { f: 'tutoring', q: ['Ребёнок может написать сам?', 'Can a child write to you?', '¿Puede escribir un menor?'], a: ['Если ему меньше 14 лет, пишет родитель или опекун.', 'If they are under 14, a parent or guardian should write.', 'Si tiene menos de 14 años, debe escribir su madre, padre o tutor.'] },
  { f: 'home creation', q: ['Вы используете нейросети?', 'Do you use AI?', '¿Usas IA?'], a: ['Да, в картинках и видео, и говорю об этом прямо. Черновик показываю до оплаты, исходники отдаю вам.', 'Yes, for images and video, and I say so openly. You see a draft before paying and get the source files.', 'Sí, en imágenes y vídeos, y lo digo claramente. Ves un borrador antes de pagar y te doy los archivos originales.'] },
];
export const JD: { q: T; a: T; n: T; k: string }[] = [
  { k: 'music', q: ['Включи музыку', 'Play music', 'Pon música'], a: ['Музыка играет', 'Music is playing', 'Suena la música'], n: ['Песня идёт прямо в островке', 'The song plays right in the island', 'La canción suena en la propia isla'] },
  { k: 'obs', q: ['Установи OBS', 'Install OBS', 'Instala OBS'], a: ['OBS установлен', 'OBS is installed', 'OBS está instalado'], n: ['Из надёжного источника. Пароль только в системном окне', 'From a trusted source. Your password goes only into the system dialog', 'De una fuente fiable. La contraseña, solo en el diálogo del sistema'] },
  { k: 'menu', q: ['Открой меню', 'Open the menu', 'Abre el menú'], a: ['Меню островка', 'Island menu', 'Menú de la isla'], n: ['Музыка, почта, громкость, выбор модели', 'Music, mail, volume, choice of model', 'Música, correo, volumen, elección de modelo'] },
];
// Страница «Проверьте сами»: только безопасные шаги, без вскрытия корпуса.
export const CHECK: { t: T; s: T[]; n: string }[] = [
  { n: 'Ускорить медленный', t: ['Компьютер тормозит или греется', 'The computer is slow or hot', 'El ordenador va lento o se calienta'], s: [
    ['Перезагрузите его. Именно перезагрузка, сон и закрытая крышка не считаются.', 'Restart it. A real restart: sleep and closing the lid do not count.', 'Reinícialo. Un reinicio de verdad: suspender o cerrar la tapa no cuenta.'],
    ['Освободите место: на системном диске должно оставаться хотя бы 15 % свободного.', 'Free up space: keep at least 15% of the system drive empty.', 'Libera espacio: deja al menos un 15 % libre en el disco del sistema.'],
    ['Уберите лишнее из автозагрузки. В Windows: Ctrl+Shift+Esc, вкладка «Автозагрузка».', 'Turn off startup apps you do not need. On Windows: Ctrl+Shift+Esc, Startup tab.', 'Quita programas del inicio. En Windows: Ctrl+Shift+Esc, pestaña Inicio.'],
    ['Ноутбук ставьте на стол, а не на одеяло или колени: снизу он забирает воздух.', 'Put the laptop on a table, not a blanket or your lap: it breathes from below.', 'Pon el portátil en una mesa, no en una manta ni en las piernas: respira por debajo.'],
  ] },
  { n: 'Восстановить разъём', t: ['Не включается или не заряжается', 'It will not turn on or charge', 'No enciende o no carga'], s: [
    ['Попробуйте другую розетку и другой кабель. Это причина чаще, чем кажется.', 'Try another socket and another cable. It is the cause more often than you would think.', 'Prueba otro enchufe y otro cable. Es la causa más a menudo de lo que parece.'],
    ['Подержите кнопку питания 20 секунд, потом включите как обычно.', 'Hold the power button for 20 seconds, then turn it on as usual.', 'Mantén el botón de encendido 20 segundos y luego enciende como siempre.'],
    ['Посветите фонариком в разъём. Пыль можно выдуть, но не ковыряйте металлом.', 'Shine a torch into the port. You can blow dust out, but never poke it with metal.', 'Mira el conector con una linterna. Puedes soplar el polvo, pero nunca metas nada metálico.'],
    ['Телефон оставьте на зарядке на 30 минут, прежде чем делать выводы.', 'Leave a phone charging for 30 minutes before deciding anything.', 'Deja el móvil cargando 30 minutos antes de sacar conclusiones.'],
  ] },
  { n: 'Попробовать вернуть', t: ['Пропали файлы', 'Files are gone', 'He perdido archivos'], s: [
    ['Перестаньте записывать на этот диск: каждая новая запись уменьшает шансы.', 'Stop writing to that drive: every new write lowers the chances.', 'Deja de escribir en ese disco: cada escritura nueva reduce las posibilidades.'],
    ['Загляните в корзину и в облако: OneDrive, Google Drive или iCloud.', 'Check the bin and the cloud: OneDrive, Google Drive or iCloud.', 'Mira en la papelera y en la nube: OneDrive, Google Drive o iCloud.'],
    ['Поищите по имени файла или по слову из него через поиск системы.', 'Search for the file name or a word inside it with the system search.', 'Busca el nombre del archivo o una palabra de dentro con el buscador del sistema.'],
    ['Не ставьте программы восстановления на тот же диск.', 'Do not install recovery tools on the same drive.', 'No instales programas de recuperación en ese mismo disco.'],
  ] },
];
export const STOP: T = ['Если пахнет гарью, батарея вздулась или внутрь попала вода, выключите устройство, не заряжайте его и напишите мне.', 'If it smells burnt, the battery has swollen or water got inside, turn it off, do not charge it and write to me.', 'Si huele a quemado, la batería está hinchada o ha entrado agua, apágalo, no lo cargues y escríbeme.'];
