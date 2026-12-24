#!/usr/bin/env python3
"""Build the translated copies of the site.

The English pages at the site root are the source. Run this after any change to them:

    python3 tools/build_i18n.py

Each language folder (fr/, es/, ...) is regenerated from the English pages and the strings in
i18n/<lang>.json, which line up item by item with i18n/en.json. English text with no translation
is listed at the end and stays in English on the translated pages until it is added.
"""
import hashlib, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from i18n_common import PAGES, walk

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://www.lordwaverley.com/'
LANGS = ['fr', 'es', 'es-mx', 'es-ar', 'es-co', 'es-cl', 'pt', 'pt-br', 'de', 'it', 'ru', 'uk', 'kk', 'uz', 'ar', 'fa', 'he', 'tr', 'hi', 'zh', 'ja', 'ko', 'id', 'sv', 'no', 'da', 'hu', 'pl',
         'nl', 'fi', 'is', 'et', 'lv', 'lt', 'cs', 'sk', 'sl', 'hr', 'sr', 'mk', 'bg', 'ro', 'el', 'sq', 'hy', 'vi', 'bn', 'tg', 'ky', 'mn', 'ka', 'az', 'ur', 'th', 'ms', 'sw', 'be', 'bs', 'cnr', 'ca', 'ga', 'lb', 'mt']
RTL = {'ar', 'fa', 'he', 'ur'}
HTML_LANG = {'es-mx': 'es-MX', 'es-ar': 'es-AR', 'es-co': 'es-CO', 'es-cl': 'es-CL', 'pt-br': 'pt-BR'}
SCRIPT_FONTS = {'ar', 'fa', 'he', 'hi', 'hy', 'bn', 'ka', 'th', 'ur'}
# Strings used by page scripts rather than the HTML itself.
SCRIPT_KEYS = ['Europe', 'Africa', 'Middle East', 'Eurasia', 'Asia East', 'Asia West', 'Oceania', 'North America',
               'Latin America', 'Caribbean', 'All regions', 'Showing {n} of {total} country profiles',
               'Showing all {n} pieces', 'Showing {n} of {total} pieces', 'Guide not found',
               'Choose a country from the country list to read its guide.', '{country} Country Guide',
               'Download the PDF guide to {country}',
               'The online guide could not be loaded. You can still download the PDF above.',
               '{country} | Lord Waverley Country Guide', 'Language', 'Sending…',
               'Thank you. Your registration has been received.',
               'Sorry, the registration could not be sent. Please try again or email office@lordwaverley.com.']
# English text deliberately left untranslated (names, article titles that link to English documents).
KEEP = set(json.load(open(os.path.join(ROOT, 'i18n', 'keep.json'), encoding='utf-8')))
HEAD_START, HEAD_END = '<!-- i18n:head -->', '<!-- /i18n:head -->'


def read(path):
    with open(os.path.join(ROOT, path), encoding='utf-8') as f:
        return f.read()


def write(path, text):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8') as f:
        f.write(text)


def country_names(lang, codes):
    """Country names in the page language from CLDR (Babel), so they do not depend on the browser."""
    from babel import Locale
    loc = Locale.parse({'cnr': 'sr_Latn_ME'}.get(lang, HTML_LANG.get(lang, lang).replace('-', '_')))
    return {c: loc.territories[c] for c in sorted(set(codes.values()) | {'TW', 'FK'}) if c in loc.territories}


def head_block(page, lang, strings, codes):
    prefix = '' if lang == 'en' else '../'
    lines = [HEAD_START]
    for code in ['en'] + LANGS:
        url = SITE + ('' if code == 'en' else code + '/') + ('' if page == 'index.html' else page)
        lines.append('<link rel="alternate" hreflang="%s" href="%s">' % (HTML_LANG.get(code, code), url))
    lines.append('<link rel="alternate" hreflang="x-default" href="%s">' % (SITE + ('' if page == 'index.html' else page)))
    if lang in SCRIPT_FONTS:
        lines.append('<link rel="stylesheet" href="../assets/fonts/%s.css">' % lang)
    if strings:
        lines.append('<script>window.LW_STRINGS=%s;</script>' % json.dumps(strings, ensure_ascii=False))
    if codes and page == 'guide.html':
        lines.append('<script>window.LW_CODES=%s;</script>' % json.dumps(codes, separators=(',', ':')))
    if codes and lang != 'en' and page in ('guide.html', 'country-insights.html'):
        lines.append('<script>window.LW_NAMES=%s;</script>' % json.dumps(country_names(lang, codes), ensure_ascii=False, separators=(',', ':')))
    lines.append('<script src="%sassets/i18n.js?v=%s"></script>' % (prefix, VERSION))
    lines.append(HEAD_END)
    return '\n'.join(lines)


def set_head(src, block):
    src = re.sub(re.escape(HEAD_START) + r'.*?' + re.escape(HEAD_END) + r'\n?', '', src, flags=re.S)
    return src.replace('</head>', block + '\n</head>', 1)


def rewrite_urls(src):
    def fix(m):
        attr, q, url = m.group(1), m.group(2), m.group(3)
        if re.match(r'^(?:[a-z][a-z0-9+.-]*:|#|/|\.\./)', url, re.I):
            return m.group(0)
        if url.split('?')[0].split('#')[0] in PAGES:
            return m.group(0)
        return '%s=%s../%s%s' % (attr, q, url, q)
    return re.sub(r'\b(href|src|action)=(["\'])(.*?)\2', fix, src)


def country_codes():
    data = json.loads(re.search(r'var DATA = (\[.*?\]);', read('country-insights.html'), re.S).group(1))
    return {d[4]: d[1].split(' ')[-1] for d in data}


en = json.load(open(os.path.join(ROOT, 'i18n', 'en.json'), encoding='utf-8'))
VERSION = hashlib.md5(read('assets/i18n.js').encode()).hexdigest()[:8]
codes = country_codes()

# English pages: refresh the language links and script in place.
for page in PAGES:
    write(page, set_head(read(page), head_block(page, 'en', None, None)))

missing = {}
for lang in LANGS:
    tr = json.load(open(os.path.join(ROOT, 'i18n', lang + '.json'), encoding='utf-8'))
    if len(tr) != len(en):
        sys.exit('i18n/%s.json has %d items, i18n/en.json has %d' % (lang, len(tr), len(en)))
    table = dict(zip(en, tr))

    def t(s):
        if s in table:
            return table[s]
        if s not in KEEP:
            missing.setdefault(s, set()).add(lang)
        return s

    for page in PAGES:
        src = read(page)
        src = re.sub(re.escape(HEAD_START) + r'.*?' + re.escape(HEAD_END) + r'\n?', '', src, flags=re.S)
        out = walk(src, t, t, t)
        attrs = 'lang="%s"%s data-root="../"' % (HTML_LANG.get(lang, lang), ' dir="rtl"' if lang in RTL else '')
        out = re.sub(r'<html[^>]*>', '<html %s>' % attrs, out, count=1)
        out = rewrite_urls(out)
        strings = {k: table[k] for k in SCRIPT_KEYS if k in table}
        out = set_head(out, head_block(page, lang, strings, codes))
        write(os.path.join(lang, page), out)

print('Built %d languages x %d pages.' % (len(LANGS), len(PAGES)))
if missing:
    print('\nEnglish text with no translation yet (add it to i18n/en.json and every i18n/<lang>.json):')
    for s in missing:
        print('  ' + s)
