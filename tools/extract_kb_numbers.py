#!/usr/bin/env python3
"""Extract infobox numbers (recipe, energy, speed, size) for core pages into tools/kb_numbers.json.

The output is REFERENCE material only. Game data in src/data/*.json is renamed and rebalanced by hand
from it (see docs/DESIGN.md "Numbers"). Usage: python3 tools/extract_kb_numbers.py [Page ...]
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / "factorio_kb_slim" / "pages"
CORE = ["Transport belt", "Inserter", "Burner inserter", "Stone furnace", "Electric mining drill",
        "Burner mining drill", "Assembling machine 1", "Wooden chest", "Steam engine", "Boiler",
        "Small electric pole", "Lab", "Iron gear wheel", "Copper cable", "Electronic circuit",
        "Iron plate", "Copper plate", "Stone brick", "Automation science pack", "Accumulator",
        "Solar panel", "Pipe", "Offshore pump"]
FIELDS = ["Energy consumption", "Crafting speed", "Mining speed", "Dimensions", "Stack size",
          "Power output", "Mining area", "Supply area", "Wire reach", "Rotation speed"]


def first_value(md, field):
    m = re.search(rf"^{re.escape(field)} \|\s*(?:\|\s*Normal quality\s*\|\s*)?([^|\n]+)", md, re.M)
    return m.group(1).strip() if m else None


def extract(title):
    path = PAGES / (re.sub(r"[^A-Za-z0-9]+", "_", title).strip("_") + ".md")
    if not path.exists():
        return None
    md = path.read_text(encoding="utf-8")
    rec = re.search(r"^Recipe\n(.+)$", md, re.M)
    out = {"recipe": rec.group(1).strip() if rec else None}
    for f in FIELDS:
        v = first_value(md, f)
        if v:
            out[f] = v
    return out


def main():
    names = sys.argv[1:] or CORE
    data = {n: extract(n) for n in names}
    (ROOT / "tools" / "kb_numbers.json").write_text(json.dumps(data, indent=1, ensure_ascii=False))
    print(json.dumps(data, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    main()
