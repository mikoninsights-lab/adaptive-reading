# adaptive-reading

**Haz que cualquier página web sea más fácil de leer, sin cambiar ni una palabra de su texto.**

🇪🇸 Español · [🇬🇧 English](README.en.md)

`adaptive-reading` añade a una página un botón **⚙ Ajustes de lectura**. Quien lee elige lo que le cuesta (mantener la atención, las letras, los números, el lenguaje figurado…) y la página se adapta: letra más grande, más espacio, menos distracciones, una regla de lectura, lectura en voz alta, explicaciones de palabras difíciles…

- ✅ **Gratis y de código abierto** (licencia MIT).
- ✅ **No cambia el texto original.** Con todo por defecto, la página se ve y se lee igual que antes.
- ✅ **No usa inteligencia artificial** al leer. Son reglas fijas que funcionan en tu navegador.
- ✅ **No envía tus datos a ningún sitio.** Tus elecciones se guardan solo en tu navegador.
- ✅ **Panel en castellano, catalán e inglés.**

> ⚠️ **Importante:** es una herramienta de diseño y accesibilidad, **no un diagnóstico ni un tratamiento**. Los ajustes son un punto de partida y todavía no están validados con personas lectoras reales. No hace falta tener ningún diagnóstico para usarla.

---

## ¿Cuál es tu caso?

