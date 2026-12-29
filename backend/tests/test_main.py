"""Structural and security configuration tests for Design Critique AI backend."""
import ast
from pathlib import Path
import unittest

BACKEND_DIR = Path(__file__).resolve().parent.parent
MAIN_PY = BACKEND_DIR / "main.py"


class TestBackendConfig(unittest.TestCase):
    def setUp(self):
        self.source = MAIN_PY.read_text(encoding="utf-8")
        self.tree = ast.parse(self.source)

    def _get_list_literal(self, target_name: str) -> list[str]:
        for node in self.tree.body:
            if isinstance(node, ast.Assign):
                for t in node.targets:
                    if isinstance(t, ast.Name) and t.id == target_name:
                        return ast.literal_eval(node.value)
        self.fail(f"{target_name} assignment not found in main.py")

    def test_fifteen_critique_categories_defined(self):
        categories = self._get_list_literal("CATEGORIES")
        self.assertEqual(len(categories), 15)
        self.assertIn("Accessibility (WCAG)", categories)

    def test_default_cors_has_no_wildcard(self):
        origins = self._get_list_literal("DEFAULT_ALLOWED_ORIGINS")
        self.assertNotIn("*", origins)
        self.assertTrue(all(o.startswith("http") for o in origins))

    def test_required_routes_declared(self):
        for route in ("/", "/api/config", "/api/settings/key", "/api/critique/stream"):
            self.assertIn(f'"{route}"', self.source)

    def test_env_example_present_and_unpopulated(self):
        env_example = BACKEND_DIR / ".env.example"
        self.assertTrue(env_example.exists())
        content = env_example.read_text(encoding="utf-8")
        self.assertNotIn("AIza", content)


if __name__ == "__main__":
    unittest.main()
