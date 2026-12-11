import os,re,glob,json,xml.etree.ElementTree as ET
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),"..",".."))
os.chdir(ROOT)
fails=[];warns=[];ok=[]
def f(m):fails.append(m)
def w(m):warns.append(m)

pages=[]
for dp,dn,fn in os.walk(ROOT):
    dn[:] = [d for d in dn if d not in ('assets','tools','build','node_modules','.git','uploads')]
    for x in fn:
        if x.endswith('.html'):
            pages.append(os.path.join(dp,x).replace(ROOT,'').lstrip('/'))
pages=sorted(set(pages))
print(f"HTML pages: {len(pages)}")

titles={};descs={};canons={}
for pf in pages:
    h=open(pf,encoding='utf-8').read()
    t=re.search(r'<title>(.*?)</title>',h,re.S)
    d=re.search(r'<meta name="description" content="(.*?)"',h)
    c=re.search(r'<link rel="canonical" href="(.*?)"',h)
    r=re.search(r'<meta name="robots" content="(.*?)"',h)
    if not t: f(f"{pf}: missing <title>"); continue
    if not d: f(f"{pf}: missing description")
    if not c: f(f"{pf}: missing canonical")
    if not r: f(f"{pf}: missing robots")
    tt=t.group(1).strip(); dd=d.group(1).strip() if d else ''
    titles.setdefault(tt,[]).append(pf); descs.setdefault(dd,[]).append(pf)
    if c: canons.setdefault(c.group(1),[]).append(pf)
    # length sanity (not a hard fail, warn only)
    if len(tt)>70: w(f"{pf}: title {len(tt)} chars (>70)")
    if len(dd)>165: w(f"{pf}: description {len(dd)} chars (>165)")
    if len(dd)<70: w(f"{pf}: description {len(dd)} chars (<70)")
    # exactly one h1
    n=len(re.findall(r'<h1[ >]',h))
    if n!=1: f(f"{pf}: {n} h1 (must be 1)")
    # og
    for tag in ['og:title','og:description','og:url','og:image','og:type']:
        if f'property="{tag}"' not in h: f(f"{pf}: missing {tag}")
    if 'twitter:card' not in h: f(f"{pf}: missing twitter:card")
    # json-ld parse
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
        try: json.loads(m.group(1))
        except Exception as e: f(f"{pf}: invalid JSON-LD ({e})")

for k,v in titles.items():
    if len(v)>1: f(f"DUPLICATE title on {len(v)} pages: {k[:60]!r} -> {v[:3]}")
for k,v in descs.items():
    if len(v)>1: f(f"DUPLICATE description on {len(v)} pages: {k[:60]!r} -> {v[:3]}")
for k,v in canons.items():
    if len(v)>1: f(f"DUPLICATE canonical {k}: {v[:3]}")

# canonical must equal the page's own real URL
for pf in pages:
    h=open(pf,encoding='utf-8').read()
    c=re.search(r'<link rel="canonical" href="(.*?)"',h)
    if not c: continue
    expected="https://neomaths.ma/"+( "" if pf=="index.html" else pf)
    if c.group(1)!=expected: f(f"{pf}: canonical {c.group(1)} != {expected}")

# sitemap
tree=ET.parse('sitemap.xml'); ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
locs=[u.find('s:loc',ns).text for u in tree.getroot().findall('s:url',ns)]
print(f"sitemap URLs: {len(locs)}")
if len(locs)!=len(set(locs)): f("sitemap has duplicate <loc>")
for L in locs:
    rel=L.replace('https://neomaths.ma/','') or 'index.html'
    if not os.path.exists(rel): f(f"sitemap URL not on disk: {L}")
# every indexable page should be in the sitemap
sm=set(locs)
for pf in pages:
    if pf=='404.html': continue
    if pf.startswith('ar'): pass
    u="https://neomaths.ma/"+("" if pf=="index.html" else pf)
    if u not in sm: f(f"page missing from sitemap: {pf}")

# robots
rb=open('robots.txt',encoding='utf-8').read()
if 'Sitemap: https://neomaths.ma/sitemap.xml' not in rb: f("robots.txt: missing Sitemap line")
if re.search(r'^Disallow:\s*/\s*$',rb,re.M): f("robots.txt: blocks the whole site")
if 'Disallow: /assets/files' in rb: f("robots.txt: PDFs still blocked")

# internal links resolve
broken=0
for pf in pages:
    h=open(pf,encoding='utf-8').read()
    base=os.path.dirname(pf)
    for m in re.finditer(r'href="(/[^"#?]*\.html)"',h):
        tgt=m.group(1).lstrip('/')
        if not os.path.exists(tgt): broken+=1;
        if broken<6 and not os.path.exists(tgt): f(f"{pf}: broken link -> {m.group(1)}")
if broken: f(f"{broken} broken internal .html links total")

import sys
print("\n"+"="*60)
print(f"FAILS: {len(fails)}")
for x in fails[:25]: print("  ✗",x)
print(f"WARNINGS: {len(warns)}")
for x in warns[:12]: print("  ⚠",x)

if fails:
    sys.exit(1)
