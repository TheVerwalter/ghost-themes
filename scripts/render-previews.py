#!/usr/bin/env python3
"""Render representative static pages from Ghost Handlebars themes.

This is a deliberately small preview renderer, not a Ghost replacement. It supports
only the helpers used by the index/default templates in this repository.
"""
from __future__ import annotations

import html
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / ".preview"
THEMES = sorted(p for p in ROOT.iterdir() if (p / "package.json").exists())

SITE = {
    "title": "Field Notes",
    "description": "Essays on technology, culture, and ordinary life.",
    "locale": "en",
    "url": "#",
    "logo": "",
    "navigation": True,
}
POSTS = [
    {
        "title": "The quiet infrastructure of everyday life",
        "url": "#",
        "custom_excerpt": "A field note about invisible systems, public space, and the habits that hold a city together.",
        "excerpt": "A field note about invisible systems, public space, and the habits that hold a city together.",
        "feature_image": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='700'%3E%3Crect width='1200' height='700' fill='%23b7c4b0'/%3E%3Cpath d='M0 520L260 300l210 170 260-280 470 420v90H0z' fill='%236f7f69'/%3E%3C/svg%3E",
        "feature_image_alt": "Abstract green landscape",
        "primary_tag": {"name": "Fieldwork"},
        "date": "2026-06-18",
    },
    {
        "title": "Notes from a slow train",
        "url": "#",
        "custom_excerpt": "Fragments on attention, travel, and choosing a pace that leaves room to notice things.",
        "excerpt": "Fragments on attention, travel, and choosing a pace that leaves room to notice things.",
        "feature_image": "",
        "feature_image_alt": "",
        "primary_tag": {"name": "Notes"},
        "date": "2026-05-29",
    },
    {
        "title": "A small archive of useful mistakes",
        "url": "#",
        "custom_excerpt": "What failed, what survived, and why imperfect tools can still make good companions.",
        "excerpt": "What failed, what survived, and why imperfect tools can still make good companions.",
        "feature_image": "",
        "feature_image_alt": "",
        "primary_tag": {"name": "Tools"},
        "date": "2026-04-07",
    },
]

TOKEN = re.compile(r"(\{\{\{.*?\}\}\}|\{\{.*?\}\})", re.S)


def parse(source: str, pos: int = 0, stop: str | None = None):
    nodes = []
    while True:
        m = TOKEN.search(source, pos)
        if not m:
            nodes.append(("text", source[pos:]))
            return nodes, len(source), None
        if m.start() > pos:
            nodes.append(("text", source[pos:m.start()]))
        raw = m.group(0)
        expr = raw[3:-3].strip() if raw.startswith("{{{") else raw[2:-2].strip()
        pos = m.end()
        if expr == "else" and stop:
            return nodes, pos, "else"
        if expr.startswith("/"):
            return nodes, pos, expr[1:].strip()
        if expr.startswith("#") or expr.startswith("^"):
            inverse_open = expr.startswith("^")
            command = expr[1:].strip()
            name = command.split()[0]
            children, pos, ended = parse(source, pos, name)
            inverse = []
            if ended == "else":
                inverse, pos, ended = parse(source, pos, name)
            nodes.append(("block", name, command, inverse_open, children, inverse))
        elif expr.startswith("!"):
            continue
        else:
            nodes.append(("expr", expr, raw.startswith("{{{")))


def lookup(key: str, ctx: dict):
    key = key.strip()
    if key in ("true", "false"):
        return key == "true"
    if key.startswith("@site."):
        return SITE.get(key[6:], "")
    if key == "@number":
        return ctx.get("@number", 1)
    cur = ctx
    for part in key.split("."):
        if isinstance(cur, dict):
            cur = cur.get(part, "")
        else:
            return ""
    return cur


def arg_value(expr: str, name: str, ctx: dict, default=""):
    m = re.search(rf"\b{name}=\"([^\"]*)\"", expr)
    return m.group(1) if m else default


def render_expr(expr: str, ctx: dict):
    if expr in ("ghost_head", "ghost_foot"):
        return ""
    if expr == "body":
        return ctx.get("body", "")
    if expr.startswith("asset "):
        path = re.search(r'asset\s+"([^"]+)"', expr).group(1)
        return f"../{ctx['theme']}/assets/{path}"
    if expr.startswith("img_url "):
        return lookup(expr.split()[1], ctx)
    if expr.startswith("date"):
        value = str(ctx.get("date", date.today().isoformat()))
        try:
            d = date.fromisoformat(value[:10])
        except ValueError:
            d = date.today()
        fmt = arg_value(expr, "format", ctx, "YYYY")
        months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        long_months = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
        return (fmt.replace("YYYY", str(d.year)).replace("MMMM", long_months[d.month])
                   .replace("MMM", months[d.month]).replace("MM", f"{d.month:02d}")
                   .replace("DD", f"{d.day:02d}").replace("D", str(d.day)))
    if expr.startswith("excerpt"):
        return ctx.get("excerpt", "")
    if expr.startswith("reading_time"):
        return "4 min read"
    if expr.startswith("tags"):
        tag = lookup("primary_tag.name", ctx)
        return f'<a href="#">{html.escape(str(tag))}</a>' if tag else ""
    if expr.startswith("navigation"):
        return '<ul class="nav"><li class="nav-current"><a href="#">Home</a></li><li><a href="#">About</a></li><li><a href="#">Archive</a></li></ul>'
    if expr.startswith("pagination"):
        return '<nav class="pagination"><span class="page-number">Page 1 of 1</span></nav>'
    if expr in ("meta_title",):
        return SITE["title"]
    if expr in ("body_class", "post_class"):
        return "home-template" if expr == "body_class" else "post"
    value = lookup(expr, ctx)
    return html.escape(str(value)) if value is not None else ""


def render(nodes, ctx: dict):
    out = []
    for node in nodes:
        if node[0] == "text":
            out.append(node[1])
        elif node[0] == "expr":
            out.append(render_expr(node[1], ctx))
        else:
            _, name, command, inverse_open, children, inverse = node
            if name == "foreach":
                for i, post in enumerate(POSTS, 1):
                    out.append(render(children, {**ctx, **post, "@number": i}))
                continue
            key = command[len(name):].strip().split()[0] if command[len(name):].strip() else ""
            if name == "if":
                truth = bool(lookup(key, ctx))
            elif name == "unless":
                truth = not bool(lookup(key, ctx))
            elif name == "has":
                truth = command.find("count:>0") >= 0
            elif name == "is":
                truth = False
            else:
                truth = True
            if inverse_open:
                truth = not truth
            out.append(render(children if truth else inverse, ctx))
    return "".join(out)


def main():
    OUT.mkdir(exist_ok=True)
    for theme in THEMES:
        ctx = {**SITE, "theme": theme.name}
        index_nodes, _, _ = parse((theme / "index.hbs").read_text())
        body = render(index_nodes, ctx)
        default_nodes, _, _ = parse((theme / "default.hbs").read_text())
        page = render(default_nodes, {**ctx, "body": body})
        # Local previews should be deterministic and never navigate away.
        page = page.replace('href="#"', 'href="javascript:void(0)"')
        (OUT / f"{theme.name}.html").write_text(page)
        print(theme.name)


if __name__ == "__main__":
    main()
