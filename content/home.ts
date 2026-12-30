export type Locale = 'es' | 'en';

/** Placeholder copy. The landing is designed on top of this base. */
export const home = {
  es: {
    title: 'Aprende construyendo en comunidad.',
    description: 'La web de la comunidad Stack and Flow, hecha con su propio design system.',
    eyebrow: 'Web en construcción',
    primary: 'Ver el design system',
    secondary: 'Ver el código de esta web',
    language: 'Idioma',
    logo: 'Stack and Flow, inicio',
    navigation: 'Navegación principal',
    intro: 'Presentación'
  },
  en: {
    title: 'Learn by building together.',
    description: 'The Stack and Flow community site, made with its own design system.',
    eyebrow: 'Site under construction',
    primary: 'See the design system',
    secondary: 'See the code of this site',
    language: 'Language',
    logo: 'Stack and Flow, home',
    navigation: 'Main navigation',
    intro: 'Introduction'
  }
} as const satisfies Record<Locale, Record<string, string>>;
