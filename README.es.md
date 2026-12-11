# adaptive-reading

Haz que cualquier página HTML se adapte a distintas formas de leer (TDAH, dislexia, discalculia, autismo, altas capacidades y combinaciones) **sin cambiar el texto original**. Gratis, MIT, sin rastreo, sin llamadas a red.

Tiene dos partes:

- **Una skill** (`skills/adaptive-reading/`) que enseña a un agente de IA a marcar una página y añadir capas opcionales y aditivas (resúmenes, glosas, números en palabras).
- **Un panel** (`dist/adaptive-reading.js`, un solo archivo) con modo *Básico* (la persona marca qué le cuesta y se aplica un preset) y *Ajustes avanzados* (tamaño, espaciado, ancho, fuente, fondo, movimiento, foco, regla, lectura en voz alta, cantidad de texto, glosas; panel en castellano, catalán e inglés).

Con todos los ajustes por defecto, la página se ve y se lee igual que el original.

> Evidencia y límites: [`skills/adaptive-reading/references/evidence.md`](skills/adaptive-reading/references/evidence.md). Los presets son decisiones de diseño, no diagnóstico ni tratamiento, y aún no están validados con personas lectoras reales.

Sustituye `mikoninsights-lab` por la cuenta de GitHub que aloja el repo y `v0.5.0` por una etiqueta de versión (por ejemplo `v0.5.0`).

---

## 1. Opción más rápida: añadir el panel a cualquier página (sin IA)

```html
<script src="https://cdn.jsdelivr.net/gh/mikoninsights-lab/adaptive-reading@v0.5.0/dist/adaptive-reading.js" defer></script>
```

Ponlo antes de `</body>`. Las opciones van en la misma etiqueta:

| Atributo | Valores | Efecto |
|---|---|---|
| `data-lang` | `es`, `ca`, `en` | Idioma del panel por defecto. La elección de la persona lectora siempre manda. Sin él: `data-ar-lang` > `<html lang>` > idioma del navegador > inglés. |
| `data-credit` | `off` | Oculta la línea de firma del panel (la licencia MIT lo permite). |

Sin marcado `data-ar-section` el panel funciona igual (tamaño, espaciado, ancho, fuente, fondo, movimiento, regla, voz). Foco, cantidad de texto e índice necesitan secciones, así que se ocultan. Para esos, marca la página con un agente de IA (abajo) o a mano ([`SKILL.md`](skills/adaptive-reading/SKILL.md), «Markup contract»).

También puedes alojar `dist/adaptive-reading.js` tú: es un archivo autocontenido. Algunos entornos (artefactos, CSP estricta) bloquean scripts externos; ahí, intégralo con `python3 skills/adaptive-reading/scripts/inject.py pagina.html salida.html`.

---

## 2. Instalar la skill, por plataforma

