"""Shared helpers for the site translation build. English pages at the root are the source."""
import re, html

PAGES = ["index.html", "articles-speeches.html", "country-insights.html", "guide.html"]
ATTRS = ["placeholder", "aria-label", "title", "alt"]
TOKEN = re.compile(r'(<!--.*?-->|<script\b.*?</script>|<style\b.*?</style>|<[^>]+>)', re.S | re.I)

def norm(s):
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()

def walk(src, on_text, on_attr, on_meta):
    """Rebuild src, passing translatable text and attribute values through callbacks."""
    out = []
    no_translate_depth = []
    for part in TOKEN.split(src):
        if not part:
            continue
        if part.startswith('<'):
            low = part.lower()
            if low.startswith('<script') or low.startswith('<style') or low.startswith('<!--'):
                out.append(part); continue
            m = re.match(r'<\s*(/?)([a-zA-Z0-9]+)', part)
            if m:
                closing, tag = m.group(1), m.group(2).lower()
                if not closing and 'translate="no"' in part:
                    no_translate_depth.append(tag)
                elif closing and no_translate_depth and no_translate_depth[-1] == tag:
                    no_translate_depth.pop()
                    out.append(part); continue
                if tag == 'meta' and re.search(r'name="description"', part):
                    part = re.sub(r'content="([^"]*)"', lambda mm: 'content="%s"' % html.escape(on_meta(norm(mm.group(1))), quote=True), part)
                elif not no_translate_depth:
                    for a in ATTRS:
                        part = re.sub(r'(\s%s=")([^"]*)(")' % a, lambda mm: mm.group(1) + html.escape(on_attr(norm(mm.group(2))), quote=True) + mm.group(3), part)
            out.append(part)
        else:
            t = norm(part)
            if not t or no_translate_depth or not re.search(r'[A-Za-z]', t):
                out.append(part); continue
            lead = re.match(r'^\s*', part).group(0)
            trail = re.search(r'\s*$', part).group(0)
            out.append(lead + html.escape(on_text(t), quote=False) + trail)
    return ''.join(out)
