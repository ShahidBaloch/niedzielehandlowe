"""On-page SEO structure audit of the built site (dist/).
Usage: npm run build && python -I scripts/seo-structure.py
Per page: <head> order and duplicates, title/description length and uniqueness, primary keyword
in <title>, <h1>, first paragraph and URL, canonical = own URL, Open Graph tags, valid JSON-LD.
"""
import glob, html, json, os, re, sys

DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist')
SITE = 'https://niedzielehandlowe.com.pl'
MONTHS = {'styczen': 'styczeń', 'luty': 'luty', 'marzec': 'marzec', 'kwiecien': 'kwiecień', 'maj': 'maj', 'czerwiec': 'czerwiec',
          'lipiec': 'lipiec', 'sierpien': 'sierpień', 'wrzesien': 'wrzesień', 'pazdziernik': 'październik', 'listopad': 'listopad', 'grudzien': 'grudzień'}
STORES = {'zabka': 'żabka', 'ikea': 'ikea'}
POSTS = {f"/blog/{p['slug']}": p['keyword'] for p in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'data', 'blog.json'), encoding='utf-8'))}
# Current year = the build date's year (the <time data-live="today"> baked into the homepage). Every year page owns
# "niedziele handlowe {year}" (2026-12 plan, after GSC data); the homepage owns "czy dzisiaj jest niedziela handlowa".
CUR = re.search(r'data-live="today" datetime="(\d{4})', open(os.path.join(DIST, 'index.html'), encoding='utf-8').read()).group(1)


def keyword(url):
    fixed = {'/': 'niedziela handlowa', '/najblizsza-niedziela-handlowa': 'kiedy jest niedziela handlowa',
             '/sklepy/zabka': 'czy żabka jest otwarta w niedzielę', '/sklepy/ikea': 'czy ikea jest otwarta w niedzielę', '/sklepy/lotto': 'czy kolektury lotto są czynne w niedzielę',
             '/czy-jutro-jest-niedziela-handlowa': 'czy jutro jest niedziela handlowa', '/sklepy-otwarte-w-niedziele': 'sklepy otwarte w niedzielę',
             '/zakaz-handlu-w-niedziele': 'zakaz handlu w niedziele', '/kalendarz': 'kalendarz niedziel handlowych',
             '/jakie-sklepy-sa-otwarte-dzisiaj': 'jakie sklepy są otwarte dzisiaj'}
    if url in fixed: return fixed[url]
    if url in POSTS: return POSTS[url]
    m = re.match(r'^/niedziele-handlowe-(\d{4})$', url)
    if m: return f'niedziele handlowe {m[1]}'
    m = re.match(r'^/(\d{4})/(\w+)$', url)
    if m: return f'niedziela handlowa {MONTHS[m[2]]} {m[1]}'
    m = re.match(r'^/sklepy/(\w+)$', url)
    if m: return f'{STORES.get(m[1], m[1])} niedziela handlowa'
    return None


def h1_ok(url, kw, h1):
    """The H1 may use the other grammatical number on purpose (2026-12 keyword plan):
    year pages put the singular in the H1 (plural in the title); months with 2+ trading Sundays use the plural."""
    if kw in h1: return True
    m = re.match(r'^/niedziele-handlowe-(\d{4})$', url)
    if m and f'niedziela handlowa {m[1]}' in h1: return True
    m = re.match(r'^/(\d{4})/\w+$', url)
    return bool(m and re.search(rf'niedziele handlowe w\S* \S+ {m[1]}', h1))


