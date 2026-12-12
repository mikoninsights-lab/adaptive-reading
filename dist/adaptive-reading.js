(function(){if(window.__adaptiveReadingLoaded||document.querySelector('style[data-ar-injected]'))return;var s=document.createElement('style');s.setAttribute('data-ar-injected','');s.textContent="/* adaptive-reading panel v0.3 (MIT). Everything is opt-in: with default settings the page looks exactly as authored. */\n/* ---------- Generated layers (hidden unless chosen) ---------- */\n[data-ar-generated][data-ar-level]{display:none}\nhtml[data-ar-density=\"summary\"] [data-ar-level=\"summary\"],html[data-ar-density=\"steps\"] [data-ar-level=\"summary\"],html[data-ar-density=\"steps\"] [data-ar-level=\"steps\"],html[data-ar-density=\"lead\"] [data-ar-level=\"summary\"]{display:block}\n[data-ar-level=\"summary\"],[data-ar-level=\"steps\"]{margin:.5rem 0 1rem;padding:.7rem 1rem;border-left:5px solid currentColor;background:rgba(127,127,127,.10);border-radius:0 8px 8px 0}\n[data-ar-level=\"summary\"]::before,[data-ar-level=\"steps\"]::before{content:attr(data-ar-label);display:block;font-size:.75em;letter-spacing:.06em;text-transform:uppercase;opacity:.75;margin-bottom:.25rem}\nhtml[data-ar-density=\"summary\"] [data-ar-section]:not([data-ar-open]) [data-ar-level=\"full\"],html[data-ar-density=\"steps\"] [data-ar-section]:not([data-ar-open]) [data-ar-level=\"full\"]{display:none}\n.ar-showfull{display:none;margin:.2rem 0 1rem;padding:.45rem .8rem;border:2px solid #0047ab;border-radius:8px;background:#fff;color:#0047ab;font:600 14px/1.2 system-ui,sans-serif;cursor:pointer}\nhtml[data-ar-density=\"summary\"] .ar-showfull,html[data-ar-density=\"steps\"] .ar-showfull{display:inline-block}\n/* ---------- Layer 1: visual and sensory ---------- */\nhtml[data-ar-size=\"sm\"]:not([data-ar-zoom]){font-size:88%}\nhtml[data-ar-size=\"lg\"]:not([data-ar-zoom]){font-size:115%}\nhtml[data-ar-size=\"xl\"]:not([data-ar-zoom]){font-size:130%}\nhtml[data-ar-spacing=\"moderate\"]{--ar-ls:.05em;--ar-ws:.16em;--ar-lh:1.5}\nhtml[data-ar-spacing=\"wide\"]{--ar-ls:.12em;--ar-ws:.36em;--ar-lh:1.6}\nhtml[data-ar-spacing] body{line-height:var(--ar-lh)!important;letter-spacing:var(--ar-ls)!important;word-spacing:var(--ar-ws)!important;font-variant-ligatures:none!important}\nhtml[data-ar-spacing] h1,html[data-ar-spacing] h2,html[data-ar-spacing] h3{line-height:1.35!important}\nhtml[data-ar-spacing] p,html[data-ar-spacing] li{text-align:left!important}\nhtml[data-ar-spacing=\"wide\"] p,html[data-ar-spacing=\"wide\"] li{margin-bottom:.9em!important}\nhtml[data-ar-width=\"narrow\"] [data-ar-section] p,html[data-ar-width=\"narrow\"] [data-ar-section] li,html[data-ar-width=\"narrow\"] [data-ar-section] td{max-width:62ch}\nhtml[data-ar-font=\"system\"] body,html[data-ar-font=\"system\"] [data-ar-section] *{font-family:Verdana,Arial,system-ui,sans-serif!important}\nhtml[data-ar-bg=\"cream\"] body,html[data-ar-bg=\"cream\"] [data-ar-section],html[data-ar-bg=\"cream\"] [data-ar-section] .card,html[data-ar-bg=\"cream\"] [data-ar-section] table{background:#fbf6e9!important}\nhtml[data-ar-bg=\"calm\"] body,html[data-ar-bg=\"calm\"] [data-ar-section],html[data-ar-bg=\"calm\"] [data-ar-section] .card,html[data-ar-bg=\"calm\"] [data-ar-section] table{background:#eaf1f6!important}\nhtml[data-ar-bg=\"calm\"] body,html[data-ar-bg=\"calm\"] [data-ar-section] *{color:#1f2933!important}\nhtml[data-ar-bg=\"hc\"] body,html[data-ar-bg=\"hcdark\"] body,html[data-ar-bg=\"hc\"] [data-ar-section],html[data-ar-bg=\"hcdark\"] [data-ar-section]{background:#fff!important;color:#000!important}\nhtml[data-ar-bg=\"hc\"] [data-ar-section] *,html[data-ar-bg=\"hcdark\"] [data-ar-section] *{color:#000!important}\nhtml[data-ar-bg=\"plain\"] *{background-image:none!important;box-shadow:none!important;text-shadow:none!important}\nhtml[data-ar-bg=\"plain\"] body,html[data-ar-bg=\"plain\"] [data-ar-section]{background:#fff!important;color:#111!important;font-family:Verdana,Arial,system-ui,sans-serif!important}\n/* Dark: generic inversion so it works on pages whose colours we do not know. Media and the panel are re-inverted. */\nhtml[data-ar-bg=\"dark\"]{filter:invert(.92) hue-rotate(180deg);background:#fff}\nhtml[data-ar-bg=\"hcdark\"]{filter:invert(1) hue-rotate(180deg);background:#fff}\nhtml[data-ar-bg=\"dark\"] img,html[data-ar-bg=\"dark\"] video,html[data-ar-bg=\"dark\"] picture,html[data-ar-bg=\"dark\"] canvas,html[data-ar-bg=\"dark\"] svg image,html[data-ar-bg=\"dark\"] .ar-ui,html[data-ar-bg=\"hcdark\"] img,html[data-ar-bg=\"hcdark\"] video,html[data-ar-bg=\"hcdark\"] picture,html[data-ar-bg=\"hcdark\"] canvas,html[data-ar-bg=\"hcdark\"] .ar-ui{filter:invert(1) hue-rotate(180deg)}\nhtml[data-ar-motion=\"reduce\"] *,html[data-ar-motion=\"reduce\"] *::before,html[data-ar-motion=\"reduce\"] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}\n/* ---------- Layer 2: focus and pace ---------- */\nhtml[data-ar-focus=\"dim\"] [data-ar-section]:not(.ar-current){opacity:.35;transition:opacity .2s}\n.ar-ruler{display:none;position:fixed;inset:0;pointer-events:none;z-index:9990}\nhtml[data-ar-ruler] .ar-ruler{display:block}\n.ar-ruler i{position:absolute;left:0;right:0;display:none}\n.ar-ruler .ar-r-top{top:0;height:calc(var(--ar-y,50vh) - var(--ar-h,32px)/2)}\n.ar-ruler .ar-r-band{top:calc(var(--ar-y,50vh) - var(--ar-h,32px)/2);height:var(--ar-h,32px)}\n.ar-ruler .ar-r-bot{top:calc(var(--ar-y,50vh) + var(--ar-h,32px)/2);bottom:0}\nhtml[data-ar-ruler=\"bar\"] .ar-r-band{display:block;background:rgba(110,110,110,.22);mix-blend-mode:multiply}\nhtml[data-ar-ruler=\"underline\"] .ar-r-band{display:block;height:3px;top:calc(var(--ar-y,50vh) + var(--ar-h,32px)/2);background:#0047ab}\nhtml[data-ar-ruler=\"shade\"] .ar-r-top,html[data-ar-ruler=\"shade\"] .ar-r-bot{display:block;background:rgba(0,0,0,.22)}\nhtml[data-ar-ruler=\"window\"] .ar-r-top,html[data-ar-ruler=\"window\"] .ar-r-bot{display:block;background:rgba(0,0,0,.62)}\n.ar-speaking{background:rgba(255,213,79,.45)!important;outline:2px solid rgba(255,160,0,.7);outline-offset:2px}\n.ar-tts{display:none;position:fixed;left:.75rem;bottom:.75rem;z-index:2147483001;gap:.4rem;align-items:center;padding:.4rem;background:#fff;color:#111;border:2px solid #111;border-radius:12px;font:600 14px/1.2 system-ui,sans-serif}\nhtml[data-ar-tts=\"on\"] .ar-tts{display:flex}\n.ar-tts button{padding:.45rem .7rem;border:2px solid #111;border-radius:8px;background:#fff;color:#111;font:inherit;cursor:pointer}\n/* ---------- Layer 3: structure ---------- */\n.ar-toc,.ar-nav{display:none}\n.ar-toc{position:sticky;top:0;z-index:2147483000;gap:.4rem;flex-wrap:wrap;padding:.5rem .75rem;background:#fff;color:#111;border-bottom:2px solid #111;font:600 14px/1.2 system-ui,sans-serif}\nhtml[data-ar-toc=\"on\"] .ar-toc{display:flex}\n.ar-toc a{padding:.3rem .6rem;border:2px solid #111;border-radius:999px;color:#111;text-decoration:none;background:#fff}\n.ar-toc a[aria-current=\"true\"]{background:#111;color:#fff}\n.ar-nav{position:fixed;left:50%;transform:translateX(-50%);bottom:.75rem;z-index:2147483001;gap:.5rem;align-items:center;padding:.4rem;background:#fff;color:#111;border:2px solid #111;border-radius:12px;font:600 14px/1.2 system-ui,sans-serif}\nhtml[data-ar-focus=\"single\"] .ar-nav{display:flex}\n.ar-nav button{padding:.45rem .7rem;border:2px solid #111;border-radius:8px;background:#fff;color:#111;font:inherit;cursor:pointer}\n@media (max-width:640px){.ar-nav{left:.5rem;transform:none;bottom:4rem}.ar-tts{bottom:4rem}}\n/* ---------- Layer 4: meaning and numbers (glosses are real DOM nodes added at runtime) ---------- */\n.ar-gloss{font-size:.9em;opacity:.9;font-weight:400;font-style:italic}\n.ar-gloss svg{vertical-align:middle;margin-left:.4em;color:#0047ab}\n/* ---------- Panel ---------- */\n.ar-fab{position:fixed;right:.75rem;bottom:.75rem;z-index:2147483002;padding:.6rem .9rem;border:2px solid #111;border-radius:999px;background:#fff;color:#111;font:600 14px/1.2 system-ui,sans-serif;cursor:pointer}\n.ar-panel{position:fixed;right:.75rem;bottom:3.6rem;z-index:2147483002;width:min(380px,calc(100vw - 1.5rem));max-height:78vh;overflow:auto;padding:1rem;background:#fff;color:#111;border:2px solid #111;border-radius:12px;font:14px/1.45 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.25)}\n.ar-panel[hidden]{display:none}\n.ar-panel h2{margin:0 0 .4rem;font-size:17px}\n.ar-panel h3{margin:1rem 0 .2rem;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#0047ab}\n.ar-panel fieldset{margin:.5rem 0;padding:.5rem .7rem;border:1px solid #bbb;border-radius:8px}\n.ar-panel legend{padding:0 .3rem;font-weight:700}\n.ar-panel label{display:block;padding:.15rem 0;cursor:pointer}\n.ar-hint{display:block;margin-top:.3rem;font-size:12.5px;color:#444}\n.ar-actions{display:flex;gap:.5rem;margin-top:.8rem}\n.ar-panel button{padding:.45rem .8rem;border:2px solid #111;border-radius:8px;background:#fff;color:#111;font:inherit;font-weight:600;cursor:pointer}\n.ar-fab:focus-visible,.ar-panel button:focus-visible,.ar-panel input:focus-visible,.ar-nav button:focus-visible,.ar-tts button:focus-visible,.ar-toc a:focus-visible,.ar-showfull:focus-visible{outline:3px solid #0047ab;outline-offset:2px}\n\nhtml[data-ar-bg=\"dark\"] .ar-keep{filter:invert(.92) hue-rotate(180deg)}\nhtml[data-ar-bg=\"hcdark\"] .ar-keep{filter:invert(1) hue-rotate(180deg)}\nhtml[data-ar-bg=\"dark\"] .ar-keep img,html[data-ar-bg=\"dark\"] .ar-keep video,html[data-ar-bg=\"hcdark\"] .ar-keep img,html[data-ar-bg=\"hcdark\"] .ar-keep video{filter:none}\n\n/* v0.4: basic profiles, advanced settings, chips */\n.ar-note{margin:.2rem 0 .5rem;font-size:13px;color:#444}\n.ar-panel label.ar-prof{display:flex;gap:.5rem;align-items:flex-start;padding:.3rem 0}\n.ar-tag{background:#e7ecf4;color:#001f54;border-radius:999px;padding:.05rem .45rem;font-size:11.5px;font-weight:700;white-space:nowrap}\n.ar-star{display:inline-block;margin-left:.3rem;padding:.02rem .4rem;border-radius:999px;background:#fdeee3;color:#8a3d05;font-size:11.5px;font-weight:700}\n.ar-ev{font-weight:400;color:#0047ab;cursor:help}\n.ar-more{margin-top:.3rem;font-size:12.5px;color:#444}\n.ar-more summary{cursor:pointer;color:#0047ab;font-weight:600}\n.ar-adv{margin-top:.8rem;border-top:1px solid #ddd;padding-top:.6rem}\n.ar-adv>summary{cursor:pointer;font-weight:700;font-size:14.5px}\n.ar-panel button.ar-primary{background:#0047ab;color:#fff;border-color:#0047ab}\n.ar-status{margin:.5rem 0 .2rem;font-weight:600}\n#ar-changes-list{margin:.3rem 0 0;padding-left:1.1rem}\n.ar-credit{margin:.4rem 0 0;font-size:12px;color:#444}\n.ar-credit a{color:#0047ab;font-weight:600}\n";(document.head||document.documentElement).appendChild(s);})();
/* adaptive-reading panel v0.5.0 (MIT) by Miguel García Melgar · Mikon Insights. Vanilla JS, no dependencies, no network.
   Reads the markup contract in SKILL.md: data-ar-section, data-ar-level, data-ar-num / -fmt / -pct, data-ar-term, data-ar-figurative. */
