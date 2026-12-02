import { todayInPoland } from './trading';

export const SITE = {
  name: 'NiedzieleHandlowe.com.pl',
  url: 'https://niedzielehandlowe.com.pl',
  lang: 'pl',
  /** Updated automatically at every build – in Polish time (builds run just after midnight in Poland). */
  buildDate: todayInPoland(),
};

/** Set by hand after re-checking the computed dates against the act and published lists. Never bump it without checking. */
export const DATES_VERIFIED = '2026-12-02';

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

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: { '@type': 'ImageObject', url: `${SITE.url}/logo-512.png`, width: 512, height: 512 },
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'pl-PL',
  publisher: { '@id': `${SITE.url}/#organization` },
});

/** Only for pages whose answer really changes every day (Google ignores dates that change without content changes). */
export const webPageLd = (url: string, name: string, dateModified: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE.url}${url === '/' ? '' : url}#webpage`,
  url: `${SITE.url}${url === '/' ? '' : url}`,
  name,
  inLanguage: 'pl-PL',
  isPartOf: { '@id': `${SITE.url}/#website` },
  dateModified,
});

export const blogPostingLd = (p: { url: string; headline: string; description: string; published: string; modified: string; image: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${SITE.url}${p.url}#article`,
  mainEntityOfPage: `${SITE.url}${p.url}`,
  headline: p.headline,
  description: p.description,
  inLanguage: 'pl-PL',
  datePublished: p.published,
  dateModified: p.modified,
  image: `${SITE.url}${p.image}`,
  author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
  publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo-512.png` } },
});
