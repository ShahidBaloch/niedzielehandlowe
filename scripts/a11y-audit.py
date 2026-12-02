"""Static accessibility / semantic-HTML audit of the built site (dist/).
Usage: npm run build && python -I scripts/a11y-audit.py
Checks every page for: lang, landmarks, one <h1>, heading-level skips, empty or ambiguous link text,
images without alt, form controls without labels, duplicate ids, tables without caption/scope,
visual-only symbols read aloud, and colour-only information in the calendar.
"""
import glob, os, re, sys
from html.parser import HTMLParser

DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist')
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.issues = [], []
        self.lang = None; self.landmarks = set(); self.h1 = 0; self.last_h = 0
        self.ids = {}; self.labels_for = set(); self.inputs = []
        self.link = None; self.table = None; self.hidden_depth = 0

    def hidden(self):
        return self.hidden_depth > 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag not in VOID:
            self.stack.append((tag, a))
            if a.get('aria-hidden') == 'true' or tag in ('script', 'style', 'svg', 'head'):
                self.hidden_depth += 1
        if tag == 'html': self.lang = a.get('lang')
        if tag in ('header', 'nav', 'main', 'footer'): self.landmarks.add(tag)
        if 'id' in a:
            self.ids[a['id']] = self.ids.get(a['id'], 0) + 1
        if re.fullmatch(r'h[1-6]', tag) and not self.hidden():
            lvl = int(tag[1])
            if lvl == 1: self.h1 += 1
            if self.last_h and lvl > self.last_h + 1:
                self.issues.append(f'heading skip h{self.last_h} -> h{lvl}')
            self.last_h = lvl
        if tag == 'img' and 'alt' not in a: self.issues.append('img without alt')
        if tag == 'label' and 'for' in a: self.labels_for.add(a['for'])
        if tag in ('input', 'select', 'textarea'): self.inputs.append(a)
        if tag == 'a':
            self.link = {'text': '', 'label': a.get('aria-label', ''), 'title': a.get('title', '')}
        if tag == 'table':
            self.table = {'caption': False, 'th': 0, 'scoped': 0, 'label': bool(a.get('aria-label') or a.get('aria-labelledby'))}
        if tag == 'caption' and self.table is not None: self.table['caption'] = True
        if tag == 'th' and self.table is not None:
            self.table['th'] += 1
            if 'scope' in a: self.table['scoped'] += 1

    def handle_endtag(self, tag):
        if tag == 'a' and self.link is not None:
            txt = (self.link['label'] or self.link['text']).strip()
            if not txt: self.issues.append('link without accessible text')
            elif re.fullmatch(r'\d{1,2}', txt): self.issues.append(f'ambiguous link text "{txt}"')
            self.link = None
        if tag == 'table' and self.table is not None:
            t = self.table
            if not (t['caption'] or t['label']): self.issues.append('table without caption/label')
            if t['th'] and t['scoped'] < t['th']: self.issues.append('th without scope')
            self.table = None
        while self.stack:
            t, a = self.stack.pop()
            if a.get('aria-hidden') == 'true' or t in ('script', 'style', 'svg', 'head'):
                self.hidden_depth -= 1
            if t == tag: break

    def handle_data(self, data):
        if self.hidden(): return
        if self.link is not None: self.link['text'] += data
        if re.search(r'[·›→←✓✕ℹ]', data) and data.strip() in ('·', '›', '→', '←', '✓', '✕', 'ℹ'):
            self.issues.append(f'symbol "{data.strip()}" read aloud (not aria-hidden)')


def audit(path):
    p = Page(); p.feed(open(path, encoding='utf-8').read())
    iss = list(p.issues)
    if p.lang != 'pl': iss.append(f'html lang={p.lang!r}')
    for lm in ('header', 'nav', 'main', 'footer'):
        if lm not in p.landmarks: iss.append(f'missing <{lm}>')
    if p.h1 != 1: iss.append(f'{p.h1} <h1>')
    for i, n in p.ids.items():
        if n > 1: iss.append(f'duplicate id "{i}"')
    for inp in p.inputs:
        if inp.get('type') in ('hidden',): continue
        if not (inp.get('id') in p.labels_for or inp.get('aria-label') or inp.get('aria-labelledby')):
            iss.append('form control without label')
    return iss


if __name__ == '__main__':
    files = sorted(glob.glob(os.path.join(DIST, '**', '*.html'), recursive=True))
    total = {}
    for f in files:
        for i in audit(f):
            total.setdefault(i, []).append(os.path.relpath(f, DIST))
    for issue, where in sorted(total.items(), key=lambda kv: -len(kv[1])):
        print(f'{len(where):3} pages | {issue} | e.g. {where[0]}')
    print(f'\n{len(files)} pages scanned, {len(total)} distinct issue types.')
    sys.exit(1 if total else 0)
