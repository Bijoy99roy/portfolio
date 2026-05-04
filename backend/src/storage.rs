use std::fs;
use std::path::Path;

use crate::models::{CareerEntry, Project, SiteContent};

const SITE_PATH: &str = "content/site.json";
const PROJECTS_PATH: &str = "content/projects.json";
const CAREER_PATH: &str = "content/career.json";

pub fn read_site_content() -> Result<SiteContent, String> {
    let data = fs::read_to_string(SITE_PATH).map_err(|e| format!("Failed to read site.json: {e}"))?;
    serde_json::from_str(&data).map_err(|e| format!("Failed to parse site.json: {e}"))
}

pub fn write_site_content(content: &SiteContent) -> Result<(), String> {
    let data =
        serde_json::to_string_pretty(content).map_err(|e| format!("Failed to serialize: {e}"))?;
    ensure_parent(SITE_PATH);
    fs::write(SITE_PATH, data).map_err(|e| format!("Failed to write site.json: {e}"))
}

pub fn read_projects() -> Result<Vec<Project>, String> {
    let data =
        fs::read_to_string(PROJECTS_PATH).map_err(|e| format!("Failed to read projects.json: {e}"))?;
    serde_json::from_str(&data).map_err(|e| format!("Failed to parse projects.json: {e}"))
}

pub fn write_projects(projects: &[Project]) -> Result<(), String> {
    let data =
        serde_json::to_string_pretty(projects).map_err(|e| format!("Failed to serialize: {e}"))?;
    ensure_parent(PROJECTS_PATH);
    fs::write(PROJECTS_PATH, data).map_err(|e| format!("Failed to write projects.json: {e}"))
}

pub fn read_career() -> Result<Vec<CareerEntry>, String> {
    let data =
        fs::read_to_string(CAREER_PATH).map_err(|e| format!("Failed to read career.json: {e}"))?;
    serde_json::from_str(&data).map_err(|e| format!("Failed to parse career.json: {e}"))
}

fn ensure_parent(path: &str) {
    if let Some(parent) = Path::new(path).parent() {
        let _ = fs::create_dir_all(parent);
    }
}
