# contenedoresmaritimos.net — migración de WordPress a Astro

## Quién manda
Yama, no técnico: castellano de España, de tú, sin jerga. Lo hace Claude.
Cada informe dice el estado del cambio (local / commit / main desplegado).

## Decisiones (sección 0 del prompt)
Por ahora se aplican las opciones por defecto, pendiente de confirmación:
- Dec. 1 — Dónde trabaja Claude: **sin terminal en el PC** (esta sesión no
  tiene `device_bash`). El trabajo de código se hace en un entorno en la
  nube y se entrega a esta carpeta. El navegador (Claude in Chrome / el
  navegador integrado) está bloqueado por los permisos de sitio de la
  cuenta para contenedoresmaritimos.net — no se ha podido usar. WebFetch
  llega al dominio pero tiene un límite de URL nuevas por sesión (se agotó
  tras ~155 páginas). La mejor fuente ha resultado ser el propio XML de
  WordPress: `_elementor_data` trae el contenido real de 192 páginas, así
  que de ahí se ha sacado `estructura-viva.json` y `contenido-vivo.json`
  completos sin depender de red.
- Dec. 2 [pendiente]
- Dec. 3 [pendiente — depende de tener el kit]
- Dec. 4 [pendiente]
- Dec. 5 [pendiente]
- Dec. 6 [pendiente]
- Dec. 7 [pendiente]
Regla del H1: [pendiente — ver informes/inventario.md]

## Marca y diseño
Sector y público: [pendiente] · Tres palabras: [pendiente] ·
Webs de referencia: [pendiente]
Lenguaje visual aprobado (Fase 3): **A · Travesía** (aprobado por Yama el 2026-10-26): azul marino #0b2a4a del globo del logo, amarillo #f2c200 de la raya del logo para la acción (texto marino encima), azul #1561a8 para enlaces; Sora en titulares e Inter en texto; barra amarilla bajo cada H2. Detalle en el comentario de :root de src/styles/global.css.

## Reglas
- Método: PROMPT-MIGRACION-V6.md. Antes de cada fase, lee esa fase y la
  sección E. kit/web-final se consulta por el mapa B2, no entero.
- Contenido original intocable salvo petición (regla + seco + commit propio).
- Nada inventado. Lo nuevo, desde src/data/.
- Desde la Fase 2: `npm run todo` a 0; desde la 3, también `todo:visual`.
- Informes en informes/; no listar carpetas enormes.
- Agentes: PROHIBIDO escribir ficheros.

## Datos
AdSense [pendiente] · GA4 [pendiente] · WhatsApp [pendiente] ·
teléfono [pendiente] · correo [pendiente] · horario [pendiente] ·
formulario: Contact Form 7 "Consulta" vía Essential Addons — campos: nombre,
teléfono, provincia/localidad, asunto/consulta, aceptación de política de
privacidad; botón "Enviar"; aviso de email a wordpress@contenedoresmaritimos.net
(y una dirección personal que aparece en el export, a confirmar con Yama
si sigue siendo la correcta) ·
DNS en [pendiente] · repositorio [pendiente] · sitio de Netlify [pendiente].
Páginas con tráfico (Search Console, últimos 3 meses): /salta/, /ferrol/,
/rosario/, /necochea/, /bariloche/, /argentina/, /santa-fe/, /neuquen/,
/talavera-de-la-reina/, /mendoza/, /la-plata/.

## Decisiones de Yama sobre las páginas de ciudad (26-10-2026)
- NO fusionar ni redirigir páginas de ciudad, aunque tengan poco tráfico.
- NO tocar las duplicadas (valencia/container-valencia, ourense/orense,
  girona/gerona, santiago-de-compostela/compostela): se quedan las dos.
- Para diferenciarlas, solo se AÑADE información propia (src/lib/ciudades.ts),
  nunca se quita ni se cambia el texto original.

## Lanzamiento (Fase 7) — 26-10-2026
- DNS del dominio pasados a Netlify (NS1: dns1-4.p01.nsone.net) por Yama.
- Web lanzada: sin noindex (solo /gracias/ y 404), robots.txt abierto con sitemap,
  netlify.app y www redirigen al dominio, redirecciones de wp-content y sitemaps de Yoast.
- AdSense ca-pub-7333712322602518 + ads.txt; verificación de Bing (msvalidate).
- PENDIENTE URGENTE (Yama): copiar a Netlify DNS los registros de correo de OVH
  (MX 1 mx4.mail.ovh.net, MX 10 mx3.mail.ovh.net, CNAME autodiscover → mailconfig.ovh.net,
  TXT openai-domain-verification, A ftp → 51.255.26.63).
