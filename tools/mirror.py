"""Copy a Netlify site into a folder by following every relative file path it mentions.

Usage: python tools/mirror.py <netlify-host> <folder>
Also tries numbered files (e.g. pages/1.webp, pages/2.webp ...) when it sees a numbered pattern.
"""
import os
import re
import sys
import urllib.parse
import urllib.request

HOST, OUT = sys.argv[1], sys.argv[2]
BASE = f"https://{HOST}/"
EXT = r"(?:html?|js|mjs|css|json|webp|png|jpe?g|gif|svg|mp3|wav|ogg|m4a|mp4|webm|woff2?|ttf|otf|pdf|txt|ico|webmanifest)"
PATH_RE = re.compile(r"""["'`(]\s*(?:\./)?([A-Za-z0-9_\-./%]+?\.""" + EXT + r""")(?:[?#][^"'`)]*)?\s*["'`)]""", re.I)
TEMPLATE_RE = re.compile(r"""["'`]((?:\./)?[A-Za-z0-9_\-/]*?)\$\{[^}]+\}([A-Za-z0-9_\-]*\.""" + EXT + r""")["'`]""", re.I)
CONCAT_RE = re.compile(r"""["']((?:\./)?[A-Za-z0-9_\-/]*)["']\s*\+\s*[\w.()\[\]]+\s*\+\s*["']([A-Za-z0-9_\-]*\.""" + EXT + r""")["']""", re.I)
NUM_RE = re.compile(r"^(.*?)(\d+)(\.[A-Za-z0-9]+)$")

seen, queue, done_series = set(), ["index.html"], set()


def get(path):
    url = urllib.parse.urljoin(BASE, urllib.parse.quote(path))
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            if r.status != 200:
                return None
            return r.read()
    except Exception:
        return None


def save(path, data):
    dest = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(dest) or OUT, exist_ok=True)
    with open(dest, "wb") as f:
        f.write(data)


def probe_series(prefix, suffix, start=0):
    key = (prefix, suffix)
    if key in done_series:
        return
    done_series.add(key)
    misses, n = 0, start
    while misses < 3 and n < 5000:
        p = f"{prefix}{n}{suffix}"
        if p not in seen:
            data = get(p)
            if data is None:
                misses += 1
            else:
                misses = 0
                seen.add(p)
                save(p, data)
        n += 1


while queue:
    path = queue.pop(0).lstrip("/")
    if path in seen or path.startswith(("http", "data:", "..")):
        continue
    data = get(path)
    if data is None:
        continue
    seen.add(path)
    save(path, data)
    folder = os.path.dirname(path)
    if path.lower().endswith((".html", ".htm", ".js", ".mjs", ".css", ".json", ".webmanifest")):
        text = data.decode("utf-8", "ignore")
        for m in PATH_RE.finditer(text):
            p = m.group(1)
            if "//" in p:
                continue
            full = os.path.normpath(os.path.join(folder, p)).replace("\\", "/")
            queue.append(full)
            nm = NUM_RE.match(full)
            if nm:
                probe_series(nm.group(1), nm.group(3))
        for m in list(TEMPLATE_RE.finditer(text)) + list(CONCAT_RE.finditer(text)):
            raw = m.group(1)
            if raw.startswith("./"):
                raw = raw[2:]
            pre = (folder + "/" if folder else "") + raw
            probe_series(pre, m.group(2))

print(f"{HOST}: {len(seen)} files copied to {OUT}")
