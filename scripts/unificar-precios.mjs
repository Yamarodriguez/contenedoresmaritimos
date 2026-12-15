// Una sola lista de precios en las páginas de España (aprobado por Yama el 14-12-2026).
// La regla está en scripts/erratas.mjs (preciosUnificados); el comprobador de contenido la
// aplica también al original. Las páginas de Argentina no se tocan.
// Si se rehacen las páginas desde referencia/, volver a ejecutarlo:
//   node scripts/unificar-precios.mjs
import fs from 'node:fs';
import { preciosUnificados } from './erratas.mjs';

const DIR = 'src/content/pages';
const rutasAr = JSON.parse(fs.readFileSync('src/data/rutas-ar.json', 'utf8')).rutas;
const deArgentina = new Set(Object.keys(rutasAr).map((r) => r.replace(/\//g, '')));
let cambiados = 0;
for (const f of fs.readdirSync(DIR)) {
  const slug = f.replace(/\.json$/, '');
  if (slug.endsWith('-ar') || deArgentina.has(slug)) continue;
  const s = fs.readFileSync(`${DIR}/${f}`, 'utf8');
  if (JSON.parse(s).url?.includes('/ar/')) continue;
  const t = preciosUnificados(s);
  if (t !== s) { fs.writeFileSync(`${DIR}/${f}`, t); cambiados++; }
}
console.log(`Páginas de España con la lista de precios única: ${cambiados}`);