La skill usa el formato abierto [Agent Skills](https://agentskills.io) (carpeta con `SKILL.md`). Descarga `adaptive-reading-skill.zip` desde Releases (**no** uses el botón verde *Code > Download ZIP* de GitHub: anida la skill dentro de `adaptive-reading-main/`). También puedes generarlo: `python3 scripts/build.py` crea `release/adaptive-reading-skill.zip`, con una sola carpeta de primer nivel, `adaptive-reading/`.

Dos modos, y el agente debe decir cuál ha usado:
- **Modo completo:** el agente puede ejecutar Python, así que corre `fidelity_check.py` e `inject.py`.
- **Modo alternativo:** sin ejecución de código. El agente devuelve el HTML marcado y la línea `<script>`; la fidelidad **no** se valida automáticamente.

Documentación revisada el 11 de diciembre de 2026. Los menús cambian a menudo; los enlaces oficiales son la referencia.

### Claude (claude.ai y app de escritorio)
1. Ajustes > Capacidades: comprueba que **Ejecución de código y creación de archivos** está activada.
2. Abre **Personalizar > Skills**, pulsa **+** y **Crear skill > Subir una skill**.
3. Elige `adaptive-reading-skill.zip` y actívala.
4. Pide: *«Usa adaptive-reading para adaptar este HTML y que sea más fácil de leer»* y adjunta tu HTML.

En Team/Enterprise un owner debe activar Skills. [Guía oficial](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

### Claude Code
```bash
git clone https://github.com/mikoninsights-lab/adaptive-reading.git
mkdir -p ~/.claude/skills
cp -r adaptive-reading/skills/adaptive-reading ~/.claude/skills/
```
Solo para un proyecto: `.claude/skills/` dentro de él. Compruébalo con `/skills`.

### ChatGPT
La subida directa de skills está documentada para ChatGPT Business, Enterprise, Healthcare y Edu, y depende de la configuración y los permisos del espacio de trabajo. **No está confirmada** para Free, Plus ni Pro, ni para ninguna región. [Ayuda oficial](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).
1. Barra lateral > **Plugins** > **Plugin Directory** > pestaña **Skills**.
2. **Add > Upload from your computer** y elige `adaptive-reading-skill.zip`.
3. Completa la revisión que pida ChatGPT (una skill en estado *Needs Review* o *Blocked* no se puede usar hasta corregirla).
4. En un chat nuevo escribe `@`, elige *adaptive-reading* y adjunta tu HTML.

Si **no** ves Skills:
- **Los GPT personalizados se están retirando** (retirada programada el 11 de diciembre de 2026) y ya no se pueden crear nuevos, por eso esta guía ya no los recomienda. [FAQ de OpenAI](https://help.openai.com/en/articles/20001519).
- Usa **Plugin Creator** si tu cuenta lo tiene (instálalo desde el Plugin Directory y abre un chat con `@plugin-creator`), dándole `SKILL.md` y los archivos de `skills/adaptive-reading/`.
- O usa un chat normal o un **Proyecto de ChatGPT**: adjunta `SKILL.md` y [`platforms/chat-prompt/instructions.md`](platforms/chat-prompt/instructions.md) y pídele que los siga. No instala una skill nativa y funciona en modo alternativo salvo que haya Python.

Límites: la ejecución de Python depende de las herramientas disponibles; la vista previa de HTML de ChatGPT puede bloquear scripts externos, así que abre el HTML resultante en un navegador normal. El autor no lo ha probado de extremo a extremo.

### OpenAI Codex (CLI, extensión de IDE, app)
Lo más fácil, escrito **en el chat de Codex** (no en tu terminal):
```
$skill-installer install https://github.com/mikoninsights-lab/adaptive-reading/tree/v0.5.0/skills/adaptive-reading
```
Instalación manual:
```bash
git clone https://github.com/mikoninsights-lab/adaptive-reading.git
# para ti, en todos los proyectos (ubicación documentada actualmente):
mkdir -p ~/.agents/skills && cp -r adaptive-reading/skills/adaptive-reading ~/.agents/skills/
# o solo para un repositorio:
mkdir -p .agents/skills && cp -r adaptive-reading/skills/adaptive-reading .agents/skills/
```
La documentación de OpenAI es incoherente: el destino por defecto del instalador es `~/.codex/skills/`, mientras que la guía actual recomienda `~/.agents/skills/`. Si una no funciona, prueba la otra. Codex detecta las skills nuevas solo; si no aparece, reinicia Codex. Invócala con `/skills` o `$adaptive-reading`. [Guía oficial](https://learn.chatgpt.com/docs/build-skills).

### App de Gemini (web)
Google está sustituyendo los Gems por **habilidades (skills)** en la app de Gemini: la migración automática de los Gems de cuentas personales empezó el 17 de noviembre de 2026 y las cuentas Workspace de empresa y ONG siguen a partir de marzo de 2027 ([Google](https://knowledge.workspace.google.com/p/gems-migration)). Por eso la vía recomendada es una habilidad, no un Gem.
1. Desde un ordenador, entra en gemini.google.com y abre **Personalizar** (o **Más > Personalizar**) > **Habilidades**.
2. **Crear > Subir** y elige `adaptive-reading-skill.zip` (un `.zip` o la carpeta descomprimida; aquí no uses un archivo `.skill`).
3. Pide: *«Usa la habilidad adaptive-reading para adaptar este HTML»* y adjunta tu HTML.

Estos nombres de menú proceden de las páginas de ayuda de Google según me han indicado y el autor no los ha probado; consulta la [ayuda de Google](https://support.google.com/gemini/answer/17094296). La subida está documentada para la web, no para la app móvil. Si aún conservas un Gem (cuentas antiguas o Workspace), puedes pegar [`platforms/chat-prompt/instructions.md`](platforms/chat-prompt/instructions.md) como instrucciones y subir `SKILL.md` como conocimiento; solo marca el HTML (modo alternativo).

### Gemini CLI
Requiere Node.js (`npm install -g @google/gemini-cli`) y `python3` para los scripts.
```bash
# directo desde GitHub (--path porque la skill está en una subcarpeta):
gemini skills install https://github.com/mikoninsights-lab/adaptive-reading.git --path skills/adaptive-reading
# o desde un clon local:
gemini skills install ./adaptive-reading/skills/adaptive-reading
# solo para el proyecto actual:
gemini skills install ./adaptive-reading/skills/adaptive-reading --scope workspace
```
Pide confirmación de forma interactiva (`--consent` solo se salta ese aviso, por eso no está en los comandos). Comprueba con `gemini skills list` o `/skills`. Gemini CLI también pregunta antes de activar la skill la primera vez. Alternativa manual: copia la carpeta a `~/.gemini/skills/` o `.gemini/skills/` (también vale `.agents/skills/`).

### Cualquier otro agente que lea `SKILL.md`
Copia `skills/adaptive-reading/` a la carpeta de skills de esa herramienta (muchas aceptan `.agents/skills/`). Si no tiene skills, pega `SKILL.md` como instrucciones y usa el script de la sección 1.

### Comprobar la instalación
Abre `skills/adaptive-reading/examples/smoke-test.html`, dáselo al agente con el prompt de arriba y comprueba que: se usa la skill, el texto original no cambia, el panel aparece al abrir el resultado en un navegador y el agente dice si ejecutó la comprobación de fidelidad.

### Problemas frecuentes
| Problema | Qué hacer |
|---|---|
| No hay pestaña *Skills* en ChatGPT | Tu plan o espacio puede no permitirlo: usa Plugin Creator, un Proyecto o un chat normal (modo alternativo). |
| No aparece `@adaptive-reading` | Comprueba que está instalada y activada; en Codex, reinicia. |
| Error al subir en Gemini o ChatGPT | Usa el zip de Releases, no *Download ZIP* de GitHub; el zip debe contener `adaptive-reading/SKILL.md` y ningún zip anidado. |
| Los scripts de Python no se ejecutan | Es normal en algunos chats; el agente debe pasar a modo alternativo y decir que la fidelidad no está validada. |
| El panel no funciona en la vista previa de un chat | Las vistas previas pueden bloquear scripts externos: abre el HTML en un navegador normal o usa la versión integrada (`inject.py`). |
| El panel no funciona en el navegador | Revisa la URL del CDN, la etiqueta de versión y que el repo sea público. |

---

## 3. Qué hace el agente

1. Comprueba `<html lang>` contra el idioma real del texto.
2. Añade atributos `data-ar-*` y capas generadas aditivas; nunca edita el texto ni los enlaces originales.
3. Ejecuta `scripts/fidelity_check.py original.html adaptada.html` (solo Python 3) para demostrar que texto y enlaces originales están intactos y que los números generados existen en el original.
4. Añade el panel (integrado con `inject.py` o con la línea `<script>`).

Pruébalo con [`examples/embed-demo.html`](examples/embed-demo.html) (ábrelo en el navegador tras clonar) y compáralo con `skills/adaptive-reading/examples/sample-before.html`.

## Estructura del repositorio

```
skills/adaptive-reading/   skill canónica: SKILL.md, assets/, scripts/, references/, examples/
dist/adaptive-reading.js   archivo embebible (lo genera scripts/build.py)
platforms/chat-prompt/     instrucciones de respaldo para chats sin ejecución de código
tests/test_embed.py        comprobaciones con Playwright
scripts/build.py           genera dist/ y release/
```

Tras cambiar `assets/panel.js` o `panel.css`, ejecuta `python3 scripts/build.py`.

## Firma

El panel muestra una línea discreta: «adaptive-reading, de Miguel García Melgar · Mikon Insights» (coautores; GitHub: `mikongame`, `mikoninsights-lab`). Es opcional: la licencia MIT solo exige conservar el aviso de copyright en el código. Para ocultarla usa `data-credit="off"`. Si te ha servido, se agradece un enlace. Mira `CITATION.cff` para citarlo.

## Límites conocidos

- No probado con personas lectoras reales ni lectores de pantalla; la lectura en voz alta usa las voces del navegador (algunas envían el texto a la nube).
- El catalán no lo ha revisado un hablante nativo.
- El fondo oscuro usa un filtro de inversión de color; los bloques oscuros grandes se conservan solo aproximadamente.

Licencia: MIT.
