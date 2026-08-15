// Labels for the dedicated JII project page. Kept self-contained (not in the shared
// pages.ts union) so the JII feature is one place. RU is the source of truth.
import type { Locale } from '../data/site';

type JiiKey =
  | 'beta'
  | 'what'
  | 'why'
  | 'how'
  | 'install'
  | 'installLead'
  | 'installNote'
  | 'copy'
  | 'copied'
  | 'otherWays'
  | 'packages'
  | 'packagesNote'
  | 'viewRepo'
  | 'releases'
  | 'fallbackNote'
  | 'faq';

export const jiiT: Record<Locale, Record<JiiKey, string>> = {
  ru: {
    beta: 'Бета',
    what: 'Что это',
    why: 'Почему JII',
    how: 'Как это работает',
    install: 'Установка',
    installLead: 'Одна команда — и JII на месте. Скопируй в терминал:',
    installNote: 'Скрипт раздаётся с этого сайта, бинарники — из релизов на GitHub. Ставится в пользовательское пространство, sudo — только точечно и с показом команд.',
    copy: 'Копировать',
    copied: 'Скопировано',
    otherWays: 'Другие способы',
    packages: 'Пакеты и архивы',
    packagesNote: '.rpm, .deb и tar.gz под x86_64 и aarch64 — в релизах на GitHub.',
    viewRepo: 'Открыть на GitHub',
    releases: 'Все релизы',
    fallbackNote: 'Если сайт вдруг недоступен, та же установка есть прямо с GitHub:',
    faq: 'Частые вопросы',
  },
  en: {
    beta: 'Beta',
    what: 'What it is',
    why: 'Why JII',
    how: 'How it works',
    install: 'Install',
    installLead: 'One command and JII is in place. Paste it into your terminal:',
    installNote: 'The script is served from this site; the binaries come from the GitHub releases. It installs into user space — sudo only where needed, with the commands shown.',
    copy: 'Copy',
    copied: 'Copied',
    otherWays: 'Other ways',
    packages: 'Packages & archives',
    packagesNote: '.rpm, .deb and tar.gz for x86_64 and aarch64 — on the GitHub releases.',
    viewRepo: 'View on GitHub',
    releases: 'All releases',
    fallbackNote: "If the site is ever down, the same install is right there on GitHub:",
    faq: 'FAQ',
  },
  es: {
    beta: 'Beta',
    what: 'Qué es',
    why: 'Por qué JII',
    how: 'Cómo funciona',
    install: 'Instalación',
    installLead: 'Un comando y JII está listo. Pégalo en tu terminal:',
    installNote: 'El script se sirve desde este sitio; los binarios vienen de las versiones en GitHub. Se instala en el espacio de usuario — sudo solo donde hace falta, mostrando los comandos.',
    copy: 'Copiar',
    copied: 'Copiado',
    otherWays: 'Otras formas',
    packages: 'Paquetes y archivos',
    packagesNote: '.rpm, .deb y tar.gz para x86_64 y aarch64 — en las versiones de GitHub.',
    viewRepo: 'Ver en GitHub',
    releases: 'Todas las versiones',
    fallbackNote: 'Si el sitio se cae, la misma instalación está en GitHub:',
    faq: 'Preguntas frecuentes',
  },
} as const;
