//! Finds the cybercore checkout that holds the project list.

use cybercore_updater::locate_root;
use std::{fs, path::PathBuf};

/// Makes `chosen`, `current` and `built` checkouts, plus an empty folder.
fn folders(name: &str) -> PathBuf {
    let root = std::env::temp_dir().join(format!("updater-root-{name}-{}", std::process::id()));
    for checkout in ["chosen", "current", "built"] {
        fs::create_dir_all(root.join(checkout).join("tools")).unwrap();
        fs::create_dir_all(root.join(checkout).join("crates/deep")).unwrap();
        fs::write(
            root.join(checkout).join("tools/cybercore-consumers.json"),
            "{}",
        )
        .unwrap();
    }
    fs::create_dir_all(root.join("empty")).unwrap();
    root
}

#[test]
fn the_chosen_folder_wins() {
    let root = folders("chosen");
    let found = locate_root(
        Some(root.join("chosen")),
        &root.join("current"),
        &root.join("built"),
    );
    assert_eq!(found.ok(), Some(root.join("chosen")));
    fs::remove_dir_all(root).unwrap();
}

#[test]
fn a_wrong_chosen_folder_is_an_error_instead_of_using_another() {
    let root = folders("wrong");
    let error = locate_root(
        Some(root.join("empty")),
        &root.join("current"),
        &root.join("built"),
    )
    .unwrap_err()
    .to_string();
    assert!(error.contains("CYBERCORE_ROOT"), "{error}");
    assert!(error.contains("empty"), "{error}");
    fs::remove_dir_all(root).unwrap();
}

#[test]
fn finds_the_checkout_around_the_current_folder() {
    let root = folders("current");
    let found = locate_root(None, &root.join("current/crates/deep"), &root.join("built"));
    assert_eq!(found.ok(), Some(root.join("current")));
    fs::remove_dir_all(root).unwrap();
}

#[test]
fn falls_back_to_the_checkout_it_was_built_from() {
    let root = folders("built");
    let found = locate_root(None, &root.join("empty"), &root.join("built"));
    assert_eq!(found.ok(), Some(root.join("built")));
    fs::remove_dir_all(root).unwrap();
}

#[test]
fn explains_what_to_do_when_there_is_no_checkout() {
    let root = folders("none");
    let error = locate_root(None, &root.join("empty"), &root.join("gone"))
        .unwrap_err()
        .to_string();
    assert!(error.contains("CYBERCORE_ROOT"), "{error}");
    fs::remove_dir_all(root).unwrap();
}
