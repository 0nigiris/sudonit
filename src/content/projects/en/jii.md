---
key: jii
name: "JII"
verb: build
oneLine: "A smart package installer for Linux — it finds the best source and installs it."
order: 2
status: available
lead: "Installing software on Linux used to mean remembering where each thing lived: this one comes from dnf, that one from Flatpak, and the other only from GitHub. JII takes that choice away. You type `jii install <program>`, and it searches every source at once, picks the best one, and tells you why.\n\nIt's an installer, not a package manager: it doesn't replace dnf or Flatpak — it drives the ones you already have. And it never runs fully as root; only the concrete steps that need it escalate, shown to you first."
points:
  - { t: "One interface for every source", d: "dnf, COPR, Flatpak, GitHub, Cargo, npm, pipx, Go — you type one command, JII sorts it out." }
  - { t: "Explains its choice", d: "It doesn't just install — it tells you where from, which version, and why that source won." }
  - { t: "Shows the plan first", d: "Every action is a plan. With --dry-run you see the whole thing before it runs — nothing happens behind your back." }
  - { t: "Respects source trust", d: "Official, community, untrusted. In auto mode an untrusted match is never installed silently." }
  - { t: "Root only where needed", d: "JII never runs fully as root — only the steps that need it escalate, with the exact commands shown first." }
  - { t: "Honest when it finds nothing", d: "If there's no good match, it's not a dead end — it points you at what to try next." }
howSteps:
  - "You type jii install and the program's name."
  - "JII searches every connected source at the same time."
  - "It ranks the results: source trust, how fresh the version is, how native the source is to your system."
  - "It shows the best option and the reason — and installs it once you confirm."
faq:
  - { q: "Is it a replacement for dnf or Flatpak?", a: "No. JII is an installer, not a package manager. It drives the managers already on your system rather than replacing them." }
  - { q: "What does it run on?", a: "Fedora-first for now: dnf5, COPR, Flatpak, GitHub. Other distributions sit behind a platform abstraction — that's the next step." }
  - { q: "Is running an installer through curl safe?", a: "You can read the script first — open https://sudonit.com/install.sh in your browser before you run it. And JII itself never runs fully as root." }
  - { q: "Why is JII's pick better than choosing by hand?", a: "It weighs source trust, version freshness and how native a source is to your system — and always explains the choice. The final call is still yours." }
  - { q: "Is it open source?", a: "Yes — open source on GitHub under GPL-3.0. The project is currently in beta." }
---
