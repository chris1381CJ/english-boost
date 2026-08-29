#!/usr/bin/env python3
"""Construit une version du site en un seul fichier HTML.

    python3 build.py

Produit :
  dist/english-boost.html  page autonome (CSS + JS + contenu inclus),
                           ouvrable hors ligne d'un simple double-clic.
  dist/artifact.html       même page sans l'enveloppe <html>/<head>/<body>.
"""
import io
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, "dist")

FONTS = ("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;"
         "9..144,700&family=Source+Sans+3:wght@400;500;600;700&display=swap")

SCRIPTS = ["data-grammaire.js", "data-exercices.js", "data-verbes.js",
           "data-vocabulaire.js", "dictionnaire.js", "app.js"]


def read(*parts):
    with io.open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


def build():
    index = read("index.html")
    css = read("assets", "css", "style.css")
    body = re.search(r"<body>(.*)</body>", index, re.S).group(1)
    body = re.sub(r'\s*<script src="[^"]+"></script>', "", body).strip()
    title = re.search(r"<title>(.*?)</title>", index, re.S).group(1)
    js = "\n\n".join("/* ==== %s ==== */\n%s" % (n, read("assets", "js", n)) for n in SCRIPTS)

    tete = ("<title>%s</title>\n"
            '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
            '<link rel="stylesheet" href="%s">\n'
            "<style>\n%s\n</style>" % (title, FONTS, css))
    page = "%s\n\n%s\n\n<script>\n%s\n</script>\n" % (tete, body, js)

    if not os.path.isdir(DIST):
        os.makedirs(DIST)
    with io.open(os.path.join(DIST, "artifact.html"), "w", encoding="utf-8") as f:
        f.write(page)

    autonome = ('<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n'
                '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
                + tete + '\n<style>body{margin:0}</style>\n</head>\n<body>\n'
                + page.split("</style>", 1)[1].strip() + "\n</body>\n</html>\n")
    with io.open(os.path.join(DIST, "english-boost.html"), "w", encoding="utf-8") as f:
        f.write(autonome)

    for nom in ("english-boost.html", "artifact.html"):
        print("dist/%s : %.0f Ko" % (nom, os.path.getsize(os.path.join(DIST, nom)) / 1024.0))


if __name__ == "__main__":
    build()
