#!/bin/sh
# Read-only preview checks. Optional ASTRAL_CURL_CONFIG names a private curl config.
set -eu
exec python3 - "$@" <<'PY'
import html.parser, json, os, re, subprocess, sys, tempfile, urllib.parse, xml.etree.ElementTree as ET

if len(sys.argv) != 2:
    sys.exit('Usage: scripts/verify-preview.sh https://YOUR-PREVIEW-HOST')
base = urllib.parse.urlsplit(sys.argv[1])
if base.scheme != 'https' or not base.hostname or base.username or base.password or base.path not in ('', '/') or base.query or base.fragment:
    sys.exit('Provide an HTTPS preview origin only, without credentials, path, query or fragment.')
origin = f'https://{base.netloc}'
config = os.environ.get('ASTRAL_CURL_CONFIG')
if config and not os.path.isfile(config):
    sys.exit('ASTRAL_CURL_CONFIG must name a readable private curl configuration file.')
failed = False

def check(label, ok, detail=''):
    global failed
    failed |= not ok
    print(f"{'PASS' if ok else 'FAIL'} {label}" + (f' — {detail}' if detail else ''))

def get(path):
    with tempfile.TemporaryDirectory(prefix='astral-preview-') as tmp:
        headers, body = os.path.join(tmp, 'headers'), os.path.join(tmp, 'body')
        cmd = ['curl', '--disable', '--silent', '--show-error', '--max-time', '30']
        if config: cmd += ['--config', config]
        cmd += ['--no-location', '--proto', '=https', '--dump-header', headers, '--output', body, '--write-out', '%{http_code}', origin + path]
        proc = subprocess.run(cmd, capture_output=True, text=True)
        if proc.returncode or not os.path.exists(headers) or not os.path.exists(body):
            print('FAIL request ' + path + ' — connection failed; check authorised access')
            return 0, {}, ''
        raw = open(headers, encoding='iso-8859-1', newline='').read().split('\r\n\r\n')[-2:]
        response = raw[0] if len(raw) > 1 else raw[-1]
        h = {}
        for line in response.splitlines():
            if ':' in line:
                k, v = line.split(':', 1); h[k.lower()] = v.strip()
        return int(proc.stdout[-3:]), h, open(body, encoding='utf-8', errors='replace').read()

class Page(html.parser.HTMLParser):
    def __init__(self): super().__init__(); self.meta = {}; self.canonical = ''; self.assets = []; self.title = ''; self.in_title = False; self.structured = []; self.in_json = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'title': self.in_title = True
        if tag == 'meta': self.meta[a.get('name', a.get('property', ''))] = a.get('content', '')
        if tag == 'link' and a.get('rel') == 'canonical': self.canonical = a.get('href', '')
        if tag in ('script', 'img', 'link'):
            asset = a.get('src', a.get('href', ''))
            if asset.startswith('/assets/'): self.assets.append(asset.split('?')[0])
        if tag == 'script' and a.get('type') == 'application/ld+json': self.in_json = True
    def handle_data(self, data):
        if self.in_title: self.title += data
        if self.in_json: self.structured.append(data)
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag == 'script': self.in_json = False

routes = ['', '/about', '/services', '/projects', '/products', '/contact']
titles, descriptions, asset = set(), set(), None
for route in routes:
    status, headers, body = get(route or '/')
    check(f'{route or "/"} HTTP 200', status == 200)
    if status != 200: continue
    p = Page(); p.feed(body)
    canonical = 'https://www.astralpoolsbahrain.com' + (route or '/')
    label = route.strip('/').title()
    check(f'{route or "/"} title', bool(p.title) and (not label or label.lower() in p.title.lower()) and p.title not in titles, p.title)
    titles.add(p.title)
    description = p.meta.get('description', '')
    check(f'{route or "/"} unique description', bool(description) and description not in descriptions)
    descriptions.add(description)
    check(f'{route or "/"} noindex', 'noindex' in p.meta.get('robots', '').lower() or 'noindex' in headers.get('x-robots-tag', '').lower())
    check(f'{route or "/"} canonical and OG URL', p.canonical == canonical and p.meta.get('og:url') == canonical)
    check(f'{route or "/"} social metadata', all(p.meta.get(k) for k in ('og:title','og:description','og:image','twitter:card')))
    try:
        for block in p.structured: json.loads(block)
        valid = bool(p.structured)
    except ValueError: valid = False
    check(f'{route or "/"} JSON-LD parses', valid)
    if not route:
        for key in ('x-content-type-options','x-frame-options','referrer-policy','permissions-policy','strict-transport-security','content-security-policy-report-only'):
            value = headers.get(key, '')
            expected = {'x-content-type-options': 'nosniff', 'x-frame-options': 'deny', 'referrer-policy': 'strict-origin-when-cross-origin', 'permissions-policy': 'camera=()', 'strict-transport-security': 'max-age=', 'content-security-policy-report-only': "default-src 'self'"}[key]
            ok = expected in value.lower()
            if key == 'strict-transport-security':
                match = re.search(r'max-age\s*=\s*(\d+)', value, re.I)
                ok = bool(match and int(match.group(1)) > 0)
            check('header ' + key, ok, value or 'missing')
        asset = next((x for x in p.assets if x.endswith(('.css','.js','.webp'))), None)

status, _, body = get('/sitemap.xml')
try:
    root = ET.fromstring(body); urls = [e.text for e in root.iter() if e.tag.endswith('}loc') or e.tag == 'loc']
except ET.ParseError: urls = []
check('sitemap six canonical routes', status == 200 and set(urls) == {'https://www.astralpoolsbahrain.com' + (x or '/') for x in routes} and len(urls) == 6)
status, _, body = get('/robots.txt')
check('robots production sitemap', status == 200 and 'https://www.astralpoolsbahrain.com/sitemap.xml' in body)
for path, target in [('/company-structure', '/about'), ('/projects/example', '/projects'), ('/services/example', '/services')]:
    status, h, _ = get(path); loc = urllib.parse.urlsplit(h.get('location', ''))
    check(path + ' permanent redirect', status in (301,308) and loc.path.rstrip('/') == target, f'HTTP {status}')
status, _, _ = get('/astral-nonexistent-route-qa')
check('unknown route HTTP 404', status == 404, f'HTTP {status}')
for route in routes[1:]:
    status, h, _ = get(route + '/')
    check(route + '/ trailing slash', status in (200,301,308), f'HTTP {status}')
if asset:
    status, h, _ = get(asset)
    check('static asset HTTP, content type and cache policy', status == 200 and bool(h.get('content-type')) and bool(h.get('cache-control')), f"HTTP {status}; {h.get('content-type','missing')}; {h.get('cache-control','missing')}")
else: check('static asset discovery', False)
if failed:
    print('Some checks failed or were blocked. Authentication redirects and policy errors are not successful verification.')
    sys.exit(1)
print('HTTP checks passed. Browser interaction, contrast, CSP reports and Analytics still require authorised manual verification.')
PY
