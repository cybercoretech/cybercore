"""Applies an update to small real projects (tools/cybercore-update.py)."""
import contextlib
import importlib.util
import io
import subprocess
import tempfile
import unittest
from pathlib import Path

TOOL = Path(__file__).resolve().parents[1] / "cybercore-update.py"


def load():
    spec = importlib.util.spec_from_file_location("cybercore_update", TOOL)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def apply(name, dependency, main):
    """Builds and installs a project whose task asks for `cybercore/status`."""
    with tempfile.TemporaryDirectory() as folder:
        root = Path(folder)
        app, core = root / "app", root / "cybercore"
        for project in (app, core):
            (project / "src").mkdir(parents=True)
        (core / "Cargo.toml").write_text(
            '[package]\nname = "cybercore"\nversion = "0.0.0"\nedition = "2021"\n'
            "[features]\nstatus = []\n[workspace]\n")
        (core / "src/lib.rs").write_text('#[cfg(feature = "status")]\npub fn status() {}\n')
        (app / "Cargo.toml").write_text(
            f'[package]\nname = "{name}"\nversion = "0.0.0"\nedition = "2021"\n'
            f'repository = "https://github.com/cybercoretech/{name}"\n'
            f"[dependencies]\n{dependency}\n[workspace]\n")
        (app / "src/main.rs").write_text(main)
        (app / ".gitignore").write_text("/target\n")
        git = ["git", "-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false"]
        for command in (["cargo", "generate-lockfile", "--offline"], [*git, "init", "-q"],
                        [*git, "add", "."], [*git, "commit", "-q", "-m", "fixture"]):
            subprocess.run(command, cwd=app, check=True, capture_output=True)
        installed = root / "bin" / name
        with contextlib.redirect_stdout(io.StringIO()):
            result = load().process_consumer({
                "name": name, "source": str(app), "package": name, "binary": name,
                "install": str(installed), "features": ["cybercore/status"],
                "allowed_dirty": ["Cargo.lock"],
            }, True)
        return result, installed.is_file()


class ApplyUpdate(unittest.TestCase):
    def test_a_project_that_only_mentions_cybercore_in_its_address(self):
        self.assertEqual(("updated", True), apply("updater-py-plain", "", "fn main() {}\n"))

    def test_a_project_that_depends_on_cybercore_gets_its_features(self):
        self.assertEqual(("updated", True), apply(
            "updater-py-dependent", 'cybercore = { path = "../cybercore" }',
            "fn main() { cybercore::status() }\n"))


if __name__ == "__main__":
    unittest.main()
