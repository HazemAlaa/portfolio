"""Builds en.html (served at /portfolio/en) from index.html. Run after every change to index.html."""
import re
U = "https://hazemalaa.github.io/portfolio/"
T = "Hazem Alaa Eldin | Video editor and motion designer"
D = "Editing, color, motion graphics and AI visuals for clients in Saudi Arabia, the UAE, Egypt and Canada."
s = open("index.html", encoding="utf-8").read()


def one(pattern, new):
    global s
    s, n = re.subn(pattern, lambda m: new, s)
    assert n == 1, (pattern, n)


one(r'<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr" data-start="en">')
one(r"<title>.*?</title>", f"<title>{T}</title>")
one(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{D}">')
one(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{T}">')
one(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{D}">')
one(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{U}en">')
one(r'<meta property="og:image" content="[^"]*">', f'<meta property="og:image" content="{U}og-en.jpg?v=2">')
one(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{U}en">')
open("en.html", "w", encoding="utf-8").write(s)
