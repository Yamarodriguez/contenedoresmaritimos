// Preguntas frecuentes de una página (src/data/faq-paginas.json). La versión de Argentina
// (ficha = página de España) hereda las de España, salvo las marcadas «solo_es».
import faqPaginas from '../data/faq-paginas.json';

type Faq = { tema: string; solo_es?: boolean; imagen?: { src: string; alt: string; ajuste?: string }; faq: string[][] };
const datos = faqPaginas as unknown as Record<string, Faq | undefined>;

export function faqDe(slug = '', ficha?: string): Faq | undefined {
  if (datos[slug]) return datos[slug];
  const heredada = ficha ? datos[ficha] : undefined;
  return heredada?.solo_es ? undefined : heredada;
}
