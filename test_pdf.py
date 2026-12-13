import unittest
from types import SimpleNamespace

from pdf_search import passages, render


class PdfTests(unittest.TestCase):
    def test_pages_and_overlap(self):
        pages = [SimpleNamespace(extract_text=lambda: None),
                 SimpleNamespace(extract_text=lambda: " ".join(map(str, range(150))))]
        first, second = passages(SimpleNamespace(pages=pages))
        self.assertEqual(first["title"], "Page 2")
        self.assertEqual(first["text"].split()[-20:], second["text"].split()[:20])

    def test_scans(self):
        with self.assertRaisesRegex(ValueError, "OCR"):
            render([])

    def test_untrusted_text(self):
        html = render([{"text": "</script><img src=x>"}])
        self.assertNotIn("<img", html)
        self.assertNotIn("<script src=", html)
        self.assertNotIn("BizGuard", html.split("const profile = ")[1].split("</script>")[0])
