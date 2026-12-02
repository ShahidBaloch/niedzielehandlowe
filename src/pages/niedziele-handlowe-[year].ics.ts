import type { APIRoute } from 'astro';
import { YEARS, tradingSundays, addDays, yearUrl } from '../lib/trading';
import { SITE } from '../lib/seo';

/** "Add to calendar" file: every trading Sunday of the year as an all-day event with a reminder the evening before. */
export function getStaticPaths() {
  return YEARS.map((y) => ({ params: { year: String(y) } }));
}

const d = (iso: string) => iso.replaceAll('-', '');
// RFC 5545: escape backslash, semicolon and comma in text values …
const esc = (s: string) => s.replace(/[\\;,]/g, (c) => '\\' + c);
// … and fold lines longer than 75 octets (UTF-8 bytes, not characters); continuation lines start with a space.
const enc = new TextEncoder();
function fold(line: string): string {
  const out: string[] = [];
  let cur = '';
  for (const ch of line) {
    const limit = out.length ? 74 : 75;
    if (enc.encode(cur + ch).length > limit) {
      out.push(cur);
      cur = '';
    }
    cur += ch;
  }
  out.push(cur);
  return out.join('\r\n ');
}

export const GET: APIRoute = ({ params }) => {
  const year = Number(params.year);
  const stamp = `${d(SITE.buildDate)}T000000Z`;
  const url = `${SITE.url}${yearUrl(year)}`;
  const events = tradingSundays(year).flatMap((t) => [
    'BEGIN:VEVENT',
    `UID:${t.date}@niedzielehandlowe.com.pl`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d(t.date)}`,
    `DTEND;VALUE=DATE:${d(addDays(t.date, 1))}`,
    'SUMMARY:Niedziela handlowa – sklepy otwarte',
    `DESCRIPTION:${esc(`Powód: ${t.reason}.`)}`,
    `URL:${url}`,
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Jutro niedziela handlowa',
    'TRIGGER:-PT6H',
    'END:VALARM',
    'END:VEVENT',
  ]);
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NiedzieleHandlowe.com.pl//Niedziele handlowe//PL',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:Niedziele handlowe ${year}`,
    'X-WR-TIMEZONE:Europe/Warsaw',
    ...events,
    'END:VCALENDAR',
    '',
  ]
    .map(fold)
    .join('\r\n');
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