(function () {
  "use strict";
  if (window.__adaptiveReadingLoaded) return; // embedded twice: keep the first
  window.__adaptiveReadingLoaded = true;
  var VERSION = "0.5.0";
  var CREDIT_URL = "https://mikoninsights.es";
  var KEY = "ar-prefs-v2";
  var root = document.documentElement;
  var SCRIPT = document.currentScript;
  var CFG = window.ADAPTIVE_READING_CONFIG || {};
  function opt(name) { // data-* on the script tag > ADAPTIVE_READING_CONFIG > undefined
    var v = SCRIPT && SCRIPT.getAttribute ? SCRIPT.getAttribute("data-" + name) : null;
    return v !== null && v !== undefined ? v : CFG[name];
  }
  var CREDIT = !(String(opt("credit")).toLowerCase() === "off" || String(root.getAttribute("data-ar-credit")).toLowerCase() === "off" || CFG.credit === false);
  var lang = "en";
  var I18N = {
    es: {
      open: "Ajustes de lectura", close: "Cerrar", reset: "Restablecer", title: "Ajustes de lectura",
      note: "Original = la página tal como está. Cada ajuste es independiente: combina los que quieras.",
      layers: [["Visual y sensorial", ["size", "spacing", "width", "font", "bg", "motion"]], ["Foco y ritmo", ["focus", "ruler", "tts", "ttsrate", "ttshl"]], ["Estructura y profundidad", ["density", "toc"]], ["Significado y números", ["terms", "literal", "numwords", "numfmt", "numfreq"]]],
      groups: {
        size: ["Tamaño del texto", [["sm", "Pequeño"], ["", "Normal"], ["lg", "Grande"], ["xl", "Muy grande"]]],
        spacing: ["Espaciado (letras y palabras juntas)", [["", "Normal"], ["moderate", "Moderado"], ["wide", "Amplio"]]],
        width: ["Ancho de línea", [["", "Normal"], ["narrow", "Estrecho"]]],
        font: ["Tipo de letra", [["", "Original"], ["system", "Sistema (Verdana)"]]],
        bg: ["Fondo y contraste", [["", "Original"], ["cream", "Crema"], ["calm", "Suave (azul grisáceo)"], ["dark", "Oscuro suave"], ["hc", "Alto contraste claro"], ["hcdark", "Alto contraste oscuro"], ["plain", "Sin diseño (sin decoración)"]]],
        motion: ["Movimiento", [["", "Original"], ["reduce", "Reducido"]]],
        focus: ["Foco", [["off", "Todo visible"], ["dim", "Atenuar lo que no se lee"], ["single", "Una sección cada vez"]]],
        ruler: ["Regla de lectura", [["", "Sin regla"], ["bar", "Barra"], ["underline", "Subrayado"], ["shade", "Sombreado"], ["window", "Ventana (caja de luz)"]]],
        tts: ["Lectura en voz alta", [["off", "Apagada"], ["on", "Mostrar controles"]]],
        ttsrate: ["Velocidad de la voz", [["0.75", "0,75×"], ["1", "1×"], ["1.25", "1,25×"], ["1.5", "1,5×"], ["2", "2×"]]],
        ttshl: ["Resaltado al leer", [["on", "Resaltar lo que se lee"], ["off", "Sin resaltado"]]],
        density: ["Cantidad de texto", [["original", "Original"], ["lead", "Original con resumen"], ["steps", "Resumen y pasos"], ["summary", "Solo resumen"]]],
        toc: ["Índice fijo", [["off", "No"], ["on", "Sí"]]],
        terms: ["Términos técnicos", [["off", "Sin ayuda"], ["on", "Con definición"]]],
        literal: ["Lenguaje figurado", [["off", "Original"], ["on", "Con lectura literal"]]],
        numwords: ["Números en palabras", [["off", "No"], ["on", "Sí"]]],
        numfmt: ["Fechas y cifras largas claras", [["off", "No"], ["on", "Sí"]]],
        numfreq: ["Porcentajes como frecuencia", [["off", "No"], ["on", "Con mini-gráfico"]]]
      },
      hints: {
        spacing: "Letras y palabras se amplían juntas: separar solo las letras puede ralentizar la lectura. Los estudios no coinciden en la cantidad ideal; prueba con tu propia lectura.",
        font: "Preferencia personal: los ensayos no muestran ventaja de las tipografías «para dislexia».",
        bg: "Ajuste de confort visual, no corrige la lectura: los filtros de color no tienen respaldo en revisiones sistemáticas.",
        ruler: "Sigue el ratón o el dedo; con teclado, Alt+↑/↓. Un estudio con 91 lectores con dislexia y 86 sin ella halló más velocidad, sobre todo con dislexia; ningún estilo gusta a todos.",
        tts: "En dificultades lectoras mejora la comprensión (efecto pequeño-moderado en un metaanálisis); en lectores fluidos puede estorbar. Usa la voz de tu navegador: algunas voces envían el texto a la nube.",
        density: "Los resúmenes y pasos los genera el agente a partir del original. «Solo resumen» no borra nada: cada sección tiene un botón para ver el texto completo.",
        literal: "Glosa opcional: el texto original no cambia. Las lecturas las genera el agente; revísalas si el contexto es delicado.",
        numwords: "Puede cargar la lectura si además tienes dislexia: pruébalo junto con el resto.",
        numfreq: "Frecuencias naturales e iconos agrupados ayudan en baja numeracia (estudios con población general; no medido en discalculia)."
      },
      prev: "Anterior", next: "Siguiente", section: "Sección", tocLabel: "Índice de secciones",
      summaryLabel: "Resumen (generado)", stepsLabel: "Pasos (generado)", showFull: "Mostrar texto completo", hideFull: "Ocultar texto completo",
      play: "Leer", pause: "Pausar", stop: "Parar", ttsPrev: "Anterior", ttsNext: "Siguiente", ttsNone: "Tu navegador no ofrece lectura en voz alta.", glossLit: "es decir:"
    },
    en: {
      open: "Reading settings", close: "Close", reset: "Reset", title: "Reading settings",
      note: "Original = the page as written. Each setting is independent: combine any of them.",
      layers: [["Visual and sensory", ["size", "spacing", "width", "font", "bg", "motion"]], ["Focus and pace", ["focus", "ruler", "tts", "ttsrate", "ttshl"]], ["Structure and depth", ["density", "toc"]], ["Meaning and numbers", ["terms", "literal", "numwords", "numfmt", "numfreq"]]],
      groups: {
        size: ["Text size", [["sm", "Small"], ["", "Normal"], ["lg", "Large"], ["xl", "Extra large"]]],
        spacing: ["Spacing (letters and words together)", [["", "Normal"], ["moderate", "Moderate"], ["wide", "Wide"]]],
        width: ["Line width", [["", "Normal"], ["narrow", "Narrow"]]],
        font: ["Typeface", [["", "Original"], ["system", "System (Verdana)"]]],
        bg: ["Background and contrast", [["", "Original"], ["cream", "Cream"], ["calm", "Soft (grey-blue)"], ["dark", "Soft dark"], ["hc", "High contrast light"], ["hcdark", "High contrast dark"], ["plain", "No styling (no decoration)"]]],
        motion: ["Motion", [["", "Original"], ["reduce", "Reduced"]]],
        focus: ["Focus", [["off", "Everything visible"], ["dim", "Dim what is not being read"], ["single", "One section at a time"]]],
        ruler: ["Reading ruler", [["", "No ruler"], ["bar", "Bar"], ["underline", "Underline"], ["shade", "Shade"], ["window", "Window (lightbox)"]]],
        tts: ["Read aloud", [["off", "Off"], ["on", "Show controls"]]],
        ttsrate: ["Voice speed", [["0.75", "0.75×"], ["1", "1×"], ["1.25", "1.25×"], ["1.5", "1.5×"], ["2", "2×"]]],
        ttshl: ["Highlight while reading", [["on", "Highlight what is read"], ["off", "No highlight"]]],
        density: ["Amount of text", [["original", "Original"], ["lead", "Original with summary"], ["steps", "Summary and steps"], ["summary", "Summary only"]]],
        toc: ["Fixed contents bar", [["off", "No"], ["on", "Yes"]]],
        terms: ["Technical terms", [["off", "No help"], ["on", "With definition"]]],
        literal: ["Figurative language", [["off", "Original"], ["on", "With literal reading"]]],
        numwords: ["Numbers in words", [["off", "No"], ["on", "Yes"]]],
        numfmt: ["Clear dates and long figures", [["off", "No"], ["on", "Yes"]]],
        numfreq: ["Percentages as frequencies", [["off", "No"], ["on", "With mini chart"]]]
      },
      hints: {
        spacing: "Letters and words widen together: spreading only the letters can slow reading. Studies disagree on the ideal amount; try it on your own reading.",
        font: "Personal preference: trials show no advantage for \"dyslexia\" typefaces.",
        bg: "A visual comfort setting, not a reading fix: coloured filters lack support in systematic reviews.",
        ruler: "Follows mouse or finger; with a keyboard, Alt+Up/Down. A study with 91 readers with dyslexia and 86 without found faster reading, mostly with dyslexia; no style suits everyone.",
        tts: "In reading difficulties it improves comprehension (small-to-moderate effect in a meta-analysis); with fluent readers it can get in the way. It uses your browser's voice: some voices send text to the cloud.",
        density: "Summaries and steps are generated by the agent from the original. \"Summary only\" deletes nothing: each section has a button to show the full text.",
        literal: "Optional gloss: the original text does not change. Literal readings are generated by the agent; check them where context is sensitive.",
        numwords: "May add reading load if you also have dyslexia: try it alongside the rest.",
        numfreq: "Natural frequencies and grouped icons help with low numeracy (general-population studies; not measured in dyscalculia)."
      },
      prev: "Previous", next: "Next", section: "Section", tocLabel: "Section contents",
      summaryLabel: "Summary (generated)", stepsLabel: "Steps (generated)", showFull: "Show full text", hideFull: "Hide full text",
      play: "Read", pause: "Pause", stop: "Stop", ttsPrev: "Previous", ttsNext: "Next", ttsNone: "Your browser does not offer read aloud.", glossLit: "i.e.:"
    },
    ca: {
      open: "Ajustos de lectura", close: "Tanca", reset: "Restableix", title: "Ajustos de lectura",
      note: "Original = la pàgina tal com és. Cada ajust és independent: combina els que vulguis.",
      layers: [["Visual i sensorial", ["size", "spacing", "width", "font", "bg", "motion"]], ["Focus i ritme", ["focus", "ruler", "tts", "ttsrate", "ttshl"]], ["Estructura i profunditat", ["density", "toc"]], ["Significat i números", ["terms", "literal", "numwords", "numfmt", "numfreq"]]],
      groups: {
        size: ["Mida del text", [["sm", "Petit"], ["", "Normal"], ["lg", "Gran"], ["xl", "Molt gran"]]],
        spacing: ["Espaiat (lletres i paraules juntes)", [["", "Normal"], ["moderate", "Moderat"], ["wide", "Ample"]]],
        width: ["Amplada de línia", [["", "Normal"], ["narrow", "Estreta"]]],
        font: ["Tipus de lletra", [["", "Original"], ["system", "Sistema (Verdana)"]]],
        bg: ["Fons i contrast", [["", "Original"], ["cream", "Crema"], ["calm", "Suau (blau grisós)"], ["dark", "Fosc suau"], ["hc", "Alt contrast clar"], ["hcdark", "Alt contrast fosc"], ["plain", "Sense disseny (sense decoració)"]]],
        motion: ["Moviment", [["", "Original"], ["reduce", "Reduït"]]],
        focus: ["Focus", [["off", "Tot visible"], ["dim", "Atenua el que no es llegeix"], ["single", "Una secció cada cop"]]],
        ruler: ["Regle de lectura", [["", "Sense regle"], ["bar", "Barra"], ["underline", "Subratllat"], ["shade", "Ombrejat"], ["window", "Finestra (caixa de llum)"]]],
        tts: ["Lectura en veu alta", [["off", "Apagada"], ["on", "Mostra els controls"]]],
        ttsrate: ["Velocitat de la veu", [["0.75", "0,75×"], ["1", "1×"], ["1.25", "1,25×"], ["1.5", "1,5×"], ["2", "2×"]]],
        ttshl: ["Ressaltat en llegir", [["on", "Ressalta el que es llegeix"], ["off", "Sense ressaltat"]]],
        density: ["Quantitat de text", [["original", "Original"], ["lead", "Original amb resum"], ["steps", "Resum i passos"], ["summary", "Només resum"]]],
        toc: ["Índex fix", [["off", "No"], ["on", "Sí"]]],
        terms: ["Termes tècnics", [["off", "Sense ajuda"], ["on", "Amb definició"]]],
        literal: ["Llenguatge figurat", [["off", "Original"], ["on", "Amb lectura literal"]]],
        numwords: ["Números en paraules", [["off", "No"], ["on", "Sí"]]],
        numfmt: ["Dates i xifres llargues clares", [["off", "No"], ["on", "Sí"]]],
        numfreq: ["Percentatges com a freqüència", [["off", "No"], ["on", "Amb mini-gràfic"]]]
      },
      hints: {
        spacing: "Lletres i paraules s'amplien juntes: separar només les lletres pot alentir la lectura. Els estudis no coincideixen en la quantitat ideal; prova-ho amb la teva lectura.",
        font: "Preferència personal: els assajos no mostren avantatge de les tipografies «per a la dislèxia».",
        bg: "Ajust de comoditat visual, no corregeix la lectura: els filtres de color no tenen suport en revisions sistemàtiques.",
        ruler: "Segueix el ratolí o el dit; amb teclat, Alt+↑/↓. Un estudi amb 91 lectors amb dislèxia i 86 sense va trobar més velocitat, sobretot amb dislèxia; cap estil agrada a tothom.",
        tts: "En dificultats lectores millora la comprensió (efecte petit-moderat en un metaanàlisi); en lectors fluids pot destorbar. Fa servir la veu del navegador: algunes veus envien el text al núvol.",
        density: "Els resums i passos els genera l'agent a partir de l'original. «Només resum» no esborra res: cada secció té un botó per veure el text complet.",
        literal: "Glossa opcional: el text original no canvia. Les lectures les genera l'agent; revisa-les si el context és delicat.",
        numwords: "Pot carregar la lectura si a més tens dislèxia: prova-ho juntament amb la resta.",
        numfreq: "Freqüències naturals i icones agrupades ajuden amb baixa numeracia (estudis amb població general; no mesurat en discalcúlia)."
      },
      prev: "Anterior", next: "Següent", section: "Secció", tocLabel: "Índex de seccions",
      summaryLabel: "Resum (generat)", stepsLabel: "Passos (generat)", showFull: "Mostra el text complet", hideFull: "Amaga el text complet",
      play: "Llegeix", pause: "Pausa", stop: "Atura", ttsPrev: "Anterior", ttsNext: "Següent", ttsNone: "El teu navegador no ofereix lectura en veu alta.", glossLit: "és a dir:"
    }
  };
  I18N.es.b = { ask: "¿Qué te cuesta al leer?", note: "Marca lo que te represente. No hace falta diagnóstico.",
      items: { adhd: ["Me cuesta mantener la atención", "TDAH"], dyslexia: ["Las letras se me mezclan o leo despacio", "Dislexia"], dyscalculia: ["Los números me cuestan", "Discalculia"], autism: ["Me cuesta lo figurado o lo implícito", "Autismo"], gifted: ["Me aburre lo simplificado o repetido", "Altas capacidades"] },
      tags: { adhd: "TDAH", dyslexia: "Dislexia", dyscalculia: "Discalculia", autism: "Autismo", gifted: "AACC" },
      none: "Prefiero no decirlo / no sé", apply: "Aplicar", undo: "Deshacer", statusNone: "Sin perfil aplicado: la página está como el original.", statusProfile: "Aplicado: ", custom: "personalizado",
      changes: "Ver qué ha cambiado", nochanges: "Nada que cambiar.", adv: "Ajustes avanzados",
      legend: "★ = se sugiere si marcas ese perfil; es un punto de partida, no una norma. ● hay estudios (no siempre en ese grupo) · ○ criterio de diseño.",
      evStudy: "con estudios", evDesign: "criterio de diseño", suggested: "Sugerido para", more: "Más info",
      credit: "adaptive-reading, de", privacy: "Tus elecciones se guardan solo en este navegador y no se envían a ningún sitio. No sustituyen una valoración profesional.",
      langGroup: ["Idioma del panel", [["", "Automático"], ["es", "Castellano"], ["ca", "Català"], ["en", "English"]]] };
  I18N.ca.b = { ask: "Què et costa en llegir?", note: "Marca el que et representi. No cal diagnòstic.",
      items: { adhd: ["Em costa mantenir l'atenció", "TDAH"], dyslexia: ["Les lletres se'm barregen o llegeixo a poc a poc", "Dislèxia"], dyscalculia: ["Els números em costen", "Discalcúlia"], autism: ["Em costa el figurat o l'implícit", "Autisme"], gifted: ["M'avorreix el que és simplificat o repetit", "Altes capacitats"] },
      tags: { adhd: "TDAH", dyslexia: "Dislèxia", dyscalculia: "Discalcúlia", autism: "Autisme", gifted: "AACC" },
      none: "Prefereixo no dir-ho / no ho sé", apply: "Aplica", undo: "Desfés", statusNone: "Cap perfil aplicat: la pàgina és com l'original.", statusProfile: "Aplicat: ", custom: "personalitzat",
      changes: "Veure què ha canviat", nochanges: "Res a canviar.", adv: "Ajustos avançats",
      legend: "★ = se suggereix si marques aquest perfil; és un punt de partida, no una norma. ● hi ha estudis (no sempre en aquest grup) · ○ criteri de disseny.",
      evStudy: "amb estudis", evDesign: "criteri de disseny", suggested: "Suggerit per a", more: "Més info",
      credit: "adaptive-reading, de", privacy: "Les teves tries es desen només en aquest navegador i no s'envien enlloc. No substitueixen una valoració professional.",
      langGroup: ["Idioma del panell", [["", "Automàtic"], ["es", "Castellano"], ["ca", "Català"], ["en", "English"]]] };
  I18N.en.b = { ask: "What do you find hard when reading?", note: "Tick what applies to you. No diagnosis needed.",
      items: { adhd: ["I find it hard to keep my attention", "ADHD"], dyslexia: ["Letters mix up or I read slowly", "Dyslexia"], dyscalculia: ["Numbers are hard for me", "Dyscalculia"], autism: ["Figurative or implied meaning is hard for me", "Autism"], gifted: ["Simplified or repeated text bores me", "Gifted"] },
      tags: { adhd: "ADHD", dyslexia: "Dyslexia", dyscalculia: "Dyscalculia", autism: "Autism", gifted: "Gifted" },
      none: "I'd rather not say / not sure", apply: "Apply", undo: "Undo", statusNone: "No profile applied: the page is as the original.", statusProfile: "Applied: ", custom: "customised",
      changes: "See what changed", nochanges: "Nothing to change.", adv: "Advanced settings",
      legend: "★ = suggested if you tick that profile; a starting point, not a rule. ● studies exist (not always in that group) · ○ design judgement.",
      evStudy: "studies exist", evDesign: "design judgement", suggested: "Suggested for", more: "More info",
      credit: "adaptive-reading, by", privacy: "Your choices are saved only in this browser and sent nowhere. They do not replace a professional assessment.",
      langGroup: ["Panel language", [["", "Automatic"], ["es", "Castellano"], ["ca", "Català"], ["en", "English"]]] };
  var T = I18N.en;
  var DEFAULTS = { size: "", spacing: "", width: "", font: "", bg: "", motion: "", focus: "off", ruler: "", tts: "off", ttsrate: "1", ttshl: "on", density: "original", toc: "off", terms: "off", literal: "off", numwords: "off", numfmt: "off", numfreq: "off", profiles: "", custom: "", lang: "" };
  var NOATTR = { ttsrate: 1, ttshl: 1, profiles: 1, custom: 1, lang: 1 };
  var QUICK = { size: 1, lang: 1, ttsrate: 1, ttshl: 1 };
  var prefs = {};

  // ---------- profiles: single source of truth for presets and for the ★ chips ----------
  var PROFILES = {
    adhd:        { set: { focus: "dim", density: "lead", toc: "on", motion: "reduce", width: "narrow", bg: "calm", ruler: "bar" } },
    dyslexia:    { set: { spacing: "moderate", width: "narrow", ruler: "bar", tts: "on" } },
    dyscalculia: { set: { numwords: "on", numfmt: "on", numfreq: "on" } },
    autism:      { set: { terms: "on", literal: "on", toc: "on", motion: "reduce", bg: "calm" } },
    gifted:      { set: { toc: "on" } }
  };
  var EVID = { spacing: 1, ruler: 1, tts: 1, numfreq: 1 }; // 1 = studies exist (not always in that group); the rest is design judgement
  var RANK = { spacing: ["", "moderate", "wide"] };         // on a conflict the milder value wins
  var STARS = { density: { original: ["gifted", "autism"] } };
  Object.keys(PROFILES).forEach(function (p) { var st = PROFILES[p].set; Object.keys(st).forEach(function (k) { STARS[k] = STARS[k] || {}; (STARS[k][st[k]] = STARS[k][st[k]] || []).push(p); }); });
  function mergeProfiles(list) {
    var out = {};
    function skip(k) { return !HAS_SECTIONS && NEEDS_SECTIONS[k]; }
    list.forEach(function (p) {
      var st = PROFILES[p].set;
      Object.keys(st).forEach(function (k) {
        if (skip(k)) return;
        var v = st[k], cur = out[k];
        if (!cur) out[k] = { v: v, by: [p] };
        else if (cur.v === v) cur.by.push(p);
        else if (RANK[k] && RANK[k].indexOf(v) < RANK[k].indexOf(cur.v)) out[k] = { v: v, by: [p] };
      });
    });
    return out;
  }
  function normLang(x) { x = (x || "").slice(0, 2).toLowerCase(); return x === "es" || x === "ca" || x === "en" ? x : ""; }
  function resolveLang() {
    var navs = navigator.languages && navigator.languages.length ? [].slice.call(navigator.languages) : [navigator.language || ""];
    var c = [prefs.lang, opt("lang"), root.getAttribute("data-ar-lang"), root.getAttribute("lang"), document.body && document.body.getAttribute("lang")].concat(navs);
    for (var i = 0; i < c.length; i++) { var n = normLang(c[i]); if (n) return n; }
    return "en";
  }
  function setLang() { lang = resolveLang(); T = I18N[lang]; }
  function ttsLang() { return root.getAttribute("data-ar-lang") || root.getAttribute("lang") || { es: "es-ES", ca: "ca-ES", en: "en-US" }[lang]; }
  var sections = [].slice.call(document.querySelectorAll("[data-ar-section]"));
  var HAS_SECTIONS = sections.length > 0;
  var NEEDS_SECTIONS = { focus: 1, density: 1, toc: 1 }; // settings that only make sense when the page is marked up in sections
  var current = 0;
  var UF = "onbeforematch" in document.documentElement; // hidden="until-found" keeps Ctrl+F working
  var SPEECH = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  var STORE = CFG.storage || { // an extension can supply { get, set, remove } backed by its own storage
    get: function (k) { return localStorage.getItem(k); },
    set: function (k, v) { localStorage.setItem(k, v); },
    remove: function (k) { localStorage.removeItem(k); }
  };
  function load() {
    var saved = {};
    try { saved = JSON.parse(STORE.get(KEY) || "{}"); } catch (e) { saved = {}; }
    prefs = {};
    Object.keys(DEFAULTS).forEach(function (k) { prefs[k] = typeof saved[k] === "string" ? saved[k] : DEFAULTS[k]; });
    if (!("motion" in saved) && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) prefs.motion = "reduce";
  }
  function save() { try { STORE.set(KEY, JSON.stringify(prefs)); } catch (e) { /* storage may be unavailable */ } }

  // ---------- dark mode: keep large dark blocks (hero, CTA) dark instead of inverting them to light ----------
  function lum(c) {
    var m = /rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,/]+([\d.]+))?/.exec(c || ""); if (!m) return null;
    if (m[4] !== undefined && parseFloat(m[4]) < 0.9) return null;
    var v = [m[1], m[2], m[3]].map(function (x) { x = x / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function markKeep() {
    [].slice.call(document.querySelectorAll(".ar-keep")).forEach(function (n) { n.classList.remove("ar-keep"); });
    if (prefs.bg !== "dark" && prefs.bg !== "hcdark") return;
    [].slice.call(document.body.querySelectorAll("*")).forEach(function (el) {
      if (el.closest(".ar-ui") || el.closest(".ar-keep") || el.offsetWidth < window.innerWidth * 0.6 || el.offsetHeight < 40) return;
      var cs = getComputedStyle(el), l = lum(cs.backgroundColor);
      if (l === null && cs.backgroundImage && cs.backgroundImage.indexOf("gradient") > -1) l = lum((/rgba?\([^)]*\)/.exec(cs.backgroundImage) || [])[0]);
      if (l !== null && l < 0.15) el.classList.add("ar-keep");
    });
  }

  // ---------- text size ----------
  // Root font-size (%) scales pages written in rem/em. Pages written in px ignore it, so we measure and,
  // if the text did not grow, scale the page content with CSS zoom instead (never our own UI).
  var SIZE_F = { sm: 0.88, lg: 1.15, xl: 1.3 };
  var ZOOM_SKIP = ".ar-ui,.ar-toc,.ar-nav,.ar-tts,.ar-ruler,script,style,link,meta,template";
  function sizeProbe() {
    var list = document.body.querySelectorAll("p,li,td,dd,h2,h3,span,div"), i, el;
    for (i = 0; i < list.length; i++) {
      el = list[i];
      if (el.closest(".ar-ui,.ar-toc,.ar-nav,.ar-tts,.ar-ruler") || !(el.textContent || "").trim() || !el.offsetParent) continue;
      if ([].some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim(); })) return el;
    }
    return null;
  }
  function clearZoom() {
    root.removeAttribute("data-ar-zoom");
    [].forEach.call(document.querySelectorAll("[data-ar-zoomed]"), function (n) { n.style.removeProperty("zoom"); n.removeAttribute("data-ar-zoomed"); });
  }
  function applySize() {
    clearZoom();
    var f = SIZE_F[prefs.size]; if (!f) return;
    var probe = sizeProbe(); if (!probe) return;
    var cur = root.getAttribute("data-ar-size");
    root.removeAttribute("data-ar-size"); var base = parseFloat(getComputedStyle(probe).fontSize);
    root.setAttribute("data-ar-size", cur); var now = parseFloat(getComputedStyle(probe).fontSize);
    if (!base || Math.abs(now / base - f) < Math.abs(now / base - 1)) return; // the root rule worked
    root.setAttribute("data-ar-zoom", "1");
    [].forEach.call(document.body.children, function (n) {
      if (n.matches(ZOOM_SKIP)) return;
      n.style.setProperty("zoom", String(f)); n.setAttribute("data-ar-zoomed", "");
    });
  }

  // ---------- apply ----------
  function apply() {
    Object.keys(DEFAULTS).forEach(function (k) {
      if (NOATTR[k]) { if (k === "ttsrate" || k === "ttshl") root.removeAttribute("data-ar-" + k); return; }
      if (prefs[k] === "") root.removeAttribute("data-ar-" + k); else root.setAttribute("data-ar-" + k, prefs[k]);
    });
    if (prefs.focus === "single") showSection(current, true); else { sections.forEach(function (s) { setHidden(s, false); s.classList.remove("ar-current"); }); }
    if (prefs.focus !== "single") current = pickCurrent();
    if (prefs.focus === "dim" || prefs.toc === "on") markCurrent();
    applySize(); updateNav(); applyGlosses(); markKeep();
    if (prefs.tts !== "on") ttsStop();
    var rate = document.getElementById("ar-ttsrate-note"); if (rate) rate.hidden = SPEECH;
  }
  function setHidden(el, hide) {
    if (hide) { el.setAttribute("hidden", UF ? "until-found" : ""); } else { el.removeAttribute("hidden"); }
  }

  // ---------- sections, focus, navigation ----------
  function pickCurrent() {
    if (!sections.length) return 0;
    var doc = document.documentElement, mid = window.innerHeight / 2, best = 0, bestDist = Infinity;
    if (window.innerHeight + window.pageYOffset >= doc.scrollHeight - 2) return sections.length - 1;
    for (var i = 0; i < sections.length; i++) {
      var r = sections[i].getBoundingClientRect();
      if (r.height === 0) continue;
      if (r.top <= mid && r.bottom >= mid) return i;
      var d = Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
      if (d < bestDist) { bestDist = d; best = i; }
    }
    return best;
  }
  function syncToScroll() {
    if (prefs.focus === "single") return;
    var i = pickCurrent();
    if (i !== current || !document.querySelector(".ar-current")) { current = i; if (prefs.focus === "dim" || prefs.toc === "on") markCurrent(); updateNav(); }
  }
  function markCurrent() {
    sections.forEach(function (s, i) { s.classList.toggle("ar-current", i === current); });
    document.querySelectorAll(".ar-toc a").forEach(function (a, i) { if (i === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  function showSection(i, keepScroll) {
    current = Math.max(0, Math.min(sections.length - 1, i));
    sections.forEach(function (s, k) { setHidden(s, k !== current); });
    markCurrent(); updateNav();
    if (!keepScroll) window.scrollTo(0, 0);
  }
  function updateNav() {
    var label = document.getElementById("ar-nav-label");
    if (label) label.textContent = T.section + " " + (current + 1) + "/" + sections.length;
  }

  // ---------- glosses: real DOM nodes, so screen readers and copy/paste see them ----------
  function gloss(el, text, pct) {
    var s = document.createElement("span"); s.className = "ar-gloss"; s.setAttribute("data-ar-generated", ""); s.textContent = " (" + text + ")";
    if (pct != null) {
      var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), n = Math.max(0, Math.min(100, Math.round(pct)));
      svg.setAttribute("width", "70"); svg.setAttribute("height", "70"); svg.setAttribute("viewBox", "0 0 70 70"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", text);
      for (var i = 0; i < 100; i++) {
        var r = document.createElementNS(NS, "rect"); r.setAttribute("x", (i % 10) * 7); r.setAttribute("y", Math.floor(i / 10) * 7); r.setAttribute("width", 6); r.setAttribute("height", 6);
        r.setAttribute("fill", "currentColor"); if (i >= n) r.setAttribute("opacity", ".18"); svg.appendChild(r);
      }
      s.appendChild(svg);
    }
    el.insertAdjacentElement("afterend", s);
  }
  function applyGlosses() {
    [].slice.call(document.querySelectorAll(".ar-gloss")).forEach(function (g) { g.remove(); });
    if (prefs.terms === "on") [].slice.call(document.querySelectorAll("[data-ar-term][data-def]")).forEach(function (e) { gloss(e, e.getAttribute("data-def")); });
    if (prefs.literal === "on") [].slice.call(document.querySelectorAll("[data-ar-figurative][data-literal]")).forEach(function (e) { gloss(e, T.glossLit + " " + e.getAttribute("data-literal")); });
    if (prefs.numwords === "on") [].slice.call(document.querySelectorAll("[data-ar-num][data-ar-context]")).forEach(function (e) { gloss(e, e.getAttribute("data-ar-context")); });
    if (prefs.numfmt === "on") [].slice.call(document.querySelectorAll("[data-ar-fmt][data-ar-context]")).forEach(function (e) { gloss(e, e.getAttribute("data-ar-context")); });
    if (prefs.numfreq === "on") [].slice.call(document.querySelectorAll("[data-ar-pct][data-ar-context]")).forEach(function (e) { gloss(e, e.getAttribute("data-ar-context"), parseFloat(e.getAttribute("data-pct"))); });
  }

  // ---------- read aloud (Web Speech API) ----------
  var tts = { on: false, paused: false, i: 0, blocks: [] };
  function ttsBlocks() {
    var scope = sections.length ? sections : [document.body], sel = "h1,h2,h3,p,li,td,th,blockquote,figcaption", out = [];
    scope.forEach(function (sc) {
      [].slice.call(sc.querySelectorAll(sel)).forEach(function (el) {
        if (el.closest(".ar-ui") || el.querySelector(sel)) return;
        if (!el.offsetParent && getComputedStyle(el).position !== "fixed") return;
        if ((el.textContent || "").replace(/\s+/g, " ").trim().length < 2) return;
        out.push(el);
      });
    });
    return out;
  }
  function ttsText(el) { var c = el.cloneNode(true); [].slice.call(c.querySelectorAll(".ar-gloss,.ar-showfull")).forEach(function (n) { n.remove(); }); return c.textContent.replace(/\s+/g, " ").trim(); }
  function pickVoice() {
    var vs = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [], l = ttsLang().toLowerCase(), best = null;
    vs.forEach(function (v) {
      if (v.lang.toLowerCase().indexOf(l.slice(0, 2)) !== 0) return;
      var sc = (v.lang.toLowerCase() === l ? 2 : 0) + (/natural|neural|online|premium|enhanced/i.test(v.name) ? 3 : 0) + (v.localService ? 1 : 0);
      if (!best || sc > best.sc) best = { v: v, sc: sc };
    });
    return best && best.v;
  }
  function ttsMark(el) {
    [].slice.call(document.querySelectorAll(".ar-speaking")).forEach(function (n) { n.classList.remove("ar-speaking"); });
    if (el && prefs.ttshl === "on") el.classList.add("ar-speaking");
  }
  function ttsSpeak(i) {
    if (!SPEECH) return;
    speechSynthesis.cancel();
    if (i < 0 || i >= tts.blocks.length) { ttsStop(); return; }
    tts.i = i; tts.on = true; tts.paused = false;
    var el = tts.blocks[i], u = new SpeechSynthesisUtterance(ttsText(el)), v = pickVoice();
    u.lang = ttsLang(); if (v) u.voice = v; u.rate = parseFloat(prefs.ttsrate) || 1;
    u.onend = function () { if (tts.on && !tts.paused && tts.i === i) ttsSpeak(i + 1); };
    ttsMark(el);
    if (el.scrollIntoView) el.scrollIntoView({ block: "center", behavior: prefs.motion === "reduce" ? "auto" : "smooth" });
    speechSynthesis.speak(u); ttsButtons();
  }
  function ttsStart() {
    tts.blocks = ttsBlocks(); if (!tts.blocks.length) return;
    var start = 0; for (var k = 0; k < tts.blocks.length; k++) { var r = tts.blocks[k].getBoundingClientRect(); if (r.bottom > 0 && r.top < window.innerHeight * 0.7) { start = k; break; } }
    ttsSpeak(start);
  }
  function ttsToggle() {
    if (!tts.on) { ttsStart(); return; }
    if (tts.paused) { tts.paused = false; speechSynthesis.resume(); } else { tts.paused = true; speechSynthesis.pause(); }
    ttsButtons();
  }
  function ttsStop() { tts.on = false; tts.paused = false; if (SPEECH) speechSynthesis.cancel(); ttsMark(null); ttsButtons(); }
  function ttsButtons() { var b = document.getElementById("ar-tts-play"); if (b) b.textContent = tts.on && !tts.paused ? T.pause : T.play; }

  // ---------- reading ruler ----------
  var ruler = null, rulerY = null;
  function setRulerY(y) {
    rulerY = Math.max(0, Math.min(window.innerHeight, y));
    var fs = parseFloat(getComputedStyle(document.body).fontSize) || 16;
    root.style.setProperty("--ar-y", rulerY + "px"); root.style.setProperty("--ar-h", Math.round(fs * 2) + "px");
  }
  function buildRuler() {
    ruler = document.createElement("div"); ruler.className = "ar-ruler ar-ui"; ruler.setAttribute("aria-hidden", "true");
    ruler.innerHTML = '<i class="ar-r-top"></i><i class="ar-r-band"></i><i class="ar-r-bot"></i>';
    document.body.appendChild(ruler); setRulerY(window.innerHeight / 2);
    window.addEventListener("pointermove", function (e) { if (prefs.ruler) setRulerY(e.clientY); }, { passive: true });
    window.addEventListener("touchmove", function (e) { if (prefs.ruler && e.touches[0]) setRulerY(e.touches[0].clientY); }, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (!prefs.ruler || !e.altKey || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
      e.preventDefault(); setRulerY((rulerY == null ? window.innerHeight / 2 : rulerY) + (e.key === "ArrowDown" ? 1 : -1) * 28);
    });
  }

  // ---------- build UI ----------
  function optLabel(k, v) { var o = T.groups[k][1].filter(function (x) { return x[0] === v; })[0]; return o ? o[1] : v; }
  function tag(p) { return T.b.tags[p]; }
  function selectedProfiles() { return (prefs.profiles || "").split(",").filter(function (p) { return PROFILES[p]; }); }
  function chips(k, v) {
    var ps = (STARS[k] || {})[v]; if (!ps) return "";
    return ' <span class="ar-star" aria-label="' + T.b.suggested + " " + ps.map(tag).join(", ") + '">★ ' + ps.map(tag).join(" · ") + "</span>";
  }
  function fieldset(k, group) {
    var g = group || T.groups[k], ev = "";
    if (STARS[k]) { var st = EVID[k] ? [T.b.evStudy, "●"] : [T.b.evDesign, "○"]; ev = ' <span class="ar-ev" role="img" aria-label="' + st[0] + '" title="' + st[0] + '">' + st[1] + "</span>"; }
    var h = '<fieldset><legend>' + g[0] + ev + "</legend>";
    g[1].forEach(function (o) { h += '<label><input type="radio" name="ar-' + k + '" value="' + o[0] + '" data-k="' + k + '"> ' + o[1] + chips(k, o[0]) + "</label>"; });
    if (T.hints[k]) h += '<details class="ar-more"><summary>' + T.b.more + "</summary>" + T.hints[k] + "</details>";
    if (k === "tts") h += '<span class="ar-hint" id="ar-ttsrate-note" hidden>' + T.ttsNone + "</span>";
    return h + "</fieldset>";
  }
  function renderStatus() {
    var el = document.getElementById("ar-status"); if (!el) return;
    var ps = selectedProfiles();
    el.textContent = ps.length ? T.b.statusProfile + ps.map(tag).join(" + ") + (prefs.custom ? " · " + T.b.custom : "") : T.b.statusNone;
    var ul = document.getElementById("ar-changes-list"); if (!ul) return;
    ul.innerHTML = "";
    var m = mergeProfiles(ps), ks = Object.keys(m);
    if (!ks.length) { var li0 = document.createElement("li"); li0.textContent = T.b.nochanges; ul.appendChild(li0); return; }
    ks.forEach(function (k) {
      var li = document.createElement("li");
      li.textContent = T.groups[k][0] + ": " + optLabel(k, m[k].v) + " · " + m[k].by.map(tag).join(", ") + " " + (EVID[k] ? "●" : "○");
      ul.appendChild(li);
    });
  }
  var undoSnap = null;
  function applyProfiles(list) {
    undoSnap = JSON.parse(JSON.stringify(prefs));
    var base = JSON.parse(JSON.stringify(DEFAULTS));
    Object.keys(QUICK).forEach(function (k) { base[k] = prefs[k]; });
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) base.motion = "reduce";
    var m = mergeProfiles(list);
    Object.keys(m).forEach(function (k) { base[k] = m[k].v; });
    base.profiles = list.join(","); base.custom = "";
    prefs = base; save(); apply(); renderStatus();
  }

  function buildOnce() {
    sections.forEach(function (s, idx) {
      s.addEventListener("beforematch", function () { if (prefs.focus === "single") showSection(idx, true); if (s.querySelector("[data-ar-level=full]") && !s.hasAttribute("data-ar-open")) s.setAttribute("data-ar-open", ""); });
    });
    if (sections.length) {
      var ticking = false;
      var onScroll = function () { if (ticking || prefs.focus === "single") return; ticking = true; requestAnimationFrame(function () { ticking = false; syncToScroll(); }); };
      window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll);
    }
    document.addEventListener("keydown", function (e) {
      var panel = document.getElementById("ar-panel"), fab = document.querySelector(".ar-fab");
      if (e.key === "Escape" && panel && !panel.hidden) { panel.hidden = true; if (fab) { fab.setAttribute("aria-expanded", "false"); fab.focus(); } }
    });
    // A click outside the panel closes it (clicks on our own controls do not; a scroll or text selection is not a click).
    document.addEventListener("click", function (e) {
      var panel = document.getElementById("ar-panel"), fab = document.querySelector(".ar-fab");
      if (!panel || panel.hidden || !e.target || !e.target.closest || e.target.closest(".ar-ui,.ar-toc,.ar-nav,.ar-tts") || !document.contains(e.target)) return;
      panel.hidden = true; if (fab) fab.setAttribute("aria-expanded", "false");
    });
  }

  function buildUI() {
    sections.forEach(function (s) {
      if (!s.querySelector('[data-ar-level="steps"]')) s.setAttribute("data-ar-no-steps", "");
      var h = s.querySelector("[data-ar-level=summary]"); if (h) h.setAttribute("data-ar-label", T.summaryLabel);
      var st = s.querySelector("[data-ar-level=steps]"); if (st) st.setAttribute("data-ar-label", T.stepsLabel);
      var full = s.querySelector("[data-ar-level=full]");
      if (h && full) {
        var open0 = s.hasAttribute("data-ar-open");
        var b = document.createElement("button"); b.type = "button"; b.className = "ar-showfull ar-ui"; b.setAttribute("aria-expanded", String(open0)); b.textContent = open0 ? T.hideFull : T.showFull;
        b.addEventListener("click", function () { var open = s.hasAttribute("data-ar-open"); if (open) s.removeAttribute("data-ar-open"); else s.setAttribute("data-ar-open", ""); b.setAttribute("aria-expanded", String(!open)); b.textContent = open ? T.showFull : T.hideFull; });
        (st || h).insertAdjacentElement("afterend", b);
      }
    });
    var toc = document.createElement("nav"); toc.className = "ar-toc ar-ui"; toc.setAttribute("aria-label", T.tocLabel);
    sections.forEach(function (s, i) {
      var h = s.querySelector("h2"), a = document.createElement("a");
      a.href = "#"; a.textContent = h ? h.textContent.replace(/^\s*\d+\s*/, "") : T.section + " " + (i + 1);
      a.addEventListener("click", function (e) { e.preventDefault(); current = i; if (prefs.focus === "single") showSection(i); else { markCurrent(); s.scrollIntoView({ behavior: prefs.motion === "reduce" ? "auto" : "smooth", block: "start" }); } });
      toc.appendChild(a);
    });
    document.body.insertBefore(toc, document.body.firstChild);

    var nav = document.createElement("div"); nav.className = "ar-nav ar-ui";
    nav.innerHTML = '<button type="button" id="ar-prev"></button><span id="ar-nav-label"></span><button type="button" id="ar-next"></button>';
    document.body.appendChild(nav);
    document.getElementById("ar-prev").textContent = "◀ " + T.prev; document.getElementById("ar-next").textContent = T.next + " ▶";
    document.getElementById("ar-prev").addEventListener("click", function () { showSection(current - 1); });
    document.getElementById("ar-next").addEventListener("click", function () { showSection(current + 1); });

    var bar = document.createElement("div"); bar.className = "ar-tts ar-ui"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", T.groups.tts[0]);
    bar.innerHTML = '<button type="button" id="ar-tts-prev"></button><button type="button" id="ar-tts-play"></button><button type="button" id="ar-tts-next"></button><button type="button" id="ar-tts-stop"></button>';
    document.body.appendChild(bar);
    document.getElementById("ar-tts-prev").textContent = "◀ " + T.ttsPrev; document.getElementById("ar-tts-next").textContent = T.ttsNext + " ▶";
    document.getElementById("ar-tts-stop").textContent = T.stop; document.getElementById("ar-tts-play").textContent = T.play;
    document.getElementById("ar-tts-play").addEventListener("click", ttsToggle);
    document.getElementById("ar-tts-stop").addEventListener("click", ttsStop);
    document.getElementById("ar-tts-prev").addEventListener("click", function () { if (!tts.on) { ttsStart(); return; } ttsSpeak(tts.i - 1); });
    document.getElementById("ar-tts-next").addEventListener("click", function () { if (!tts.on) { ttsStart(); return; } ttsSpeak(tts.i + 1); });

    var fab = document.createElement("button"); fab.type = "button"; fab.className = "ar-fab ar-ui"; fab.textContent = "⚙ " + T.open;
    fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "ar-panel");
    var panel = document.createElement("div"); panel.className = "ar-panel ar-ui"; panel.id = "ar-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", T.title);
    var B = T.b, html = "<h2>" + T.title + "</h2>";
    html += '<div class="ar-basic"><h3>' + B.ask + '</h3><p class="ar-note">' + B.note + "</p>";
    ["adhd", "dyslexia", "dyscalculia", "autism", "gifted"].forEach(function (p) {
      html += '<label class="ar-prof"><input type="checkbox" data-p="' + p + '"> <span>' + B.items[p][0] + ' <small class="ar-tag">' + B.items[p][1] + "</small></span></label>";
    });
    html += '<label class="ar-prof"><input type="checkbox" data-p="none"> <span>' + B.none + "</span></label>";
    html += '<div class="ar-actions"><button type="button" id="ar-apply" class="ar-primary">' + B.apply + '</button><button type="button" id="ar-undo">' + B.undo + "</button></div>";
    html += '<p id="ar-status" class="ar-status" role="status"></p><details id="ar-changes" class="ar-more"><summary>' + B.changes + '</summary><ul id="ar-changes-list"></ul></details>';
    html += fieldset("size") + "</div>";
    html += '<details class="ar-adv" id="ar-adv"><summary>' + B.adv + '</summary><p class="ar-note">' + B.legend + "</p>";
    T.layers.forEach(function (layer) {
      var ks = layer[1].filter(function (k) { return k !== "size" && (HAS_SECTIONS || !NEEDS_SECTIONS[k]); }); if (!ks.length) return;
      html += "<h3>" + layer[0] + "</h3>";
      ks.forEach(function (k) { html += fieldset(k); });
    });
    html += "<h3>" + B.langGroup[0] + "</h3>" + fieldset("lang", B.langGroup) + "</details>";
    html += '<p class="ar-note">' + B.privacy + "</p>";
    if (CREDIT) html += '<p class="ar-credit">' + B.credit + ' <a href="' + CREDIT_URL + '" target="_blank" rel="noopener noreferrer">Miguel García Melgar · Mikon Insights</a> · v' + VERSION + "</p>";
    html += '<div class="ar-actions"><button type="button" id="ar-reset">' + T.reset + '</button><button type="button" id="ar-close">' + T.close + "</button></div>";
    panel.innerHTML = html;
    document.body.appendChild(panel); document.body.appendChild(fab);

    function sync() {
      panel.querySelectorAll("input[type=radio]").forEach(function (r) { r.checked = (prefs[r.getAttribute("data-k")] || "") === r.value; });
      var ps = selectedProfiles();
      panel.querySelectorAll("input[data-p]").forEach(function (c) { c.checked = ps.indexOf(c.getAttribute("data-p")) > -1; });
    }
    function toggle(open) { panel.hidden = !open; fab.setAttribute("aria-expanded", String(open)); if (open) { sync(); var f = panel.querySelector("input[data-p]"); if (f) f.focus(); } else fab.focus(); }
    fab.addEventListener("click", function () { toggle(panel.hidden); });
    panel.addEventListener("change", function (e) {
      var t = e.target, p = t.getAttribute("data-p");
      if (p) {
        panel.querySelectorAll("input[data-p]").forEach(function (c) { var q = c.getAttribute("data-p"); if (t.checked && ((p === "none" && q !== "none") || (p !== "none" && q === "none"))) c.checked = false; });
        return;
      }
      var k = t.getAttribute("data-k"); if (!k) return;
      prefs[k] = t.value;
      if (!QUICK[k] && prefs.profiles) prefs.custom = "1";
      save();
      if (k === "lang") { rebuildUI(); return; }
      apply(); renderStatus();
    });
    document.getElementById("ar-apply").addEventListener("click", function () {
      var list = [].slice.call(panel.querySelectorAll("input[data-p]:checked")).map(function (c) { return c.getAttribute("data-p"); }).filter(function (q) { return q !== "none" && PROFILES[q]; });
      applyProfiles(list); sync();
    });
    document.getElementById("ar-undo").addEventListener("click", function () { if (!undoSnap) return; prefs = undoSnap; undoSnap = null; save(); apply(); renderStatus(); sync(); });
    document.getElementById("ar-reset").addEventListener("click", function () { prefs = JSON.parse(JSON.stringify(DEFAULTS)); undoSnap = null; try { STORE.remove(KEY); } catch (e) {} setLang(); rebuildUI(); });
    document.getElementById("ar-close").addEventListener("click", function () { toggle(false); });
    sync(); renderStatus();
    return { panel: panel, toggle: toggle };
  }

  function rebuildUI() {
    var old = document.getElementById("ar-panel"), wasOpen = old && !old.hidden, advOpen = old && old.querySelector("#ar-adv") && old.querySelector("#ar-adv").open;
    ttsStop();
    [].slice.call(document.querySelectorAll(".ar-fab,.ar-panel,.ar-toc,.ar-nav,.ar-tts,.ar-showfull")).forEach(function (n) { n.remove(); });
    setLang();
    var ui = buildUI();
    if (advOpen) document.getElementById("ar-adv").open = true;
    if (wasOpen) ui.panel.hidden = false, document.querySelector(".ar-fab").setAttribute("aria-expanded", "true");
    apply(); renderStatus();
  }

  window.AdaptiveReading = {
    version: VERSION,
    open: function () { var p = document.getElementById("ar-panel"); if (p && p.hidden) document.querySelector(".ar-fab").click(); },
    close: function () { var p = document.getElementById("ar-panel"); if (p && !p.hidden) document.querySelector(".ar-fab").click(); },
    hasSections: function () { return HAS_SECTIONS; }
  };
  function init() { load(); setLang(); buildOnce(); buildUI(); buildRuler(); apply(); renderStatus(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
