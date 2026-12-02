import { todayInPoland } from './trading';

export const SITE = {
  name: 'NiedzieleHandlowe.com.pl',
  url: 'https://niedzielehandlowe.com.pl',
  lang: 'pl',
  /** Updated automatically at every build – in Polish time (builds run just after midnight in Poland). */
  buildDate: todayInPoland(),
};

export interface Crumb { name: string; url: string }
export interface QA { q: string; a: string }

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem', position: i + 1, name: c.name, item: SITE.url + (c.url === '/' ? '' : c.url),
  })),
});

export const faqLd = (faq: QA[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
  })),
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'pl-PL',
});
