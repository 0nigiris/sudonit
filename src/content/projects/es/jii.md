---
key: jii
name: "JII"
verb: build
oneLine: "Un instalador inteligente para Linux: encuentra la mejor fuente y la instala."
order: 2
status: available
lead: "Instalar programas en Linux solía obligarte a recordar dónde vivía cada cosa: esto se instala con dnf, aquello con Flatpak, y lo otro solo está en GitHub. JII te quita esa decisión. Escribes `jii install <programa>` y él busca en todas las fuentes a la vez, elige la mejor y te explica por qué.\n\nEs un instalador, no un gestor de paquetes: no reemplaza a dnf ni a Flatpak, sino que maneja los que ya tienes. Y nunca se ejecuta por completo como root; solo los pasos concretos que lo necesitan piden permisos, y se te muestran primero."
points:
  - { t: "Una interfaz para todas las fuentes", d: "dnf, COPR, Flatpak, GitHub, Cargo, npm, pipx, Go — escribes un comando y JII se encarga." }
  - { t: "Explica su elección", d: "No solo instala: te dice de dónde, qué versión y por qué esa fuente ganó." }
  - { t: "Muestra el plan primero", d: "Cada acción es un plan. Con --dry-run lo ves entero antes de ejecutarlo: nada ocurre a tus espaldas." }
  - { t: "Respeta la confianza de la fuente", d: "Oficial, comunidad, no verificada. En modo automático una fuente no verificada nunca se instala en silencio." }
  - { t: "Root solo donde hace falta", d: "JII nunca se ejecuta por completo como root — solo escalan los pasos necesarios, con los comandos exactos mostrados primero." }
  - { t: "Honesto cuando no encuentra nada", d: "Si no hay una buena opción, no es un callejón sin salida: te sugiere qué probar a continuación." }
howSteps:
  - "Escribes jii install y el nombre del programa."
  - "JII lo busca en todas las fuentes conectadas a la vez."
  - "Clasifica los resultados: confianza de la fuente, qué tan reciente es la versión, qué tan nativa es para tu sistema."
  - "Muestra la mejor opción y el motivo — y la instala cuando lo confirmas."
faq:
  - { q: "¿Es un reemplazo de dnf o Flatpak?", a: "No. JII es un instalador, no un gestor de paquetes. Maneja los gestores que ya están en tu sistema en lugar de reemplazarlos." }
  - { q: "¿En qué funciona?", a: "De momento Fedora primero: dnf5, COPR, Flatpak, GitHub. Otras distribuciones quedan tras una abstracción de plataforma — ese es el siguiente paso." }
  - { q: "¿Es seguro ejecutar un instalador con curl?", a: "Puedes leer el script antes — abre https://sudonit.com/install.sh en tu navegador antes de ejecutarlo. Y JII nunca se ejecuta por completo como root." }
  - { q: "¿Por qué la elección de JII es mejor que hacerlo a mano?", a: "Pondera la confianza de la fuente, lo reciente de la versión y cuán nativa es para tu sistema — y siempre explica la elección. La última palabra sigue siendo tuya." }
  - { q: "¿Es de código abierto?", a: "Sí — código abierto en GitHub bajo GPL-3.0. El proyecto está actualmente en beta." }
---