- GA4 G-K004KECS3H en todas las páginas (06-11-2026; src/data/site.json, lo pinta Base.astro).
- PENDIENTE: sitemap.xml ya enviado por Yama en Search
  Console (03-11-2026; Bing sin confirmar); aviso por correo del formulario «consulta» configurado en Netlify Forms por Yama (12-11-2026); falta la prueba real (rellenar la web y comprobar que llega); hosting viejo un mes más.

## Ubicaciones nuevas (27-10-2026)
- Tanda 1 (11) y tanda 2 (54: ciudades grandes, costa, islas y comunidades) en src/data/ciudades-nuevas.json; se generan con `node scripts/ciudades-nuevas.mjs && node scripts/geo-ciudades.mjs`. Foto principal y de H2 con la palabra clave en nombre y alt. Región de Murcia y Cabo de Palos no se crean (ya existen /murcia/ y La Manga: evitar canibalismo).
- Tanda 3: 11 provincias de Argentina, ya dentro de /ar/ (Córdoba: slug cordoba-argentina, dirección /ar/cordoba/).
- Tanda 5: 48 ciudades de España de más de unos 30.000 habitantes (Palma de Mallorca, Torrent, Cornellà, Vic…).
- Tanda 4: 33 ciudades de Argentina en /ar/ (CABA, Gran Buenos Aires, Litoral, interior, norte y Patagonia). No se crean Córdoba capital, Corrientes ni Santiago del Estero ciudad (mismo nombre que su provincia: canibalismo).

## Servicios (28-10-2026)
- Entrada «Servicios» en el menú de España y en el de Argentina (delante de «Provincias»), con «Todos los servicios» y los 8 servicios; y la página resumen /servicios-contenedores-maritimos/ (y /ar/) lista los 8 con enlace. Lo hace Servicios: 8 páginas + resumen (/servicios-contenedores-maritimos/), 51 fotos con nombre propio (edita menus.json; se puede repetir) y después Versiones de Argentina: /ar/medidas/, /ar/tipos/, /ar/venta/, /ar/alquiler/, /ar/transporte/, /ar/construcciones-con-contenedores/, /ar/comprar/, /ar/servicios-contenedores-maritimos/, /ar/de-20-pies/, /ar/de-40-pies/, /ar/high-cube/, /ar/refrigerados/, /ar/open-top/, /ar/flat-rack/, /ar/open-side/, /ar/dry-van/, /ar/cisternas/, /ar/almacenamiento/, /ar/ventilados/, /ar/casas/, /ar/oficinas/, /ar/sanitarios/, /ar/locales-comerciales/, /ar/contacto/ (307 fotos con nombre propio). Si se rehace menus.json, volver a ejecutarlo. Los servicios no tienen versión /ar/: el menú de Argentina enlaza las mismas páginas.
- El pie lista todos los servicios desde servicios-paginas.json.

## Argentina en /ar/ (27-10-2026, decidido con Yama)
- Las 20 páginas de Argentina se movieron de la raíz a /ar/ (/argentina/ → /ar/, /salta/ → /ar/salta/…) con
  `node scripts/mover-argentina.mjs`; lista en src/data/rutas-ar.json y redirecciones 301 en netlify.toml.
- España se queda en la raíz. Hreflang es-ES / es-AR / x-default solo entre las portadas / y /ar/ (únicas
  páginas equivalentes); las de Argentina llevan lang es-AR. Si se rehacen menus.json o los JSON de páginas desde
  referencia/, volver a ejecutar mover-argentina.mjs. Los comprobadores traducen las rutas con scripts/rutas-ar.mjs.
- Versión de Argentina de precios y segunda mano: /ar/precios/ y /ar/segunda-mano/ (src/data/argentina-paginas.json,
  `node scripts/paginas-temas.mjs src/data/argentina-paginas.json`), en dólares con las cifras del original. Hreflang
  es-ES/es-AR entre portada, precios y segunda mano (src/lib/rutas.ts). El menú y las páginas de Argentina enlazan
  esas versiones («equivalentes» en rutas-ar.json); el menú de Argentina lleva las provincias nuevas en «Provincias»
  y las ciudades nuevas en el desplegable de «Container Argentina» (ciudades-nuevas.mjs). Orden: ciudades-nuevas → geo-ciudades → mover-argentina.
