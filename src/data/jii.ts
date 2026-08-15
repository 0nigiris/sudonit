// JII — single source of truth for the project's install command, links and version.
// The page reads only from here so a release bump is a one-line edit. The canonical
// installer is served from this very site (public/install.sh) with GitHub as a fallback.

export const JII = {
  /** Current published version (mirrors the newest GitHub release / Cargo.toml). */
  version: '0.1.12-beta',
  /** The headline one-liner: what a stranger sees first. */
  tagline: 'A smart universal package installer for Linux.',
  /** The canonical install command — served from sudonit.com, binaries from GitHub Releases. */
  installCmd: 'curl -fsSL https://sudonit.com/install.sh | sh',
  /** GitHub fallback (kept working so a site outage never blocks an install). */
  installCmdFallback: 'curl -fsSL https://raw.githubusercontent.com/0nigiris/JII/master/install.sh | sh',
  /** Links. */
  repo: 'https://github.com/0nigiris/JII',
  releases: 'https://github.com/0nigiris/JII/releases/latest',
} as const;
