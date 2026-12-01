#!/usr/bin/env python3
"""Structural checks for new or edited content pages (ERROR_PAGE_GUIDE.md §9).

Usage (from the repo root):
    python3 team/scripts/verify_page.py errors/my-error.html blog/my-post.html
    python3 team/scripts/verify_page.py --site      # site-wide invariants only

Exit code 0 = every check passed, 1 = at least one FAIL.
WARN lines are judgement calls for the reviewer, not failures.

What this does NOT check (the reviewer must): factual accuracy, verbatim error
strings, whether external References return 200, and whether the page adds
something the top search results do not.
"""
import html as htmlmod
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MIN_WORDS = 1300
MAX_META = 165

fails = 0


def report(level, page, msg):
    global fails
    if level == 'FAIL':
        fails += 1
    print(f'{level:4}  {page}: {msg}')


def read(rel):
    with open(os.path.join(ROOT, rel), encoding='utf-8') as f:
        return f.read()


def visible_words(fragment):
    fragment = re.sub(r'<(script|style)\b.*?</\1>', ' ', fragment, flags=re.S | re.I)
    text = htmlmod.unescape(re.sub(r'<[^>]+>', ' ', fragment))
    return len(re.findall(r'\w+', text))


def check_page(rel):
    if not os.path.exists(os.path.join(ROOT, rel)):
        report('FAIL', rel, 'file does not exist')
        return
    s = read(rel)
    is_error = rel.startswith('errors/')

    h1 = len(re.findall(r'<h1[\s>]', s))
    if h1 != 1:
        report('FAIL', rel, f'expected exactly one <h1>, found {h1}')

    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
    types = []
    for i, b in enumerate(blocks):
        try:
            d = json.loads(b)
            types.append(d.get('@type'))
        except json.JSONDecodeError as e:
            report('FAIL', rel, f'JSON-LD block {i + 1} is invalid JSON: {e}')
    if 'HowTo' in types:
        report('FAIL', rel, 'HowTo schema is banned on this site')
    for need in ('BreadcrumbList', 'Article', 'FAQPage'):
        if need not in types:
            report('FAIL', rel, f'missing {need} JSON-LD')
    for b in blocks:
        try:
            d = json.loads(b)
        except json.JSONDecodeError:
            continue
        if d.get('@type') == 'Article' and 'image' not in d:
            report('FAIL', rel, 'Article schema has no "image"')
        if d.get('@type') == 'FAQPage':
            q = len(d.get('mainEntity', []))
            det = len(re.findall(r'<details[\s>]', s))
            if q != det:
                report('FAIL', rel, f'FAQ parity broken: {q} schema questions vs {det} visible <details>')
            visible = htmlmod.unescape(re.sub(r'<[^>]+>', ' ', s))
            visible = re.sub(r'\s+', ' ', visible)
            for item in d.get('mainEntity', []):
                name = re.sub(r'\s+', ' ', item.get('name', '')).strip()
                if name and name not in visible:
                    report('FAIL', rel, f'FAQ question not visible verbatim on page: "{name[:60]}"')

    m = re.search(r'<meta name="description" content="([^"]*)"', s)
    if not m:
        report('FAIL', rel, 'no meta description')
    elif len(htmlmod.unescape(m.group(1))) > MAX_META:
        report('FAIL', rel, f'meta description is {len(htmlmod.unescape(m.group(1)))} chars (max {MAX_META})')

    t = re.search(r'<title>(.*?)</title>', s, re.S)
    if t and '| JSON Dev Tools' in t.group(1):
        report('FAIL', rel, 'title has the branded "| JSON Dev Tools" suffix')

    art = re.search(r'<article\b.*?</article>', s, re.S)
    words = visible_words(art.group(0)) if art else 0
    if not art:
        report('FAIL', rel, 'no <article> element')
    elif words < MIN_WORDS:
        report('FAIL', rel, f'article body is {words} words (min {MIN_WORDS})')
    else:
        print(f'ok    {rel}: {words} words')

    if is_error:
        refs = re.search(r'<h2>References</h2>\s*<ul>(.*?)</ul>', s, re.S)
        if len(re.findall(r'<h2>References</h2>', s)) != 1 or not refs:
            report('FAIL', rel, 'needs exactly one <h2>References</h2> block')
        elif len(re.findall(r'<li', refs.group(1))) < 2:
            report('FAIL', rel, 'References block has fewer than 2 entries')

    if re.search(r'adsbygoogle|google-adsense-account', s):
        report('FAIL', rel, 'AdSense code found; the site no longer runs AdSense')

    for tag in re.findall(r'<a [^>]*>', s):
        if 'sponsored' in tag and 'nofollow' not in tag:
            report('FAIL', rel, 'affiliate link has rel="sponsored" but not "nofollow"')
    if 'rel="sponsored' in s and 'affiliate' not in s.lower():
        report('FAIL', rel, 'page has sponsored links but no affiliate disclosure line')

    base = os.path.dirname(rel)
    for href in re.findall(r'href="([^"]+)"', s):
        if href.startswith(('http://', 'https://', '//', 'mailto:', 'tel:', '#', 'data:', 'javascript:')):
            continue
        path = href.split('#')[0].split('?')[0]
        if not path:
            continue
        target = os.path.normpath(os.path.join(ROOT, path.lstrip('/')) if path.startswith('/')
                                  else os.path.join(ROOT, base, path))
        if path.endswith('/'):
            target = os.path.join(target, 'index.html')
        if not os.path.exists(target):
            report('FAIL', rel, f'broken relative link: {href}')

    body_links = 0
    if art:
        body = re.sub(r'<section class="faq-section".*', '', art.group(0), flags=re.S)
        body = re.sub(r'<h2>References</h2>.*', '', body, flags=re.S)
        paras = [m.group(0) for m in re.finditer(r'<(p|li)[\s>].*?</\1>', body, re.S)]
        paras = [x for x in paras if 'Pasindu Ishan is' not in x]
        body_links = sum(len(re.findall(r'<a [^>]*href="(?!https?:|#)', x)) for x in paras)
        if body_links < 2:
            report('WARN', rel, 'fewer than 2 inline cross-links inside body prose (<p>/<li>)')

    slug = os.path.basename(rel)
    url = f'https://jsondevtools.org/{rel}'
    sm = read('sitemap.xml').count(f'<loc>{url}</loc>')
    if sm != 1:
        report('FAIL', rel, f'sitemap.xml has {sm} entries for this URL (want 1)')
    if is_error:
        eh = read('errors.html').count(slug)
        if eh != 2:
            report('FAIL', rel, f'errors.html mentions this slug {eh} times (want 2: table row + category <li>)')
        sigs = json.loads(read('data/error-signatures.json'))['signatures']
        n = sum(1 for x in sigs if x.get('slug') == slug)
        if n != 1:
            report('FAIL', rel, f'data/error-signatures.json has {n} records for this slug (want 1)')
        else:
            pat = next(x for x in sigs if x.get('slug') == slug).get('pattern', '')
            try:
                re.compile(pat, re.I)
            except re.error as e:
                report('FAIL', rel, f'signature pattern does not compile: {e}')
    elif rel.startswith('blog/') and slug != 'index.html':
        if f'href="{slug}"' not in read('blog/index.html'):
            report('FAIL', rel, 'not listed in blog/index.html')

    inbound = 0
    for d in ('errors', 'blog'):
        for f in os.listdir(os.path.join(ROOT, d)):
            if f.endswith('.html') and os.path.join(d, f) != rel and slug in read(os.path.join(d, f)):
                inbound += 1
    if inbound < 2:
        report('FAIL', rel, f'only {inbound} other content pages link here (want 2+ reciprocal links)')


def check_site():
    pages = sorted(f for f in os.listdir(os.path.join(ROOT, 'errors')) if f.endswith('.html'))
    sigs = json.loads(read('data/error-signatures.json'))['signatures']
    slugs = [x.get('slug') for x in sigs]
    missing = set(pages) - set(slugs)
    orphan = set(slugs) - set(pages)
    dup = {s for s in slugs if slugs.count(s) > 1}
    if missing or orphan or dup:
        report('FAIL', 'site', f'signatures not 1:1 with errors/*.html: missing={sorted(missing)} orphan={sorted(orphan)} dup={sorted(dup)}')
    else:
        print(f'ok    site: {len(pages)} error pages, {len(sigs)} signatures (1:1)')


if __name__ == '__main__':
    args = sys.argv[1:]
    check_site()
    for a in args:
        if a != '--site':
            check_page(a.replace('\\', '/'))
    print('RESULT:', 'FAIL' if fails else 'PASS', f'({fails} failure(s))')
    sys.exit(1 if fails else 0)
