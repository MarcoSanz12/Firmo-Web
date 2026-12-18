import es from './es';
import en from './en';

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: Widen<T[K]> }
      : T;

/** Forma de los textos: la define es.ts y en.ts tiene que cumplirla. */
export type Dictionary = Widen<typeof es>;
export type Lang = 'es' | 'en';

export const languages: Record<Lang, string> = { es: 'ES', en: 'EN' };

const dictionaries: Record<Lang, Dictionary> = { es, en };

export function t(lang: Lang): Dictionary {
  return dictionaries[lang];
}

/** Rutas equivalentes en cada idioma (para el selector ES/EN y hreflang). */
export type PageKey = 'home' | 'privacy' | 'contact' | 'notFound';

export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  notFound: { es: '/', en: '/en/' },
};

/** Anclas de las secciones de la portada en cada idioma. */
export const anchors: Record<Lang, { features: string; howItWorks: string; screenshots: string; download: string }> = {
  es: { features: 'caracteristicas', howItWorks: 'como-funciona', screenshots: 'capturas', download: 'descargar' },
  en: { features: 'features', howItWorks: 'how-it-works', screenshots: 'screenshots', download: 'download' },
};
