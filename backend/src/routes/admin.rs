use axum::extract::Path;
use axum::http::{HeaderMap, StatusCode};
use axum::Json;
use uuid::Uuid;

use crate::models::{CreateProject, Project, SiteContent, UpdateProject};
use crate::storage;

fn validate_api_key(headers: &HeaderMap) -> Result<(), (StatusCode, String)> {
    let expected = std::env::var("ADMIN_API_KEY").unwrap_or_default();
    if expected.is_empty() {
        return Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            "ADMIN_API_KEY not configured".to_string(),
        ));
    }

    let provided = headers
        .get("X-API-Key")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");

    if provided != expected {
        return Err((StatusCode::UNAUTHORIZED, "Invalid API key".to_string()));
    }

    Ok(())
}

pub async fn update_content(
    headers: HeaderMap,
    Json(content): Json<SiteContent>,
) -> Result<Json<SiteContent>, (StatusCode, String)> {
    validate_api_key(&headers)?;

    storage::write_site_content(&content).map_err(|e| {
        tracing::error!("Failed to write site content: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;

    Ok(Json(content))
}

pub async fn create_project(
    headers: HeaderMap,
    Json(input): Json<CreateProject>,
) -> Result<(StatusCode, Json<Project>), (StatusCode, String)> {
    validate_api_key(&headers)?;

    let mut projects = storage::read_projects().map_err(|e| {
        tracing::error!("Failed to read projects: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;

    let max_order = projects.iter().map(|p| p.order).max().unwrap_or(0);

    let project = Project {
        id: Uuid::new_v4().to_string(),
        title: input.title,
        description: input.description,
        long_description: input.long_description,
        tech_stack: input.tech_stack,
        live_url: input.live_url,
        repo_url: input.repo_url,
        featured: input.featured.unwrap_or(false),
        order: input.order.unwrap_or(max_order + 1),
    };

    projects.push(project.clone());

    storage::write_projects(&projects).map_err(|e| {
        tracing::error!("Failed to write projects: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;

    Ok((StatusCode::CREATED, Json(project)))
}

pub async fn update_project(
    headers: HeaderMap,
    Path(id): Path<String>,
    Json(input): Json<UpdateProject>,
) -> Result<Json<Project>, (StatusCode, String)> {
    validate_api_key(&headers)?;

    let mut projects = storage::read_projects().map_err(|e| {
        tracing::error!("Failed to read projects: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;

    let project = projects
        .iter_mut()
        .find(|p| p.id == id)
        .ok_or((StatusCode::NOT_FOUND, format!("Project '{id}' not found")))?;

    if let Some(title) = input.title {
        project.title = title;
    }
    if let Some(description) = input.description {
        project.description = description;
    }
    if let Some(long_description) = input.long_description {
        project.long_description = Some(long_description);
    }
    if let Some(tech_stack) = input.tech_stack {
        project.tech_stack = tech_stack;
    }
    if let Some(live_url) = input.live_url {
        project.live_url = Some(live_url);
    }
    if let Some(repo_url) = input.repo_url {
        project.repo_url = Some(repo_url);
    }
    if let Some(featured) = input.featured {
        project.featured = featured;
    }
    if let Some(order) = input.order {
        project.order = order;
    }

    let updated = project.clone();

    storage::write_projects(&projects).map_err(|e| {
        tracing::error!("Failed to write projects: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;

    Ok(Json(updated))
}

pub async fn delete_project(
    headers: HeaderMap,
    Path(id): Path<String>,
) -> Result<StatusCode, (StatusCode, String)> {
    validate_api_key(&headers)?;

    let mut projects = storage::read_projects().map_err(|e| {
        tracing::error!("Failed to read projects: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;

    let len_before = projects.len();
    projects.retain(|p| p.id != id);

    if projects.len() == len_before {
        return Err((StatusCode::NOT_FOUND, format!("Project '{id}' not found")));
    }

    storage::write_projects(&projects).map_err(|e| {
        tracing::error!("Failed to write projects: {e}");
        (StatusCode::INTERNAL_SERVER_ERROR, e)
    })?;

    Ok(StatusCode::NO_CONTENT)
}
