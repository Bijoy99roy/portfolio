use axum::http::StatusCode;
use axum::Json;

use crate::models::{CareerEntry, Project, SiteContent};
use crate::storage;

pub async fn get_content() -> Result<Json<SiteContent>, (StatusCode, String)> {
    let content = storage::read_site_content().map_err(|e| {
        tracing::error!("Failed to load site content: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;
    Ok(Json(content))
}

pub async fn get_projects() -> Result<Json<Vec<Project>>, (StatusCode, String)> {
    let mut projects = storage::read_projects().map_err(|e| {
        tracing::error!("Failed to load projects: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;
    projects.sort_by_key(|p| p.order);
    Ok(Json(projects))
}

pub async fn get_career() -> Result<Json<Vec<CareerEntry>>, (StatusCode, String)> {
    let career = storage::read_career().map_err(|e| {
        tracing::error!("Failed to load career: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;
    Ok(Json(career))
}