def text(s):
    s = re.sub(r'<(script|style)[\s\S]*?</\1>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip().lower()


issues, titles, descs = {}, {}, {}
files = sorted(glob.glob(os.path.join(DIST, '**', '*.html'), recursive=True))
for f in files:
    rel = os.path.relpath(f, DIST).replace(os.sep, '/')
    url = '/' if rel == 'index.html' else '/' + rel[:-5]
    s = open(f, encoding='utf-8').read()
    head = re.search(r'<head>([\s\S]*?)</head>', s).group(1)
    iss = []
    tags = re.findall(r'<(meta charset|meta name="viewport"|title)', head)
    if tags[:3] != ['meta charset', 'meta name="viewport"', 'title']: iss.append(f'head order {tags[:3]}')
    if not head.lstrip().startswith('<meta charset'): iss.append('charset is not the first element in <head>')
    for name, pat in [('title', r'<title>'), ('description', r'<meta name="description"'), ('canonical', r'<link rel="canonical"'), ('viewport', r'name="viewport"')]:
        n = len(re.findall(pat, head))
        # The 404 page has no canonical on purpose (it is not a page Google should consolidate anything into).
        if n != (0 if name == 'canonical' and url == '/404' else 1): iss.append(f'{n}× {name}')
    title = html.unescape(re.search(r'<title>([^<]*)</title>', head).group(1))
    desc = html.unescape((re.search(r'<meta name="description" content="([^"]*)"', head) or [None, ''])[1])
    canon = (re.search(r'<link rel="canonical" href="([^"]*)"', head) or [None, ''])[1]
    titles.setdefault(title, []).append(url); descs.setdefault(desc, []).append(url)
    if url != '/404':
        if not 25 <= len(title) <= 65: iss.append(f'title {len(title)} chars')
        if not 110 <= len(desc) <= 160: iss.append(f'description {len(desc)} chars')
        if canon != SITE + ('' if url == '/' else url): iss.append(f'canonical {canon}')
        for og in ('og:title', 'og:description', 'og:url', 'og:type', 'og:locale'):
            if f'property="{og}"' not in head: iss.append(f'missing {og}')
    for block in re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', s):
        try: json.loads(block)
        except Exception as e: iss.append(f'invalid JSON-LD: {e}')
    h1s = re.findall(r'<h1[^>]*>([\s\S]*?)</h1>', s)
    kw = keyword(url)
    if kw:
        h1 = text(h1s[0]) if h1s else ''
        if not h1_ok(url, kw, h1.replace(' – ', ' ')): iss.append(f'keyword not in H1 ("{h1}")')
        if kw not in title.lower().replace(' – ', ' '): iss.append('keyword not in title')
        main = text(re.search(r'<main[^>]*>([\s\S]*?)</main>', s).group(1))
        first100 = ' '.join(main.split()[:100]).replace(' – ', ' ')
        if kw not in first100: iss.append('keyword not in first 100 words')
        if kw.split()[0] not in desc.lower(): iss.append('keyword not in description')
    if iss: issues[url] = iss

# cannibalization: no page may use another page's primary keyword in its <title> or <h1>
owners = {}
for f in files:
    rel = os.path.relpath(f, DIST).replace(os.sep, '/')
    url = '/' if rel == 'index.html' else '/' + rel[:-5]
    kw = keyword(url)
    if kw and url != '/': owners[kw] = url
owners[f'niedziela handlowa {CUR}'] = f'/niedziele-handlowe-{CUR}'
for f in files:
    rel = os.path.relpath(f, DIST).replace(os.sep, '/')
    url = '/' if rel == 'index.html' else '/' + rel[:-5]
    s = open(f, encoding='utf-8').read()
    t = html.unescape(re.search(r'<title>([^<]*)</title>', s).group(1)).lower().replace(' – ', ' ')
    h1m = re.search(r'<h1[^>]*>([\s\S]*?)</h1>', s)
    h1 = text(h1m.group(1)).replace(' – ', ' ') if h1m else ''
    for kw, owner in owners.items():
        if owner != url and (kw in t or kw in h1):
            issues.setdefault(url, []).append(f'cannibalizes "{kw}" (owned by {owner})')

for t, u in titles.items():
    if len(u) > 1: issues.setdefault(u[0], []).append(f'duplicate title with {u[1:]}')
for d, u in descs.items():
    if len(u) > 1: issues.setdefault(u[0], []).append(f'duplicate description with {u[1:]}')

for url, iss in sorted(issues.items()):
    print(url, '|', '; '.join(iss))
print(f'\n{len(files)} pages checked, {len(issues)} with issues.')
sys.exit(1 if issues else 0)
