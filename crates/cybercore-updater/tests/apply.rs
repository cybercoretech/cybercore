//! Applies an update to small real projects, with and without a cybercore dependency.

use cybercore_updater::{Engine, Manifest, TaskStatus};
use std::{fs, path::Path, path::PathBuf, process::Command};

fn write(path: PathBuf, text: &str) {
    fs::create_dir_all(path.parent().unwrap()).unwrap();
    fs::write(path, text).unwrap();
}

fn git(folder: &Path, args: &[&str]) {
    let status = Command::new("git")
        .current_dir(folder)
        .args(["-c", "user.name=Test", "-c", "user.email=test@example.com"])
        .args(["-c", "commit.gpgsign=false"])
        .args(args)
        .status()
        .unwrap();
    assert!(status.success(), "git {args:?}");
}

/// Builds and installs a project whose task asks for `cybercore/status`.
fn apply(name: &str, dependency: &str, main: &str) -> (TaskStatus, bool) {
    let root = std::env::temp_dir().join(format!("{name}-{}", std::process::id()));
    write(
        root.join("cybercore/Cargo.toml"),
        "[package]\nname = \"cybercore\"\nversion = \"0.0.0\"\nedition = \"2021\"\n[features]\nstatus = []\n[workspace]\n",
    );
    write(
        root.join("cybercore/src/lib.rs"),
        "#[cfg(feature = \"status\")]\npub fn status() {}\n",
    );
    let app = root.join("app");
    write(
        app.join("Cargo.toml"),
        &format!(
            "[package]\nname = \"{name}\"\nversion = \"0.0.0\"\nedition = \"2021\"\n\
             repository = \"https://github.com/cybercoretech/{name}\"\n\
             [dependencies]\n{dependency}\n[workspace]\n"
        ),
    );
    write(app.join("src/main.rs"), main);
    write(app.join(".gitignore"), "/target\n");
    let lock = Command::new("cargo")
        .current_dir(&app)
        .args(["generate-lockfile", "--offline"])
        .status()
        .unwrap();
    assert!(lock.success());
    git(&app, &["init", "-q"]);
    git(&app, &["add", "."]);
    git(&app, &["commit", "-q", "-m", "fixture"]);

    let installed = root.join("bin").join(name);
    let manifest: Manifest = serde_json::from_value(serde_json::json!({
        "consumers": [{
            "name": name, "source": app, "package": name, "binary": name,
            "install": installed, "features": ["cybercore/status"],
            "allowed_dirty": ["Cargo.lock"]
        }],
        "syncs": []
    }))
    .unwrap();
    let results = Engine::new(manifest, &root).run(&[], true, |_| {});
    let outcome = (results[0].1, installed.is_file());
    fs::remove_dir_all(&root).unwrap();
    outcome
}

#[test]
fn updates_a_project_that_only_mentions_cybercore_in_its_address() {
    let (status, installed) = apply("updater-fixture-plain", "", "fn main() {}\n");
    assert_eq!(status, TaskStatus::Succeeded);
    assert!(installed);
}

#[test]
fn turns_on_cybercore_features_for_a_project_that_depends_on_it() {
    let (status, installed) = apply(
        "updater-fixture-dependent",
        "cybercore = { path = \"../cybercore\" }",
        "fn main() { cybercore::status() }\n",
    );
    assert_eq!(status, TaskStatus::Succeeded);
    assert!(installed);
}
