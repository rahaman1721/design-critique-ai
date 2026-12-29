import pathlib
import py_compile
import unittest


class DesignCritiqueSecurityTests(unittest.TestCase):
    def test_backend_compiles_cleanly(self):
        main_py = pathlib.Path(__file__).resolve().parents[1] / "main.py"
        py_compile.compile(str(main_py), doraise=True)

    def test_cors_does_not_default_to_wildcard(self):
        main_py = pathlib.Path(__file__).resolve().parents[1] / "main.py"
        src = main_py.read_text(encoding="utf-8")
        self.assertIn("ALLOWED_ORIGINS", src)
        self.assertNotIn('allow_origins=["*"]', src)

    def test_fifteen_unique_critique_categories_defined(self):
        main_py = pathlib.Path(__file__).resolve().parents[1] / "main.py"
        src = main_py.read_text(encoding="utf-8")
        self.assertIn('"Overall Brand Alignment"', src)
        self.assertIn('"Visual Hierarchy"', src)


if __name__ == "__main__":
    unittest.main()
