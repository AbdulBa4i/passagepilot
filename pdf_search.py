"""Build a self-contained, private search page from a text PDF."""
import argparse
import json
import re
from pathlib import Path

from pypdf import PdfReader

DOCS = Path(__file__).resolve().parent / "docs"


def passages(reader):
    for number, page in enumerate(reader.pages, 1):
        words = (page.extract_text() or "").split()
        for start in range(0, len(words), 90):
            yield {"title": f"Page {number}", "text": " ".join(words[start:start + 110])}
            if start + 110 >= len(words):
                break


def render(items):
    if not items:
        raise ValueError("No text found. Run OCR on scanned pages first.")
    # Escape HTML delimiters even inside script data.
    data = json.dumps(items).replace("<", r"\u003c")
    sources = {
        "profile.js": "const localPDF = true; const profile = " + data + ";",
        "search.js": (DOCS / "search.js").read_text(encoding="utf-8"),
    }
    return re.sub(r'<script src="(profile.js|search.js)"></script>',
                  lambda m: "<script>" + sources[m[1]] + "</script>",
                  (DOCS / "index.html").read_text(encoding="utf-8"))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    args = parser.parse_args()
    output = args.pdf.with_suffix(".private.html")
    html = render(list(passages(PdfReader(args.pdf))))
    with output.open("x", encoding="utf-8") as file:
        file.write(html)
    print(f"Open {output} locally. It contains the extracted text.")
