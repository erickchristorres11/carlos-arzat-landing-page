---
name: Carlos Arzat, asesoría de retiro, protección y negocio
description: Landing personal de un actuario asesor, con herramientas que calculan, bandas de color por pilar y tipografía editorial serif.
colors:
  white: "#ffffff"
  hero-paper: "#fcf9f8"
  head: "#101010"
  ink: "#202020"
  body: "#3a3a3a"
  mute: "#5e5a58"
  line: "#ebe5e2"
  blue: "#2e71f1"
  blue-deep: "#1f58c7"
  blue-pressed: "#1a4aa8"
  footer-blue: "#1a6fe0"
  footer-cta-ink: "#0f3f86"
  whatsapp-green: "#187a41"
  whatsapp-green-pressed: "#136836"
  retiro-mint: "#def4f0"
  retiro-ink: "#1c601c"
  retiro-panel: "#134513"
  proteccion-peach: "#fbeae4"
  proteccion-ink: "#c40d12"
  proteccion-panel: "#8a080c"
  negocio-ink: "#2a34c6"
  negocio-panel: "#1d2590"
  sky-tint: "#e0eefd"
  sky-tint-ink: "#303030"
  badge-blue: "#eef3fd"
  error-red: "#b3261e"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(42px, 4.6vw, 66px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  motto:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(32px, 4.4vw, 64px)"
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(34px, 3.8vw, 54px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.2
  role:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(28px, 2.75vw, 42px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  body-lead:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(16px, 1.25vw, 19px)"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
  fine:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "6px"
  field: "10px"
  button-block: "12px"
  card: "16px"
  panel: "20px"
  hero: "24px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 6.9vw, 100px)"
  section: "clamp(88px, 11vw, 160px)"
  split-gap: "clamp(16px, 2vw, 28px)"
  field-gap: "18px"
  block-gap: "28px"
  chip-gap: "8px"
components:
  button-whatsapp:
    backgroundColor: "{colors.whatsapp-green}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "17px 26px 17px 22px"
  button-whatsapp-hover:
    backgroundColor: "{colors.whatsapp-green-pressed}"
  button-submit:
    backgroundColor: "{colors.blue-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.button-block}"
    height: "58px"
  button-submit-hover:
    backgroundColor: "{colors.blue-pressed}"
  chip-theme:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "9px 16px"
  chip-theme-selected:
    backgroundColor: "{colors.head}"
    textColor: "{colors.white}"
  hero-card:
    backgroundColor: "{colors.hero-paper}"
    rounded: "{rounded.hero}"
  calc-inputs:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.panel}"
    padding: "44px"
  calc-result-retiro:
    backgroundColor: "{colors.retiro-panel}"
    textColor: "{colors.white}"
    rounded: "{rounded.panel}"
    padding: "36px"
  calc-result-proteccion:
    backgroundColor: "{colors.proteccion-panel}"
    textColor: "{colors.white}"
    rounded: "{rounded.panel}"
    padding: "36px"
  calc-result-negocio:
    backgroundColor: "{colors.negocio-panel}"
    textColor: "{colors.white}"
    rounded: "{rounded.panel}"
  privacy-notice:
    backgroundColor: "{colors.white}"
    textColor: "{colors.body}"
    typography: "{typography.body}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.head}"
    rounded: "{rounded.field}"
    height: "50px"
  contact-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.head}"
    rounded: "{rounded.card}"
    padding: "24px 64px 26px 26px"
  footer:
    backgroundColor: "{colors.footer-blue}"
    textColor: "{colors.white}"
---

# Design System: Carlos Arzat, asesoría de retiro, protección y negocio

Registrado a partir del build en `sitio/index.html`, `sitio/styles.css` y `sitio/main.js`. Donde el contrato `.impeccable/surfaces/sitio-index-html.md` y PRODUCT.md difieren del código, manda el código.

## Overview

**Creative North Star: "La mesa del actuario"**

Una página clara y editorial donde cada pilar de servicio (retiro, protección, negocio) es una banda de color propia con una herramienta que calcula en vivo. El serif Playfair da voz y título; Poppins hace el trabajo de lectura. El azul de marca aparece como acento puntual y como cierre en el footer. La confianza se construye con cifras, credenciales verificables y calculadoras que responden, no con adornos.

La densidad es media y generosa en vertical: secciones de 88 a 160 px de aire, tarjetas blancas de esquinas amplias sobre bandas pastel, bloques de resultado en tinta oscura con texto blanco. La estructura (hero en tarjeta, lema, bandas por pilar, formulario, método, sobre mí, footer azul) y la tipografía vienen de la referencia dineshrevunuru.com, según los comentarios del propio CSS.

**Key Characteristics:**
- Una banda de color por pilar, con pareja fondo pastel / tinta saturada / panel oscuro de resultado.
- Tarjetas blancas de 20 px sobre bandas, con sombra ambiental teñida de la tinta del pilar.
- Serif para títulos y cifras; sans para todo lo demás.
- Entrada escalonada discreta, desactivada con reduced-motion.
- Contenido visible por defecto; el movimiento solo se añade con JS.

## Colors

Paleta de neutros cálidos casi blancos, un azul de marca y tres parejas pastel/tinta, una por pilar.

### Primary
- **Azul de marca** (`{colors.blue}`): punto del monograma, subrayado de enlaces de nav, rol en el hero, selección de texto, foco, énfasis del lema.
- **Azul profundo** (`{colors.blue-deep}`): botones de acción (enviar, "Quiero mi diagnóstico"), enlaces secundarios, numeración del formulario, foco de campos. Más oscuro que el azul de marca para pasar AA con texto blanco.
- **Azul pulsado** (`{colors.blue-pressed}`): hover de botones azules.

### Secondary
- **Menta de retiro** (`{colors.retiro-mint}`) con tinta verde bosque (`{colors.retiro-ink}`) y panel de resultado (`{colors.retiro-panel}`): sección Retiro y estado de éxito del formulario.
- **Durazno de protección** (`{colors.proteccion-peach}`) con tinta roja (`{colors.proteccion-ink}`) y panel granate oscuro (`{colors.proteccion-panel}`): sección Protección.
- **Negocio sobre papel** (fondo `{colors.hero-paper}`) con tinta índigo (`{colors.negocio-ink}`) y panel (`{colors.negocio-panel}`): sección Análisis de negocio. Su banda ya no es lavanda: usa el papel del hero (`--hero-bg`) y un filete superior hacia Contacto.
- **Verde WhatsApp oscurecido** (`{colors.whatsapp-green}`, hover `{colors.whatsapp-green-pressed}`): todo botón y enlace que abre WhatsApp, incluida la segunda tarjeta de contacto.

### Tertiary
- **Azul footer** (`{colors.footer-blue}`): fondo del footer; texto blanco. Un punto más profundo que el de la referencia para contraste AA.
- **Azul cielo** (`{colors.sky-tint}`, tinta `{colors.sky-tint-ink}`): marco del video y mosaicos de "Detrás de los números".
- **Azul de aviso** (`{colors.badge-blue}`): insignia informativa del formulario.

### Neutral
- **Blanco** (`{colors.white}`): fondo de página, tarjetas de entradas, campos.
- **Papel del hero** (`{colors.hero-paper}`): tarjeta del hero, banda de Negocio, sección de solicitud y método.
- **Tinta de títulos** (`{colors.head}`), **tinta** (`{colors.ink}`), **cuerpo** (`{colors.body}`), **apagado** (`{colors.mute}`): jerarquía de texto, de más a menos fuerte.
- **Línea** (`{colors.line}`): filetes y bordes de 1 a 1.5 px.
- **Rojo de error** (`{colors.error-red}`): validación del formulario y avisos.

### Named Rules
**The Pillar Pair Rule.** Cada pilar usa su pareja completa (fondo, tinta, panel oscuro; en Negocio el fondo es el papel del hero) definida por las variables `--bg`, `--c`, `--c-deep` de su sección. Los componentes internos (títulos, rangos, FAQ, números) leen esas variables y no fijan color propio.

**The White-On-Ink Rule.** Los paneles de resultado son tinta oscura con texto blanco; los datos secundarios usan blanco con opacidad, nunca grises.

**The Blue Is Action Rule.** El azul se reserva para acento y acción. Los pilares nunca se pintan de azul de marca.

## Typography

**Display Font:** Playfair Display (con Georgia, Times New Roman, serif), pesos 500, 600, 700
**Body Font:** Poppins (con system-ui, -apple-system, Segoe UI, sans-serif), pesos 300 a 600

**Character:** Serif editorial para saludo, títulos y cifras; sans geométrica para lectura y controles. Las cifras de calculadoras y credenciales usan numerales lining y tabulares.

### Hierarchy
- **Display** (600, clamp 42 a 66 px, 1.08): saludo del hero "Hola, soy Carlos,".
- **Motto** (500, clamp 32 a 64 px, 1.16): lema en cita grande.
- **Headline** (600, clamp 34 a 54 px, 1.08): título de cada banda de pilar y de "Hablemos de tu plan"; los encabezados de Método y Sobre mí usan clamp 32 a 48 px.
- **Title** (600, 22 a 32 px, 1.2): subtítulos de bloque, FAQ y "Quién te asesora", títulos de tarjetas, cifras de credenciales.
- **Role** (Poppins 600, clamp 28 a 42 px): línea de rol en azul bajo el saludo.
- **Body** (400, 16 px, 1.65; lead 16 a 19 px, 1.7): texto corrido; textos largos limitados a 30 a 44 em.
- **Label** (500, 14 a 14.5 px): etiquetas de campo, chips, pie de resultados.
- **Fine** (12 a 13.5 px): extremos de rangos y eje de gráfica a 12 px; ayudas, notas (`.out-note`, 13 px), avisos (`.out-fine`, 13 px) y etiqueta `.out-flag` (13.5 px/600) del panel de resultado, todos en blanco pleno.

### Named Rules
**The Serif For Voice And Numbers Rule.** Playfair para títulos, cifras de resultado y numeración; Poppins para etiquetas, botones y párrafos.

## Layout

Contenedor `.wrap` de 1440 px máximo con gutter fluido (20 px a 100 px, 6.9vw). Ritmo vertical por sección fluido (88 a 160 px); el lema usa 100% arriba y 55% abajo; la solicitud y el método bajan a 60% de ese ritmo para unirse con un filete.

Calculadoras: rejilla 1.2fr / 0.8fr, entradas a la izquierda y resultado pegajoso (`position:sticky; top:24px`) a la derecha. Bajo cada una, pie de FAQ (izquierda) y "Quién te asesora" (derecha) en la misma proporción. Contacto: tres tarjetas en fila, luego rejilla de tres columnas con el texto en una y el formulario en dos. Credenciales: cuatro columnas separadas por filetes.

Responsive: a 1000 px las rejillas pasan a una columna, el hero reordena con `grid-template-areas` en "copy", "photo", "creds" (texto, selector y WhatsApp primero, video después, credenciales al final, sin montar el video sobre la tarjeta) y el resultado deja de ser pegajoso; a 900 px el método apila; a 860 px las tarjetas de contacto apilan; a 720 px la nav mantiene los cinco enlaces en una fila con scroll horizontal y aparece la barra inferior de acciones; a 560 px los campos pasan a una columna.

## Elevation & Depth

Híbrido: superficies planas con capas tonales (blanco sobre pastel) y una sombra ambiental difusa en tarjetas y botones.

### Shadow Vocabulary
- **Tarjeta de pilar** (`0 1px 0 rgba(0,0,0,.03), 0 24px 48px -32px color-mix(in srgb, var(--c) 50%, transparent)`): entradas de calculadora y lista de negocio; se tiñe con la tinta del pilar.
- **Tarjeta de formulario** (`0 1px 0 rgba(0,0,0,.03), 0 28px 56px -36px rgba(31,88,199,.45)`): formulario de lead.
- **Botón elevado** (`0 10px 24px -12px rgba(16,16,16,.35)`, hover `0 16px 30px -14px rgba(16,16,16,.4)`): botón WhatsApp y píldoras; hover sube 2 px.
- **Marco de video** (`0 2px 0 rgba(0,0,0,.03), 0 30px 60px -34px rgba(31,88,199,.55)`).

### Named Rules
**The Soft Lift Rule.** Las sombras son siempre difusas, con offset vertical largo y blur mayor que el offset. Elevan en hover (translateY -2px), nunca decoran en reposo salvo en tarjetas de herramienta.

## Shapes

Esquinas amplias y escalonadas por jerarquía: hero 24 px, paneles y tarjetas de herramienta 20 px, tarjetas de contacto 16 px, insignia y botón de envío 12 px, campos 10 px, mosaicos 12 px, tablero 6 px; píldoras (999 px) para chips, botones de WhatsApp, acciones fijas y barra de composición. Filetes de 1 px (`line`) para tablas y listas numeradas, bordes de 1.5 px para campos y tarjetas de contacto. Marcadores cuadrados de 10 px con esquina 3 px en las leyendas de resultado. El tablero de ajedrez del Método es un SVG de 72 px con casilla actual en azul de marca.

## Components

### Navegación
Monograma "Ca." en Playfair 38 px (punto azul) a la izquierda; cinco enlaces (Retiro, Protección, Negocio, Método, Contacto) en Poppins 17 px/500 con subrayado azul de 1.5 px que se dibuja al hover. En móvil (hasta 720 px) los cinco enlaces quedan en una sola fila de 14.5 px con scroll horizontal (`overflow-x:auto`, sin barra visible); ninguno se oculta.

### Hero con video
Tarjeta de papel de 24 px, copy a la izquierda y video a la derecha, alineado con el título y el final del texto (en ≤1000 px el video baja bajo el copy, centrado, 84% de ancho hasta 360 px, proporción 4/5). El marco de video es de 20 px, con botón "Ver video" blanco en píldora con punto azul profundo; al reproducir, el botón se desvanece. Pie de la tarjeta: cuatro credenciales (Playfair 18 a 22 px) separadas por filetes. El video actual es una pieza de prueba (deuda conocida).

### Selector de tema
Grupo de radios en chips de píldora: blanco con borde `line`, hover con borde azul, seleccionado en tinta casi negra con texto blanco. Alimenta el mensaje del botón verde de WhatsApp. Debajo, enlaces alternativos en azul profundo.

### Calculadoras de retiro y protección
Tarjeta blanca de 20 px con bloques separados por filete y leyenda serif en la tinta del pilar. Campos de dinero con subrayado que toma la tinta al foco, cifra serif de 24 a 30 px; rangos con pista de 6 px que se rellena con la tinta y pulgar circular blanco bordeado. Panel de resultado sticky en el panel oscuro del pilar: etiqueta, total serif de 40 a 58 px, filas con filetes translúcidos, nota, CTA blanco que desliza su flecha 4 px, la etiqueta `.out-flag` (pastilla blanca al 16%, 13.5 px/600, "Simulación ilustrativa, no garantizada" o "Estimación ilustrativa, no garantizada") junto a la cifra, y avisos `.out-note` y `.out-fine` a 13 px en blanco pleno, sin opacidad reducida. El texto de la cifra dice "podrías tener", no "tendrías". Retiro dibuja una gráfica apilada (Afore verde claro, PPR blanco); Protección una barra de composición de la suma asegurada (ingresos, deudas, educación, fondo) en blanco y rosados.

### Preguntas frecuentes
`details` con filetes en la tinta del pilar al 25%, resumen en Poppins 16.5 px/500 y chevrón dibujado con bordes que gira 180 grados al abrir; el hover pinta el resumen de la tinta del pilar. Respuestas a 15.5 px con ancho máximo 44 em.

### Quién te asesora
Tarjeta blanca de 20 px con monograma circular de 52 px (fondo y tinta del pilar) y lista numerada de pasos con numerales serif en la tinta del pilar.

### Análisis de negocio
Banda sobre papel del hero (`#fcf9f8`) con tinta índigo y filete superior hacia Contacto (`.plan-biz + .lead`); lista de dos columnas en tarjeta blanca; numeral serif de 28 px en índigo y título serif de 22 a 26 px por celda.

### Formulario de lead
Tarjeta blanca de 20 px con insignia azul claro, rejilla de dos columnas, campos de 50 px con borde de 1.5 px (`#ded7d3`), esquina 10 px, foco con borde azul profundo y halo de 3 px. Teléfono con lada de 118 px. Errores en rojo bajo el campo, consentimiento con casilla azul profunda y enlace al aviso de privacidad (`#aviso-privacidad`, azul profundo), campo trampa oculto, botón de 58 px que se desactiva en gris (`#c9c2be`) y baja a 75% mientras envía (`aria-busy`). Estado de éxito en la tinta verde de retiro, de fallo en rojo. Envía por EmailJS desde `main.js`.

### Tarjetas de contacto
Tres tarjetas blancas de 16 px con borde de 1.5 px, título serif, descripción y círculo de flecha a la derecha. Hover: borde azul profundo, sube 2 px; la segunda (WhatsApp) cambia a verde.

### Footer
Azul de marca profundo con nombre serif de 44 a 84 px en blanco, rol, ciudad, invitación, botón blanco con texto azul oscuro y flecha animada, líneas de contacto y redes; filete translúcido, enlace "Aviso de privacidad" en blanco y aviso de herramientas ilustrativas en 13 px. Foco y selección invertidos a blanco.

### Acciones fijas
Píldora blanca en la esquina inferior derecha en escritorio (WhatsApp verde, agenda, solicitud en azul profundo); en móvil, barra inferior de tres botones con icono y texto. Se oculta mientras el botón del hero o las zonas de solicitud y footer están a la vista.

### Mosaicos "Detrás de los números"
Cuatro mosaicos de 12 px sobre azul cielo (`{colors.sky-tint}`), título serif de 22 px y texto de 14.5 px en tinta `{colors.sky-tint-ink}`, sin ornamento: los mosaicos ya no tienen `::before`.

### Método: tableros de avance
Tres pasos en columnas con filetes; cada uno lleva un tablero SVG de 4 × 4 casillas (72 px, esquina 6 px) que marca el avance de la pieza: casilla anterior en azul de marca al 28% y actual en azul de marca. Se conserva porque indica el avance de apertura, medio juego y final.

### Aviso de privacidad
Sección `#aviso-privacidad` al final de `main`, con filete superior `line`, título serif de 26 a 34 px y cuerpo de 15 px/1.7 en `{colors.body}` con ancho máximo de 46 em y etiquetas en negrita en `{colors.head}`. Es un borrador (LFPDPPP). Se enlaza desde el consentimiento del formulario y desde el footer; los enlaces van en azul profundo (blanco en el footer).

### Movimiento
- **Entrada escalonada:** `.seq` marca los bloques; `main.js` añade `.wait` solo a los que empiezan fuera de pantalla (más allá del 90% de la altura) y un IntersectionObserver (umbral 0.1, margen inferior -8%) lo retira, con retraso de 120 ms por elemento del mismo lote. `.seq.wait` = opacidad 0, desplazamiento 30 px y blur 4 px; la transición dura 1 s con `cubic-bezier(.16,1,.3,1)`.
- **Hero:** los hijos de `.hero-copy` suben con la animación `rise` (24 px, 1 s) y el video con `lift` (40 px, 1.2 s, retraso .15 s).
- **Hover:** subida de 2 px en botones y tarjetas (.4 s), flechas que se desplazan 4 px (.3 s), subrayado de nav que se dibuja (.35 s).
- **Reduced-motion:** `.wait` nunca se aplica y el observador no se crea; el CSS desactiva animaciones, reduce las transiciones a .01 ms y fija el desplazamiento suave en auto. El contenido es visible por defecto sin JS.

## Do's and Don'ts

### Do:
- **Do** dar a cada pilar nuevo su pareja pastel / tinta / panel y leerla con `--bg`, `--c`, `--c-deep`.
- **Do** mantener texto blanco sobre paneles oscuros y sobre `{colors.blue-deep}` y `{colors.footer-blue}`, que están ajustados para AA.
- **Do** usar Playfair para títulos y cifras (numerales lining tabulares) y Poppins para el resto.
- **Do** usar el verde WhatsApp solo para acciones que abren WhatsApp.
- **Do** dejar el contenido visible por defecto y animar solo con `.js` y sin reduced-motion.

### Don't:
- **Don't** usar azul de marca como color de pilar ni sombras duras con offset sin blur.
- **Don't** añadir ornamentos puramente decorativos en mosaicos o fondos; los tableros del Método son indicador de avance, no adorno.
- **Don't** bajar el texto de ayuda o legal por debajo de 13 px en superficies nuevas.
- **Don't** ocultar enlaces de navegación en móvil; se desplazan en fila.
- **Don't** bajar avisos de simulación o legales de 13 px ni reducirles la opacidad.

## Deudas conocidas (no son diseño deseado)

Observadas en el build; no se canonizan ni se heredan:
- **Video de prueba:** `assets/video-carlos.mp4` y su póster son piezas provisionales.
- **Aviso de privacidad en borrador:** pendiente de validación legal y de domicilio completo del responsable.
- **Granate más oscuro que el contrato:** el panel de Protección usa `{colors.proteccion-panel}` (#8a080c) y no el #c40d12 del contrato; #c40d12 es más brillante, no más contenido, y queda como tinta de texto y detalles.
- **`.seq.wait` sin salvavidas:** si el IntersectionObserver no dispara, los bloques marcados quedan en opacidad 0.
- **Pendientes de contenido:** liga de agenda (`AGENDA_URL` vacío, abre WhatsApp), enlaces de redes y logos de aseguradoras.
- **Contrato desfasado:** `.impeccable/surfaces/sitio-index-html.md` y PRODUCT.md siguen describiendo retrato y tarjetas pastel que ya no existen.
