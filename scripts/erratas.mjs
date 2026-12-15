// Cambios del original aprobados por Yama (src/data/fallos-original.json).
// Los comprobadores los aplican al original antes de comparar.

// «Fabricación» fuera de los títulos (28-10-2026): «Álava, Fabricación y venta de…» → «Álava, venta de…».
const FAB = '[Ff]abricaci(?:ó|&oacute;|&#243;|&#xf3;)n';
export const sinFabricacion = (t) => t
  .replace(new RegExp(`,\\s*${FAB} containers`, 'g'), '')
  .replace(new RegExp(`(,\\s*)?${FAB} y `, 'g'), (m, coma) => (coma ? ', ' : ''));

// Solo dentro de los titulares (h1-h6) de un HTML: el texto de los párrafos no cambia.
export const titularesSinFabricacion = (html) => html.replace(/<(h[1-6])\b[^>]*>[\s\S]*?<\/\1>/g, (m) => sinFabricacion(m));

// «Fabricación» y «fabricantes» fuera también de los textos y las descripciones (28-10-2026).
const ETQ = '(?:<[^>]+>|\\s)*'; // etiquetas (<strong>…) o espacios entre palabras
export const textoSinFabricacion = (t) => sinFabricacion(t)
  .replace(new RegExp(`[Dd]istribuidores y fabricantes de`, 'g'), (m) => `${m[0]}istribuidores de`)
  .replace(new RegExp(`a la ${FAB},${ETQ}construcci`, 'g'), (m) => m.replace(new RegExp(`${FAB},\\s*`), ''))
  .replace(new RegExp(`distintos fabricantes de${ETQ}(?:contenedores|containers?|Container)${ETQ}mar(?:í|&iacute;)timos${ETQ},\\s*`, 'g'), '')
  .replace(/,\s*fabricantes de casas con contenedores/g, '');
// Se quedan las menciones técnicas al fabricante del contenedor («varían según el fabricante»,
// la placa CSC, «recién fabricado», «prefabricada»): no dicen que la empresa fabrique.

// Una sola lista de precios en las páginas de España, a petición de Yama (14-12-2026): los precios
// antiguos del original (20 pies usado 1000-2500, nuevo 1500-3000; 40 pies usado 1500-3500, nuevo
// 1700-4000; en 51 páginas, en dólares) pasan a las cifras de la tabla de /precios/ (mercado de
// octubre de 2026, sin IVA ni transporte): 20 pies usado 1.200-2.000 €, nuevo 2.200-3.500 €;
// 40 pies usado 1.500-2.800 €, nuevo 3.500-5.500 €. Solo cambian las cifras y la moneda.
// No se aplica a Argentina (sus páginas siguen en dólares con sus cifras).
const MON = '(?:euros|d(?:ó|&oacute;|&#243;)lares|dolares)';
const GUION = '(\\s*(?:-|–|&#8211;|&ndash;)\\s*)';
export const preciosUnificados = (t) => t
  .replace(new RegExp(`los 2000 e y 4000 ${MON}`, 'g'), 'los 1.500 y 2.800 euros') // /de-40-pies/: 40 pies usado
  .replace(new RegExp(`los 2500 ${MON} a 5000 ${MON}`, 'g'), 'los 3.500 a 5.500 euros') // /de-40-pies/: 40 pies nuevo
  .replace(new RegExp(`los 1000 e y 2500 ${MON}`, 'g'), 'los 1.200 y 2.000 euros')
  .replace(new RegExp(`entre 1500 ${MON} a 3500 ${MON}`, 'g'), 'entre 1.500 y 2.800 euros')
  .replace(new RegExp(`de los 1500 ${MON} a 3000 ${MON}`, 'g'), 'de los 2.200 a 3.500 euros')
  .replace(new RegExp(`de los 1700 ${MON} a los 4000 ${MON}`, 'g'), 'de los 3.500 a los 5.500 euros')
  // Lista de /precios/: solo las cuatro filas del contenedor estándar (las demás no tienen cifra en la tabla).
  .replace(new RegExp(`(20 pies \\(nuevo\\): )1,000${GUION}3,500 euros`, 'g'), '$12,200$23,500 euros')
  .replace(new RegExp(`(20 pies \\(usado en buen estado\\): )500${GUION}2,500 euros`, 'g'), '$11,200$22,000 euros')
  .replace(new RegExp(`(40 pies \\(nuevo\\): )3,000${GUION}7,000 euros`, 'g'), '$13,500$25,500 euros')
  .replace(new RegExp(`(40 pies \\(usado en buen estado\\): )1,800${GUION}5,000 euros`, 'g'), '$11,500$22,800 euros');