- Versiones de Argentina de las páginas generales (medidas, tipos, venta, alquiler, transporte, construcciones,
  comprar, servicios, los 15 tipos de contenedor y contacto): `node scripts/argentina-equivalentes.mjs` las crea a
  partir de la de España (slug-ar, ar_de = slug de España) con H1 propio, euros → dólares, «provincia de España» →
  «de Argentina» y fotos renombradas; luego mover-argentina.mjs. Todas en «equivalentes» con hreflang.
  En /argentina/ y /mar-del-plata/ (original) los euros pasaron a dólares (fallos-original.json).
- Pendiente de Yama: WhatsApp/teléfono de Argentina y precios propios en dólares (las páginas nuevas usan las
  mismas cifras en dólares que ya daba el original).

## Precios (14-12-2026)
- Una sola lista en España (aprobado por Yama): las cifras de la tabla de /precios/ en las 171 páginas que daban las antiguas (51 de ellas en dólares). Regla en scripts/erratas.mjs (preciosUnificados), la aplica `node scripts/unificar-precios.mjs` y el comprobador de contenido la acepta. Si se rehacen las páginas desde referencia/, volver a ejecutarlo. Argentina sigue con sus cifras en dólares.
- Análisis SEO del 10-12-2026: informes/analisis-seo-10-12/ (solo en local: lleva datos de Search Console y el repositorio es público).

## Página de 20 pies (15-12-2026)
- Estudio en informes/estudio-20-pies/ (solo en local, como los demás de Search Console). Aprobado por Yama: mejorar /de-20-pies/ solo añadiendo: título y descripción nuevos (titulos_nuevos y descripciones_nuevas en fallos-original.json), resumen con precio, tabla por modelo y tabla 20 o 40 pies (tablasExtra en fichas.json), 8 preguntas (faq-paginas.json, «solo_es»), fotos propias (fotos-pagina.json) y enlaces desde /precios/, /medidas/ y /segunda-mano/ (ciudades-extra.json).
- /ar/de-20-pies/ no cambia: conserva su resumen en la clave «de-20-pies-ar» de fichas.json. Falta hacerla en dólares.
- NO crear páginas «contenedor 20 pies + ciudad» (riesgo de páginas puerta y canibalismo). Propuesto, sin aprobar: un apartado de 20 pies en Madrid, Valencia y Barcelona; medir 6-8 semanas antes de ampliar.
- Los webp de las fotos nuevas hay que subirlos a Git: Netlify solo ejecuta `npm run build`, que no los crea.

## Estado (se actualiza al cerrar cada fase)
- Fase actual: 3 (diseño A aplicado a todas las páginas; falta que Yama lo revise en la web de pruebas) — antes, Fase 0: falta: kit/ y analisis/ en la carpeta del proyecto,
  ficha de marca y datos del negocio, confirmar inventario y regla del H1.
- Hecho:
  - Fases 1-2: referencia/ con el HTML vivo, imágenes propias, `npm run todo` a 0 (validador, encabezados, contenido, menús, mapas, enlaces e imágenes). Erratas aprobadas del original en src/data/fallos-original.json.
  - Fase 3: diseño A aplicado; `npm run todo:visual` a 0 (404, contraste, desbordes). Capturas en capturas/visual/ (no sube a Git).
  - Inventario inicial a partir del XML de WordPress (informes/inventario.md).
  - estructura-viva.json (195 páginas, encabezados completos, desde Elementor).
  - contenido-vivo.json (195 páginas, bloques de contenido completos, desde Elementor).
  - legales-vivos.json: Aviso Legal completo y literal (desde Elementor).
    Pendientes de capturar a mano o con navegador: Política de Privacidad,
    Política de Cookies, Personalizar Cookies (vacías en el export).
  - Detectado un posible fallo del original en Aviso Legal: menciona un
    dominio distinto ("Contendoresescombros.com") y cita la LOPD en vez de
    la LOPDGDD vigente — pendiente de que Yama lo confirme antes de decidir
    qué se hace (A3.6: no se copia ni se arregla en silencio).
- Fallos del kit arreglados: — (aún no hay kit disponible para revisar B1).
- Pendiente del propietario: copiar kit/ y analisis/ a la carpeta; decidir
  si arregla los permisos de sitio/red para poder usar el navegador; mandar
  los datos de la ficha de marca y accesos; confirmar inventario, la regla
  del H1 y el aviso sobre el Aviso Legal.