| Soy… | Quiero… | Ve a |
|---|---|---|
| 🦊 **Uso Firefox** (probar la extensión) | Un botón en la barra que abre el panel en cualquier web | [extension/](extension/README.md) |
| 🧪 **Solo quiero probarlo** | Ver el panel funcionando, o llevarlo a cualquier web con un marcador | [Demo](https://mikoninsights-lab.github.io/adaptive-reading/) |
| 👀 **Lector/a** | Leer mejor una página que ya tiene el botón de ajustes | [Parte 1](#1-si-lees-una-página-que-ya-lo-incluye) |
| 🌐 **Dueño/a de una web** (o la hago) | Añadir el botón a mi página | [Parte 2](#2-si-tienes-una-página-web-y-quieres-añadirlo) |
| 🤖 **Uso una IA** (Claude, ChatGPT, Gemini…) | Que la IA prepare mi página para que se adapte mejor | [Parte 3](#3-si-quieres-que-una-ia-prepare-tu-página) |

---

## 1. Si lees una página que ya lo incluye

1. Busca el botón **⚙ Ajustes de lectura** en la página y púlsalo.
2. En **«¿Qué te cuesta al leer?»** marca lo que te represente. Por ejemplo: *«Me cuesta mantener la atención»*, *«Las letras se me mezclan o leo despacio»*, *«Los números me cuestan»*, *«Me cuesta lo figurado o lo implícito»* o *«Me aburre lo simplificado o repetido»*. No hace falta diagnóstico, y puedes marcar varias o ninguna.
3. Pulsa **Aplicar**. La página cambia al momento.
4. ¿No te gusta el resultado? Pulsa **Deshacer** (vuelve a lo anterior) o **Restablecer** (vuelve al original). Con **Ver qué ha cambiado** ves la lista de ajustes aplicados.
5. ¿Quieres afinar? Abre **Ajustes avanzados** y cambia cada cosa por separado: tamaño, espacio entre letras y palabras, ancho del texto, fuente, fondo (incluido modo oscuro), reducir movimiento, foco en un fragmento, regla de lectura, lectura en voz alta, cantidad de texto (original, resumen o pasos) y ayudas para términos, números y frases figuradas. Una estrella ★ indica para qué perfil se sugiere cada ajuste.
6. En ese mismo panel puedes cambiar el **idioma** (automático, castellano, català o English).

**Tus datos:** lo que eliges se guarda solo en tu navegador, así que la próxima vez, en el mismo equipo y navegador, tus ajustes seguirán igual. No se envía a ningún servidor.
**Lectura en voz alta:** usa las voces de tu navegador. Algunas voces pueden enviar el texto a la nube; si te importa, prueba con una voz instalada en tu sistema.

---

## 2. Si tienes una página web y quieres añadirlo

**Paso único:** pega esta línea justo antes de `</body>` en tu HTML:

```html
<script src="https://cdn.jsdelivr.net/gh/mikoninsights-lab/adaptive-reading@v0.5.0/dist/adaptive-reading.js" defer></script>
```

Guarda, sube la página y recárgala: aparecerá el botón **⚙ Ajustes de lectura**.

### Opciones (opcionales)
Se añaden dentro de esa misma etiqueta `<script>`:

| Opción | Ejemplo | Para qué sirve |
|---|---|---|
| `data-lang` | `data-lang="ca"` | Idioma por defecto del panel (`es`, `ca` o `en`). La persona lectora siempre puede cambiarlo. Si no lo pones, usa el idioma de tu página y, si no lo hay, el del navegador. |
| `data-credit` | `data-credit="off"` | Oculta la pequeña línea de crédito del panel. La licencia lo permite. |

### ¿Qué funciona sin más?
Sin preparar el contenido, el panel ya ofrece **tamaño, espaciado, ancho, fuente, fondo, movimiento, regla de lectura y lectura en voz alta**.
Los ajustes de **foco, cantidad de texto (resumen/pasos) e índice** necesitan que la página esté dividida en secciones marcadas. Si no lo está, esos ajustes **se ocultan solos**. Para activarlos, prepara la página con una IA ([Parte 3](#3-si-quieres-que-una-ia-prepare-tu-página)) o a mano ([guía técnica](skills/adaptive-reading/SKILL.md), apartado «Markup contract»).

### Si tu web no deja cargar scripts externos
Algunos entornos (por ejemplo, ciertos editores de páginas, vistas previas de chats o webs con una política de seguridad estricta) bloquean scripts de otras direcciones. Entonces:
1. Instala Python 3 y descarga este repositorio.
2. Ejecuta: `python3 skills/adaptive-reading/scripts/inject.py mi-pagina.html mi-pagina-adaptada.html`
3. El resultado es **un único archivo HTML** con el panel incluido, que funciona sin internet.

### Probarlo antes
Descarga el repositorio y abre en tu navegador `examples/embed-demo.html`. Verás una página de ejemplo con el botón ya puesto. Para ver cómo era antes de adaptarla, abre `skills/adaptive-reading/examples/sample-before.html`.

---

## 3. Si quieres que una IA prepare tu página

Esto sirve para activar los ajustes que necesitan secciones (foco, resumen, pasos, índice) y para añadir ayudas opcionales: explicación de términos difíciles, lectura literal de frases figuradas y números en palabras. La IA **solo añade capas**; **nunca modifica ni borra tu texto ni tus enlaces**.

### Cómo funciona
1. Instalas la «skill» `adaptive-reading` en tu IA (una sola vez; más abajo, por plataforma).
2. Le das tu HTML y le pides: *«Usa adaptive-reading para adaptar este HTML y que sea más fácil de leer»*.
3. La IA te devuelve la página preparada y **te cuenta qué ha generado** para que lo revises.

**Dos modos, y la IA debe decirte cuál usó:**
- **Modo completo:** la IA puede ejecutar código, así que comprueba automáticamente que tu texto y tus enlaces no han cambiado.
- **Modo alternativo:** la IA no puede ejecutar código. Te devuelve la página marcada y la línea `<script>` de la Parte 2, pero la comprobación automática **no se ha hecho**. Revisa tú el resultado.

> 🔎 **Revisa siempre lo que genera la IA** (resúmenes, explicaciones, números en palabras). Puede equivocarse, sobre todo en contextos delicados.

### Descarga
Necesitas el archivo **`adaptive-reading-skill.zip`** de la página de [**Releases**](https://github.com/mikoninsights-lab/adaptive-reading/releases) de este repositorio.
⚠️ **No uses** el botón verde *Code › Download ZIP*: ese archivo anida la skill en otra carpeta y suele dar error al subirlo.

Documentación revisada el 12 de diciembre de 2026. Los menús de estas plataformas cambian a menudo; si algo no coincide, mira el enlace oficial de cada una.

### Claude (claude.ai y app de escritorio)
1. Ve a **Ajustes › Capacidades** y comprueba que está activada la **ejecución de código y creación de archivos**.
2. Abre **Personalizar › Skills**, pulsa **+** y elige **Crear skill › Subir una skill**.
3. Selecciona `adaptive-reading-skill.zip` y actívala.
4. En un chat nuevo, adjunta tu HTML y pide: *«Usa adaptive-reading para adaptar este HTML»*.

En planes Team/Enterprise, un administrador debe activar las Skills. [Ayuda oficial](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

### Claude Code
```bash
git clone https://github.com/mikoninsights-lab/adaptive-reading.git
mkdir -p ~/.claude/skills
cp -r adaptive-reading/skills/adaptive-reading ~/.claude/skills/
```
Para un solo proyecto, cópiala en `.claude/skills/` dentro de ese proyecto. Compruébalo con `/skills`.

### ChatGPT
La subida directa de skills está documentada para los planes **Business, Enterprise, Healthcare y Edu**, y depende de la configuración de tu espacio de trabajo. **No está confirmada** para Free, Plus o Pro, ni para todos los países. [Ayuda oficial](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).
1. Barra lateral › **Plugins** › **Plugin Directory** › pestaña **Skills**.
2. **Add › Upload from your computer** y elige `adaptive-reading-skill.zip`.
3. Si ChatGPT pide una revisión, complétala (una skill en estado *Needs Review* o *Blocked* no se puede usar hasta resolverlo).
4. En un chat nuevo escribe `@`, elige **adaptive-reading**, adjunta tu HTML y pide que la use.

**¿No ves «Skills»?** Los GPT personalizados [se están retirando](https://help.openai.com/en/articles/20001519) (retirada programada el 11 de diciembre de 2026), así que ya no los recomendamos. Alternativas:
- **Plugin Creator**, si tu cuenta lo tiene: instálalo desde el Plugin Directory, abre un chat con `@plugin-creator` y dale `SKILL.md` y los archivos de `skills/adaptive-reading/`.
- **Un chat normal o un Proyecto de ChatGPT:** adjunta [`SKILL.md`](skills/adaptive-reading/SKILL.md) y [`platforms/chat-prompt/instructions.md`](platforms/chat-prompt/instructions.md) y pídele que los siga. Funcionará en modo alternativo.

La vista previa de HTML de ChatGPT puede bloquear scripts externos: abre siempre el HTML resultante en tu navegador. No se ha probado de extremo a extremo con ChatGPT.

### OpenAI Codex (terminal, extensión de editor o app)
Lo más fácil, escrito **en el chat de Codex** (no en tu terminal):
```
$skill-installer install https://github.com/mikoninsights-lab/adaptive-reading/tree/v0.5.0/skills/adaptive-reading
```
O manualmente:
```bash
git clone https://github.com/mikoninsights-lab/adaptive-reading.git
# para ti, en todos los proyectos:
mkdir -p ~/.agents/skills && cp -r adaptive-reading/skills/adaptive-reading ~/.agents/skills/
# o solo para un repositorio (desde su carpeta):
mkdir -p .agents/skills && cp -r adaptive-reading/skills/adaptive-reading .agents/skills/
```
La documentación de OpenAI no es coherente: el instalador usa `~/.codex/skills/` y la guía actual recomienda `~/.agents/skills/`. Si una no funciona, prueba la otra. Si no aparece, reinicia Codex. Invócala con `/skills` o escribiendo `$adaptive-reading`. [Guía oficial](https://learn.chatgpt.com/docs/build-skills).

### Gemini (app web)
Google está sustituyendo los «Gems» por **habilidades (skills)**: la migración de las cuentas personales empezó el 17 de noviembre de 2026 y las cuentas Workspace de empresa y ONG siguen a partir de marzo de 2027 ([Google](https://knowledge.workspace.google.com/p/gems-migration)).
1. Desde un ordenador, entra en gemini.google.com y abre **Personalizar** (o **Más › Personalizar**) › **Habilidades**.
2. **Crear › Subir** y selecciona `adaptive-reading-skill.zip` (el `.zip` o la carpeta descomprimida; **no** un archivo `.skill`).
3. En un chat, adjunta tu HTML y pide: *«Usa la habilidad adaptive-reading para adaptar este HTML»*.

Estos nombres de menú proceden de la ayuda de Google y no se han probado; consulta la [ayuda oficial](https://support.google.com/gemini/answer/17094296). La subida está documentada para la web, no para la app móvil. Si todavía conservas un Gem, puedes pegar [`platforms/chat-prompt/instructions.md`](platforms/chat-prompt/instructions.md) como instrucciones y subir `SKILL.md` como conocimiento; funcionará en modo alternativo.

### Gemini CLI (terminal)
Necesitas Node.js (`npm install -g @google/gemini-cli`) y `python3`.
```bash
gemini skills install https://github.com/mikoninsights-lab/adaptive-reading.git --path skills/adaptive-reading
```
También puedes instalarla desde una copia local (`gemini skills install ./adaptive-reading/skills/adaptive-reading`) o solo para el proyecto actual (añade `--scope workspace`). Te pedirá confirmación al instalar y permiso la primera vez que se active. Comprueba con `gemini skills list`.

### Otra IA que lea archivos `SKILL.md`
Copia la carpeta `skills/adaptive-reading/` a la carpeta de skills de esa herramienta (muchas aceptan `.agents/skills/`). Si no admite skills, pega el contenido de `SKILL.md` como instrucciones y usa la línea de la Parte 2.

### Comprueba que funciona
1. Dale a tu IA el archivo `skills/adaptive-reading/examples/smoke-test.html` con el prompt de arriba.
2. Verifica que: ✔️ usa la skill, ✔️ el texto original no cambia, ✔️ al abrir el resultado en el navegador aparece el botón ⚙, ✔️ la IA dice qué modo usó y si hizo la comprobación.

### Si algo falla
| Problema | Qué hacer |
|---|---|
| No veo «Skills» en ChatGPT | Tu plan o espacio puede no permitirlo. Usa Plugin Creator, un Proyecto o un chat normal (modo alternativo). |
| No aparece `@adaptive-reading` | Comprueba que está instalada y activada. En Codex, reinicia. |
| Error al subir el zip | Usa el zip de Releases, no *Download ZIP*. Debe contener `adaptive-reading/SKILL.md` y ningún zip dentro. |
| Los scripts de Python no se ejecutan | Es normal en algunos chats. La IA debe pasar a modo alternativo y avisarte de que no se comprobó automáticamente. |
| El panel no aparece en la vista previa del chat | Las vistas previas bloquean scripts externos. Abre el HTML en un navegador normal o usa la versión de un solo archivo (Parte 2, «Si tu web no deja cargar scripts externos»). |
| El panel no aparece en mi web | Revisa que la línea `<script>` esté antes de `</body>`, que la URL esté bien escrita y que este repositorio sea público. |

---

## Preguntas frecuentes

**¿Cambia mi texto?** No. Solo se añaden atributos y capas opcionales marcadas como generadas. Con todos los ajustes por defecto, la página es idéntica a la original. La comprobación automática (`fidelity_check.py`) lo verifica cuando la IA puede ejecutarla.

**¿Usa IA el panel?** No. El panel son reglas fijas en JavaScript y CSS que se ejecutan en el navegador de quien lee. La IA solo se usa, de forma opcional, **una vez, para preparar la página** (secciones, resúmenes, explicaciones). Quien lee no depende de ninguna IA.

**¿Envía datos?** No. No hay servidores, ni cuentas, ni analítica. Las preferencias se guardan en el navegador de quien lee. El único acceso externo es cargar el archivo del panel desde el CDN (jsDelivr) si usas la línea `<script>`; con la versión de un solo archivo no hace falta ni eso.

**¿Funciona sin conexión?** El panel sí, si la página lo lleva incluido (versión de un solo archivo). Con la línea `<script>` hace falta conexión para cargarlo.

**¿Es un diagnóstico o un tratamiento?** No. No sustituye una valoración profesional. Los presets son decisiones de diseño. La evidencia disponible y sus límites están en [`references/evidence.md`](skills/adaptive-reading/references/evidence.md).

**¿Por qué no añade una fuente «para dislexia» o colores de superposición?** Porque las revisiones de estudios no muestran beneficio. Se ofrece una fuente alternativa solo como preferencia personal.

**¿Cuesta algo?** No. Licencia MIT: puedes usarla, copiarla y modificarla, también en proyectos comerciales, conservando el aviso de copyright.

---

## Límites conocidos

- No se ha probado con personas lectoras reales ni con lectores de pantalla.
- El catalán no lo ha revisado una persona nativa.
- El modo oscuro usa un filtro de inversión de color; los bloques oscuros grandes se conservan solo de forma aproximada.
- La lectura en voz alta depende de las voces del navegador.
- Las instrucciones de instalación de cada plataforma están revisadas contra su documentación, pero no probadas de extremo a extremo.

¿Has encontrado un fallo o tienes una sugerencia? Abre un [issue](https://github.com/mikoninsights-lab/adaptive-reading/issues). Se agradecen mucho las pruebas con lectores reales y las revisiones de idioma.

---

## Para quien quiera colaborar o modificar el código

```
skills/adaptive-reading/   la skill: SKILL.md, assets/ (panel), scripts/, references/, examples/
dist/adaptive-reading.js   archivo embebible (lo genera scripts/build.py)
platforms/chat-prompt/     instrucciones de respaldo para chats sin ejecución de código
tests/test_embed.py        comprobaciones con Playwright
scripts/build.py           genera dist/ y el zip de la skill (release/)
```
Tras cambiar `assets/panel.js` o `panel.css`, ejecuta `python3 scripts/build.py`. Cambios en [`CHANGELOG.md`](CHANGELOG.md).

## Licencia y autoría

MIT. © 2026 Miguel García Melgar ([mikongame](https://github.com/mikongame)) y Mikon Insights ([mikoninsights-lab](https://github.com/mikoninsights-lab)). El panel muestra una pequeña línea de crédito que se puede ocultar con `data-credit="off"`. Para citarlo, consulta [`CITATION.cff`](CITATION.cff).
