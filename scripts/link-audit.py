"""Internal-linking audit of the built site (dist/).
Usage: npm run build && python -I scripts/link-audit.py
Reports per page: inbound links from other pages (total and from <main> content only),
click depth from the homepage, broken links, orphans, pages missing from the sitemap,
and generic anchor texts. Exit code 1 if there are orphans, broken links or sitemap gaps.
"""
import collections, glob, os, re, sys
from html.parser import HTMLParser

DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist')
GENERIC = {'tutaj', 'kliknij', 'więcej', 'link', 'here', 'czytaj dalej', 'zobacz'}


def url_of(path):
    rel = os.path.relpath(path, DIST).replace(os.sep, '/')
    return '/' if rel == 'index.html' else '/' + rel[:-5]


class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth_main = 0; self.links = []; self.cur = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'main': self.depth_main += 1
        if tag == 'a' and (a.get('href') or '').startswith('/'):
            self.cur = {'href': a['href'].split('#')[0].split('?')[0].rstrip('/') or '/', 'main': self.depth_main > 0,
                        'text': '', 'label': a.get('aria-label', '')}

    def handle_endtag(self, tag):
        if tag == 'main': self.depth_main -= 1
        if tag == 'a' and self.cur is not None:
            self.links.append(self.cur); self.cur = None

    def handle_data(self, data):
        if self.cur is not None: self.cur['text'] += data


files = sorted(glob.glob(os.path.join(DIST, '**', '*.html'), recursive=True))
pages = {url_of(f): f for f in files}
indexable = [u for u in pages if u != '/404']
out = {}
for u, f in pages.items():
    p = Links(); p.feed(open(f, encoding='utf-8').read()); out[u] = p.links

inbound = collections.defaultdict(set); inbound_main = collections.defaultdict(set); anchors = collections.defaultdict(set)
broken, generic = set(), set()
for src, links in out.items():
    for l in links:
        h = l['href']
        if re.search(r'\.(svg|xml|css|js|txt|ics)$', h): continue
        if h not in pages: broken.add((src, h)); continue
        txt = re.sub(r'\s+', ' ', (l['label'] or l['text'])).strip()
        if txt.lower() in GENERIC: generic.add((src, txt))
        if h == src: continue
        inbound[h].add(src); anchors[h].add(txt)
        if l['main']: inbound_main[h].add(src)

# click depth (BFS from homepage, any link)
depth = {'/': 0}; q = collections.deque(['/'])
while q:
    u = q.popleft()
    for l in out[u]:
        h = l['href']
        if h in pages and h not in depth:
            depth[h] = depth[u] + 1; q.append(h)

sm = ''.join(open(f, encoding='utf-8').read() for f in glob.glob(os.path.join(DIST, 'sitemap-*.xml')))
in_sitemap = {re.sub(r'^https?://[^/]+', '', m).rstrip('/') or '/' for m in re.findall(r'<loc>([^<]+)</loc>', sm)}

print(f'{"URL":38} {"in(all)":>7} {"in(main)":>8} {"depth":>5}  anchors')
for u in sorted(indexable, key=lambda x: (len(inbound_main[x]), x)):
    print(f'{u:38} {len(inbound[u]):>7} {len(inbound_main[u]):>8} {depth.get(u, "∞"):>5}  {len(anchors[u])} variants')

orphans = [u for u in indexable if not inbound[u]]
weak = [u for u in indexable if u != '/' and not inbound_main[u]]
deep = [u for u in indexable if depth.get(u, 99) > 3]
# noindex pages (e.g. past years' month pages) are deliberately left out of the sitemap
noindex = {u for u, f in pages.items() if re.search(r'<meta name="robots" content="noindex', open(f, encoding='utf-8').read())}
missing_sm = [u for u in indexable if u not in in_sitemap and u not in noindex]
print(f'\nPages: {len(indexable)} indexable (+404)')
print('Orphans (no inbound links):', orphans or 'none')
print('Linked only from header/footer (no in-content link):', weak or 'none')
print('Deeper than 3 clicks from home:', deep or 'none')
print('Broken internal links:', sorted(broken) or 'none')
print('Missing from sitemap:', missing_sm or 'none')
print('Generic anchor texts:', sorted(generic) or 'none')
sys.exit(1 if (orphans or broken or missing_sm) else 0)
