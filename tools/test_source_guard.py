"""Negative cases for the edition boundary. All mutations are in memory."""
import unittest
from pathlib import Path
from unittest.mock import patch

from source_guard import BOOKS, MANIFEST, ROOT, check_closure, pins, verify


class SourceGuardTests(unittest.TestCase):
    def test_reader_closure_and_identical_proposals(self):
        self.assertEqual(verify(), 45)
        self.assertEqual(verify({p: p.read_text(encoding="utf-8") for p in pins()}), 45)
        # Separate downstream research is outside the edition import closure.
        research = ROOT / "ShulchanAruch/Research/ReferenceData.lean"
        self.assertEqual(verify({research: "import ShulchanAruch\n"}), 45)

    def test_reject_research_dependencies_at_any_depth(self):
        for loc in ["Read.lean", "ShulchanAruch.lean", "ShulchanAruch/Basic.lean",
                    "ShulchanAruch/Books/OrachChayim/From001.lean"]:
            path = ROOT / loc
            with self.subTest(loc=loc), self.assertRaises(ValueError):
                verify({path: "import ShulchanAruch.External.Studies\n" + path.read_text()})
        with self.assertRaisesRegex(ValueError, "outside the edition"):
            check_closure({"Read": ["Edition"], "Edition": ["Commentary"]})
        with self.assertRaisesRegex(ValueError, "Unreachable"):
            check_closure({"Read": [], "Other": []})

    def test_unimported_book_and_new_declaration(self):
        with self.assertRaisesRegex(ValueError, "Unexpected edition modules"):
            verify({BOOKS / "Unexpected.lean": "def answer := true\n"})
        path = ROOT / "ShulchanAruch/Library.lean"
        with self.assertRaisesRegex(ValueError, "Unreviewed"):
            verify({path: path.read_text() + "\ndef attributedRuling := true\n"})

    def test_reject_data_edits_in_proposed_and_untouched_files(self):
        path = BOOKS / "OrachChayim/From001.lean"
        self.assertIn("יתגבר", path.read_text())
        replacement = path.read_text().replace("יתגבר", "יתגבר תמיד", 1)
        with self.assertRaisesRegex(ValueError, "Unreviewed"):
            verify({path: replacement})
        read = Path.read_bytes
        with patch.object(Path, "read_bytes",
                          lambda p: replacement.encode() if p == path else read(p)):
            with self.assertRaisesRegex(ValueError, "Unreviewed"):
                verify({ROOT / "Read.lean": (ROOT / "Read.lean").read_text()})

    def test_manifest_cannot_be_rewritten_by_generator(self):
        with self.assertRaisesRegex(ValueError, "manifest"):
            verify({MANIFEST: ""})
        read = Path.read_bytes
        with patch.object(Path, "read_bytes", lambda p: b"" if p == MANIFEST else read(p)):
            with self.assertRaisesRegex(ValueError, "manifest"):
                verify()

    def test_noncanonical_proposal_paths(self):
        for path in [Path("Read.lean"), BOOKS / ".." / "Books.lean"]:
            with self.subTest(path=path), self.assertRaisesRegex(ValueError, "canonical"):
                verify({path: ""})
