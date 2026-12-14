#!/usr/bin/env python3
"""
seo_sync.py — v1.1 — 2026-12-14 (reads areas.json, so new markets are covered automatically)
seo_sync.py — v1.0 — 2026-12-13
Runs in GitHub Actions after every pipeline publish (see .github/workflows/seo-sync.yml).

For every market area that also lives on https://localwithlance.com:
  1. Adds/updates <link rel="canonical"> on the GitHub Pages copies so search
     engines treat the localwithlance.com page as the original (no duplicate content).
  2. Copies the month's YouTube video link from the published page into that
     edition's data.json as "videoUrl", so the website embeds it automatically.
Prints the changed areas as "slug month" lines on stdout for the ping step.

Pure stdlib. Safe to re-run: only rewrites files whose content actually changes.
"""
import json
import os
import re
import sys

SITE = "https://localwithlance.com/realestate/market-report"

# GitHub Pages folder ("" = repo root) -> website area slug.
# v1.1: built from areas.json (published by the pipeline); this list is only the fallback.
FALLBACK_AREAS = {
    "": "traverse-mountain",
    "lehi": "lehi",
    "saratoga-springs": "saratoga-springs",
    "draper": "draper",
    "herriman": "herriman",
    "logan": "logan",
}
SLUG = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def load_areas(root):
    p = os.path.join(root, "areas.json")
    try:
        with open(p, encoding="utf-8") as f:
            data = json.load(f)
        items = data.get("areas", data) if isinstance(data, dict) else data
        out = {}
        for a in items:
            slug, path, status = a.get("slug"), a.get("path"), a.get("status", "live")
            if not slug or not SLUG.match(slug) or not isinstance(path, str) or status not in ("live", "stale"):
                continue
            out[path.strip("/")] = slug
        return out or dict(FALLBACK_AREAS)
    except (OSError, ValueError, AttributeError):
        return dict(FALLBACK_AREAS)

MONTH = re.compile(r"^\d{4}-(0[1-9]|1[0-2])$")
CANON = re.compile(r'\s*<link rel="canonical"[^>]*>', re.I)
HEAD = re.compile(r"<head[^>]*>", re.I)
# Video links only (not the channel / playlist links).
VIDEO = re.compile(
    r'https://(?:youtu\.be/[\w-]{11}|(?:www\.)?youtube\.com/(?:watch\?v=|live/|shorts/)[\w-]{11})[^"\'<\s]*'
)


def rd(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def wr(p, s):
    with open(p, "w", encoding="utf-8") as f:
        f.write(s)


def set_canonical(path, url):
    if not os.path.isfile(path):
        return False
    html = rd(path)
    m = HEAD.search(html)
    if not m:
        return False
    tag = f'<link rel="canonical" href="{url}">'
    stripped = CANON.sub("", html)
    m = HEAD.search(stripped)
    new = stripped[: m.end()] + "\n  " + tag + stripped[m.end():]
    if new == html:
        return False
    wr(path, new)
    return True


def video_in(path):
    if not os.path.isfile(path):
        return None
    m = VIDEO.search(rd(path))
    return m.group(0) if m else None


def set_video(json_path, url):
    if not url or not os.path.isfile(json_path):
        return False
    try:
        data = json.loads(rd(json_path))
    except ValueError:
        return False
    if data.get("videoUrl") == url:
        return False
    data["videoUrl"] = url
    wr(json_path, json.dumps(data, separators=(",", ":"), ensure_ascii=False))
    return True


def main(root="."):
    changed = set()
    for folder, slug in load_areas(root).items():
        base = os.path.join(root, folder) if folder else root
        area_url = f"{SITE}/{slug}"
        latest_month = None
        try:
            latest_month = json.loads(rd(os.path.join(base, "data.json"))).get("reportMonthKey")
        except (OSError, ValueError):
            pass

        hit = False
        hit |= set_canonical(os.path.join(base, "index.html"), area_url)
        hit |= set_canonical(os.path.join(base, "history", "index.html"), area_url + "/past-reports")
        hit |= set_canonical(os.path.join(base, "cma-rates", "index.html"), area_url + "/cma-adjustments")
        hit |= set_video(os.path.join(base, "data.json"), video_in(os.path.join(base, "index.html")))

        hist = os.path.join(base, "history")
        if os.path.isdir(hist):
            for m in sorted(os.listdir(hist)):
                if not MONTH.match(m):
                    continue
                d = os.path.join(hist, m)
                # The website only has an edition page where the month has data.json.
                if os.path.isfile(os.path.join(d, "data.json")):
                    hit |= set_canonical(os.path.join(d, "index.html"), f"{area_url}/{m}")
                    hit |= set_canonical(os.path.join(d, "cma-rates", "index.html"), f"{area_url}/{m}/cma-adjustments")
                else:
                    hit |= set_canonical(os.path.join(d, "index.html"), area_url)
                hit |= set_video(os.path.join(d, "data.json"), video_in(os.path.join(d, "index.html")))

        if hit:
            changed.add((slug, latest_month or ""))

    for slug, month in sorted(changed):
        print(f"{slug} {month}".strip())


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
