"""Dependency pin and category uniqueness integrity tests for Design Critique AI."""
import ast
from pathlib import Path
import unittest

BACKEND_DIR = Path(__file__).resolve().parent.parent


class TestRequirementsAndCategories(unittest.TestCase):
    def test_security_sensitive_dependencies_pinned(self):
        reqs = (BACKEND_DIR / "requirements.txt").read_text(encoding="utf-8")
        self.assertIn("starlette==1.10.0", reqs)
        self.assertIn("Pillow>=13.0.0", reqs)

    def test_critique_categories_are_unique(self):
        src = (BACKEND_DIR / "main.py").read_text(encoding="utf-8")
        tree = ast.parse(src)
        categories = None
        for node in tree.body:
            if isinstance(node, ast.Assign):
                for target in node.targets:
                    if isinstance(target, ast.Name) and target.id == "CATEGORIES":
                        categories = ast.literal_eval(node.value)
        self.assertIsNotNone(categories)
        self.assertEqual(len(categories), len(set(categories)))


if __name__ == "__main__":
    unittest.main()
