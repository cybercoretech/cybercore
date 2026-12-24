//! Loads themes from a user's config folder next to the built-in ones.
#![cfg(feature = "fs")]

use cybercore::theme::{Appearance, ThemeCatalog, ThemeDocument, ThemeError};
use std::{fs, sync::Mutex};

/// The config folder is chosen by an environment variable, so one test at a time.
static CONFIG: Mutex<()> = Mutex::new(());

fn load_with(themes: &[ThemeDocument]) -> Result<ThemeCatalog, ThemeError> {
    let _guard = CONFIG.lock().unwrap_or_else(|error| error.into_inner());
    let config = std::env::temp_dir().join(format!("cybercore-user-themes-{}", std::process::id()));
    fs::create_dir_all(config.join("themes")).unwrap();
    for theme in themes {
        let path = config.join(format!("themes/{}.json", theme.metadata.id));
        fs::write(path, serde_json::to_vec(theme).unwrap()).unwrap();
    }
    std::env::set_var("CYBERCORE_CONFIG_DIR", &config);
    let catalog = ThemeCatalog::load();
    fs::remove_dir_all(config).unwrap();
    catalog
}

fn builtin(id: &str) -> ThemeDocument {
    let catalog = ThemeCatalog::builtin().unwrap();
    catalog.get(id).unwrap().document.clone()
}

#[test]
fn a_saved_copy_of_a_builtin_theme_does_not_block_the_others() {
    let mut copy = builtin("cybercore-tech");
    copy.metadata.author = "Cybercore".into();
    copy.metadata.wallpapers.clear();
    let mut own = copy.clone();
    own.metadata.id = "my-own-theme".into();

    let catalog = load_with(&[copy, own]).unwrap();

    assert!(catalog.get("cybercore-tech").unwrap().builtin);
    assert!(!catalog.get("my-own-theme").unwrap().builtin);
}

#[test]
fn a_changed_theme_with_a_builtin_id_is_still_reported() {
    let original = builtin("cybercore-tech");
    let mut colours = original.clone();
    colours.palette.bg = "123456".into();
    let mut font = original.clone();
    font.design.font_ui = "Oxanium".into();
    let mut name = original.clone();
    name.metadata.name = "My version".into();
    let mut variant = original.clone();
    variant
        .variants
        .insert(Appearance::Light, original.palette.clone());

    for changed in [colours, font, name, variant] {
        let error = load_with(&[changed]).unwrap_err();
        assert!(matches!(error, ThemeError::DuplicateId(id) if id == "cybercore-tech"));
    }
}
