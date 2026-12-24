import { todayInPoland } from './trading';
import updated from '../data/updated.json';

export const SITE = {
  name: 'NiedzieleHandlowe.com.pl',
  url: 'https://niedzielehandlowe.com.pl',
  lang: 'pl',
  /** Updated automatically at every build – in Polish time (builds run just after midnight in Poland). */
  buildDate: todayInPoland(),
  /** Site operator (administrator danych in the privacy policy). */
  operator: 'Muhammad Shahid',
  /** Public contact address – needs Cloudflare Email Routing on the domain (see docs/DEPLOY.md). */
  email: 'kontakt@niedzielehandlowe.com.pl',
  /** AdSense publisher ID (ca-pub-…). Used for the verification meta tag and the ad script. */
  adsenseClient: 'ca-pub-1493183147218727',
};

/** Date the legal pages (regulamin, polityka prywatności, zastrzeżenia) were last changed (also their sitemap lastmod). */
export const LEGAL_UPDATED = updated.legal;

/** Set by hand after re-checking the computed dates against the act and published lists. Never bump it without checking. */
export const DATES_VERIFIED = '2026-12-02';

export interface Crumb { name: string; url: string }
/** live: the answer contains data that changes daily (filled in the browser), so it stays out of the FAQPage JSON-LD. */
export interface QA { q: string; a: string; live?: boolean }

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
  mainEntity: faq.filter((f) => !f.live).map((f) => ({
    '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
  })),
});

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: ['Niedziele Handlowe', 'niedzielehandlowe.com.pl'],
  url: SITE.url,
  logo: { '@type': 'ImageObject', url: `${SITE.url}/logo-512.png`, width: 512, height: 512 },
  email: SITE.email,
  founder: { '@type': 'Person', name: SITE.operator },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: SITE.email, availableLanguage: ['pl', 'en'] },
});

/** AboutPage / ContactPage markup for the about and contact pages. */
export const pageTypeLd = (type: 'AboutPage' | 'ContactPage', url: string, name: string) => ({
  '@context': 'https://schema.org',
  '@type': type,
  url: `${SITE.url}${url}`,
  name,
  inLanguage: 'pl-PL',
  isPartOf: { '@type': 'WebSite', name: SITE.name, url: SITE.url },
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  alternateName: ['Niedziele Handlowe', 'niedzielehandlowe.com.pl'],
  url: SITE.url,
  inLanguage: 'pl-PL',
  publisher: { '@id': `${SITE.url}/#organization` },
});

/** Only for pages whose answer really changes every day (Google ignores dates that change without content changes). */
export const webPageLd = (url: string, name: string, dateModified: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE.url}${url === '/' ? '/' : url}#webpage`,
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
  author: { '@type': 'Person', name: SITE.operator, url: `${SITE.url}/o-serwisie` },
  publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo-512.png` } },
});
