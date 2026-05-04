use axum::routing::{get, post, put};
use axum::Router;
use std::net::SocketAddr;
use tower_http::cors::{Any, CorsLayer};
use tower_http::services::{ServeDir, ServeFile};

mod models;
mod routes;
mod storage;

#[tokio::main]
async fn main() {
    dotenvy::dotenv().ok();
    tracing_subscriber::fmt::init();

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let api_routes = Router::new()
        .route("/api/content", get(routes::api::get_content))
        .route("/api/projects", get(routes::api::get_projects))
        .route("/api/career", get(routes::api::get_career));

    let admin_routes = Router::new()
        .route("/api/admin/content", put(routes::admin::update_content))
        .route("/api/admin/projects", post(routes::admin::create_project))
        .route(
            "/api/admin/projects/{id}",
            put(routes::admin::update_project).delete(routes::admin::delete_project),
        );

    let spa = ServeDir::new("static").not_found_service(ServeFile::new("static/index.html"));

    let app = Router::new()
        .merge(api_routes)
        .merge(admin_routes)
        .layer(cors)
        .fallback_service(spa);

    let addr = SocketAddr::from(([0, 0, 0, 0], 3000));
    tracing::info!("Server running on http://{}", addr);

    let listener = tokio::net::TcpListener::bind(addr).await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
