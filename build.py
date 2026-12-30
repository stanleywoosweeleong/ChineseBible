#!/usr/bin/env python3
"""Build index.html from src/ (python3 build.py). Fonts are in fonts/, Bible text in text/."""
import json,os,re,base64
from pathlib import Path
r=Path(__file__).parent;j=lambda n:json.loads((r/"src"/n).read_text(encoding="utf-8"));t=lambda n:(r/"src"/n).read_text(encoding="utf-8")
U="https://stanleywoosweeleong.github.io/ChineseBible/";d=j("data.json");dump=lambda o:json.dumps(o,ensure_ascii=False,separators=(",",":"))
for k,p in d["pens"].items():p["size"]=os.path.getsize(r/f"fonts/{k}-{p['ver']}.woff2")
js=t("app.js")
for a,b in {"__PENS__":d["pens"],"__NAMES__":d["names"],"__CHAPS__":d["chaps"],"__S2T__":d["s2t"],"__CRED__":d["cred"],"__LINES__":d["lines"],"__TSIZE__":os.path.getsize(r/"text/cuv-1.txt")}.items():
    assert js.count(a)==1,a
    js=js.replace(a,dump(b))
h=t("template.html")
for a,b in {"__JS__":js,"__QR__":t("qr.svg"),"__TITLE__":t("title.svg"),"__ICON__":"data:image/png;base64,"+base64.b64encode((r/"icons/calligraphy-bible-favicon-96.png").read_bytes()).decode()}.items():
    assert a in h,a
    h=h.replace(a,b)
head=f'''<!DOCTYPE html>
<html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no%s">
<title>Calligraphy Bible · 书法圣经</title>
<meta name="claude:search" content="The whole Chinese Bible (Chinese Union Version, traditional characters) set in fonts made from the writing of six great calligraphers. Choose a master, read top to bottom from the right like an old Chinese book or left to right, find a chapter or word, and share a verse. A calligraphy Bible reader.">
<meta name="description" content="Read the Chinese Bible in the hand of six great calligraphers, top to bottom or left to right. Free, and works offline. By Woo Brothers.">
'''
live=f'''<meta name="theme-color" content="#231A15"><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:site_name" content="Calligraphy Bible"><meta property="og:title" content="书法圣经 · Calligraphy Bible · Alkitab Kaligrafi"><meta property="og:description" content="Read the Chinese Bible in the hand of six great calligraphers, top to bottom or left to right."><meta property="og:image" content="{U}icons/calligraphy-bible-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" href="icons/calligraphy-bible-favicon-96.png"><link rel="apple-touch-icon" href="icons/calligraphy-bible-apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Calligraphy Bible">
'''
(r/"index.html").write_text(head%", viewport-fit=cover"+live+"</head><body>\n"+h+"</body></html>\n",encoding="utf-8")
(r/"preview.html").write_text(head%""+"</head><body>\n"+h+"</body></html>\n",encoding="utf-8")
print(len(h))
