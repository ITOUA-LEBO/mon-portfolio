import type { Lang } from './i18n/translations';

const SITE = 'https://itoua-lebo.vercel.app';

export const pathOf = (lang: Lang) => (lang === 'en' ? '/en' : '/');
export const langOf = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? 'en' : 'fr');

export const titles: Record<Lang, string> = {
  fr: 'Nathan Itoua Lebo · Développeur Full Stack',
  en: 'Nathan Itoua Lebo · Full Stack Developer',
};

const descriptions: Record<Lang, string> = {
  fr: "Portfolio de Nathan Itoua Lebo, développeur Full Stack et étudiant-entrepreneur à l'EFREI Paris. Afrithèque, Brazzaville 3D, Swy-OS et MAPATA à essayer en ligne.",
  en: 'Portfolio of Nathan Itoua Lebo, Full Stack developer and student-entrepreneur at EFREI Paris. Try Afrithèque, Brazzaville 3D, Swy-OS and MAPATA online.',
};

const jsonLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: SITE + pathOf(lang),
  inLanguage: lang,
  mainEntity: {
    '@type': 'Person',
    '@id': `${SITE}/#nathan`,
    name: 'Nathan Itoua Lebo',
    alternateName: ['Itoua Lebo Lebo Rohi Nathan', 'Lebo Rohi Nathan Itoua Lebo'],
    url: `${SITE}/`,
    jobTitle: lang === 'en' ? 'Full Stack Developer' : 'Développeur Full Stack',
    affiliation: { '@type': 'CollegeOrUniversity', name: 'EFREI Paris' },
    knowsAbout: ['React', 'React Native', 'Node.js', 'Python', 'SaaS'],
    sameAs: ['https://linkedin.com/in/the-data-master/', 'https://github.com/ITOUA-LEBO'],
  },
});

const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** Balises <head> propres à chaque langue, écrites dans le HTML au moment du build. */
export function head(lang: Lang): string {
  const url = SITE + pathOf(lang);
  const title = attr(titles[lang]);
  const description = attr(descriptions[lang]);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="fr" href="${SITE}/" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}/en" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
    // Preuve de propriété pour Google Search Console : à garder, sinon la validation saute.
    `<meta name="google-site-verification" content="2Q5YwjNtoEV83wBBlsqyLfFM_Vldi5mVudvqMeWyIv8" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'fr_FR'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE}/apercu.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(lang)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
