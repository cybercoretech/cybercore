#!/usr/bin/env python3
"""Find dead links and sections, unpublished pages and updater tasks without a page in the public book."""

from __future__ import annotations

import json
import posixpath
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs/public-book/src"


MANIFEST = ROOT / "tools/cybercore-consumers.json"
CODE = re.compile(r"^(```|~~~).*?^\1[^\n]*$|`[^`\n]+`", re.M | re.S)
LINK = re.compile(r"\[[^\]]*\]\(([^)\s]+)[^)]*\)")


def updater_tasks() -> list[str]:
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    tasks = manifest.get("consumers", []) + manifest.get("syncs", [])
    return [task["name"].lower().replace("_", "-") for task in tasks]


def sections(text: str) -> set[str]:
    """The ids mdBook gives the headings of a page."""
    ids: set[str] = set()
    text = re.sub(r"^(```|~~~).*?^\1[^\n]*$", "", text, flags=re.M | re.S)
    for heading in re.findall(r"^#{1,6} +(.+?)\s*$", text, re.M):
        heading = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", heading)
        base = re.sub(r"[^\w\- ]", "", heading.lower()).strip().replace(" ", "-")
        name, count = base, 0
        while name in ids:
            count += 1
            name = f"{base}-{count}"
        ids.add(name)
    return ids


def page_links(source: Path, page: str) -> list[tuple[str, str]]:
    """Pages of the book that a page links to, from the source root, with the section."""
    text = CODE.sub("", (source / page).read_text(encoding="utf-8"))
    links = []
    for target in LINK.findall(text):
        if re.match(r"[a-z][a-z0-9+.-]*:", target):
            continue
        path, _, section = target.partition("#")
        path = posixpath.normpath(posixpath.join(posixpath.dirname(page), path)) if path else page
        # The book is served inside the site, so "../" can reach other site pages.
        if not path.startswith("../"):
            links.append((path, section))
    return links


def problems(source: Path, tasks: list[str]) -> list[str]:
    found = []
    pages = sorted(path.relative_to(source).as_posix() for path in source.rglob("*.md"))
    published = {"SUMMARY.md", *(link for link, _ in page_links(source, "SUMMARY.md"))}
    for page in pages:
        for link, section in page_links(source, page):
            if not (source / link).is_file():
                found.append(f"{page}: link to missing page {link}")
            elif link.endswith(".md") and link not in published:
                found.append(f"{page}: link to unpublished page {link}")
            elif section and section not in sections((source / link).read_text(encoding="utf-8")):
                where = "" if link == page else link
                found.append(f"{page}: link to missing section {where}#{section}")
        if page not in published:
            found.append(f"{page}: not in SUMMARY.md, so it is never published")
    for task in tasks:
        page = f"updater/{task}/index.md"
        if page not in published:
            found.append(f"{task}: updater task has no page at {page}")
    return found


def main() -> int:
    found = problems(SOURCE, updater_tasks())
    if found:
        print("Public documentation check failed:")
        print("\n".join(found))
        return 1
    print("Public documentation check passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
