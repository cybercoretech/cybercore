"""Tests for the public book check (tools/check-public-docs.py)."""
import importlib.util
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TOOL = ROOT / "tools" / "check-public-docs.py"


def check(files, tasks=()):
    spec = importlib.util.spec_from_file_location("check_public_docs", TOOL)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    with tempfile.TemporaryDirectory() as folder:
        src = Path(folder)
        for name, text in files.items():
            path = src / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8")
        return module.problems(src, list(tasks))


class CheckPublicDocs(unittest.TestCase):
    def test_a_sound_book_passes(self):
        self.assertEqual([], check({
            "SUMMARY.md": "- [Home](index.md)\n- [App](updater/app/index.md)\n",
            "index.md": "# Home\n[App](updater/app/index.md#app) [Web](https://example.com) [Up](#home)\n",
            "updater/app/index.md": "# App\n[Home](../../index.md)\n",
        }, ["app"]))

    def test_a_link_to_a_missing_page_fails(self):
        found = check({"SUMMARY.md": "- [Home](index.md)\n", "index.md": "[Gone](gone.md)\n"})
        self.assertEqual(["index.md: link to missing page gone.md"], found)

    def test_a_link_to_a_page_left_out_of_the_summary_fails(self):
        found = check({
            "SUMMARY.md": "- [Home](index.md)\n",
            "index.md": "[Install](install.md)\n",
            "install.md": "# Install\n",
        })
        self.assertEqual([
            "index.md: link to unpublished page install.md",
            "install.md: not in SUMMARY.md, so it is never published",
        ], found)

    def test_a_summary_entry_without_a_file_fails(self):
        self.assertEqual(["SUMMARY.md: link to missing page index.md"],
                         check({"SUMMARY.md": "- [Home](index.md)\n"}))

    def test_an_updater_task_without_a_page_fails(self):
        found = check({"SUMMARY.md": "- [Home](index.md)\n", "index.md": "# Home\n"}, ["new-app"])
        self.assertEqual(["new-app: updater task has no page at updater/new-app/index.md"], found)

    def test_a_link_to_a_missing_section_fails(self):
        found = check({
            "SUMMARY.md": "- [Home](index.md)\n- [App](app.md)\n",
            "index.md": "# Home\n[a](#home) [b](#nope) [c](app.md#cli-and-tui) [d](app.md#gone)\n",
            "app.md": "# App\n## CLI and TUI\n",
        })
        self.assertEqual(["index.md: link to missing section #nope",
                          "index.md: link to missing section app.md#gone"], found)

    def test_code_samples_and_links_out_of_the_book_are_ignored(self):
        self.assertEqual([], check({
            "SUMMARY.md": "- [Home](index.md)\n",
            "index.md": "`[a](b.md)`\n\n```md\n[c](d.md)\n```\n\n[Chooser](../theme-chooser.html)\n",
        }))

    def test_the_real_book_passes(self):
        spec = importlib.util.spec_from_file_location("check_public_docs", TOOL)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        self.assertEqual([], module.problems(module.SOURCE, module.updater_tasks()))


if __name__ == "__main__":
    unittest.main()
