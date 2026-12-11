#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génère sitemap.xml.

Principes retenus (recommandations Google) :
  - une seule URL par contenu, sans paramètres ni doublons ;
  - <lastmod> réel, tiré de la date de modification du fichier — pas la date du
    jour, qui n'apprend rien à Google et finit par être ignorée ;
  - pas de <priority> ni <changefreq> artificiels : Google les ignore, et une
    priorité mal calibrée donne surtout une fausse impression de maîtrise.
    On garde <changefreq> uniquement là où il a un sens éditorial réel.
  - toutes les URL sont canoniques, en https, sans slash final redondant.
"""
import os
import re
import subprocess
import sys
from datetime import date
from xml.sax.saxutils import escape

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SITE_URL = "https://neomaths.ma"

# Pages éditoriales : chemin -> indicateur de fréquence (facultatif, informatif)
STATIC = [
    ("/", "daily"),
    ("/exercices.html", "daily"),
    ("/quiz.html", "monthly"),
    ("/mathematiques.html", "weekly"),
    ("/physique.html", "weekly"),
    ("/1apic.html", "weekly"),
    ("/2apic.html", "weekly"),
    ("/3apic.html", "weekly"),
    ("/1apic/mathematiques.html", "weekly"),
    ("/1apic/physique-chimie.html", "weekly"),
    ("/2apic/mathematiques.html", "weekly"),
    ("/2apic/physique-chimie.html", "weekly"),
    ("/3apic/mathematiques.html", "weekly"),
    ("/3apic/physique-chimie.html", "weekly"),
    ("/tarifs.html", "monthly"),
    ("/a-propos.html", "yearly"),
    ("/contact.html", "yearly"),
    ("/mentions-legales.html", "yearly"),
    ("/ar.html", "monthly"),
]


def file_for(path):
    """Chemin sur disque correspondant à une URL du site."""
    if path == "/":
        return os.path.join(ROOT, "index.html")
    return os.path.join(ROOT, path.lstrip("/"))


def lastmod(path):
    """Date de dernière modification réelle du fichier, en AAAA-MM-JJ."""
    f = file_for(path)
    if not os.path.exists(f):
        return date.today().isoformat()
    return date.fromtimestamp(os.path.getmtime(f)).isoformat()


def chapter_paths():
    """Les URL de chapitres sont produites par le build ; on les relit ici."""
    out = []
    for dirpath, _dirnames, filenames in os.walk(ROOT):
        rel = os.path.relpath(dirpath, ROOT).replace("\\", "/")
        # on ne descend pas dans les dossiers techniques
        if rel.startswith(("assets", "tools", "build", "node_modules", ".git", "uploads")):
            continue
        for fn in filenames:
            if not fn.endswith(".html"):
                continue
            p = ("/" + (rel + "/" if rel != "." else "") + fn).replace("//", "/")
            if re.match(r"^/(1apic|2apic|3apic)/(mathematiques|physique-chimie)/[a-z0-9-]+\.html$", p):
                out.append(p)
    return sorted(out)


def build():
    urls = []
    for path, freq in STATIC:
        if not os.path.exists(file_for(path)):
            print(f"   ⚠  {path} absent du disque — ignoré", file=sys.stderr)
            continue
        urls.append((path, lastmod(path), freq))
    for path in chapter_paths():
        urls.append((path, lastmod(path), None))

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for path, mod, freq in urls:
        lines.append("  <url>")
        lines.append(f"    <loc>{escape(SITE_URL + path)}</loc>")
        lines.append(f"    <lastmod>{mod}</lastmod>")
        if freq:
            lines.append(f"    <changefreq>{freq}</changefreq>")
        lines.append("  </url>")
    lines.append("</urlset>")
    lines.append("")

    with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))
    return len(urls)


if __name__ == "__main__":
    n = build()
    print(f"   sitemap.xml : {n} URLs")
