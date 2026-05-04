use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct SiteContent {
    pub name: String,
    pub tagline: String,
    pub bio: Vec<String>,
    pub email: Option<String>,
    pub social_links: Vec<SocialLink>,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct SocialLink {
    pub platform: String,
    pub url: String,
    pub label: String,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct CareerEntry {
    pub role: String,
    pub company: String,
    pub period: String,
    pub highlights: Vec<String>,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Project {
    pub id: String,
    pub title: String,
    pub description: String,
    pub long_description: Option<String>,
    pub tech_stack: Vec<String>,
    pub live_url: Option<String>,
    pub repo_url: Option<String>,
    pub featured: bool,
    pub order: u32,
}

#[derive(Debug, Deserialize)]
pub struct CreateProject {
    pub title: String,
    pub description: String,
    pub long_description: Option<String>,
    pub tech_stack: Vec<String>,
    pub live_url: Option<String>,
    pub repo_url: Option<String>,
    pub featured: Option<bool>,
    pub order: Option<u32>,
}

#[derive(Debug, Deserialize)]
pub struct UpdateProject {
    pub title: Option<String>,
    pub description: Option<String>,
    pub long_description: Option<String>,
    pub tech_stack: Option<Vec<String>>,
    pub live_url: Option<String>,
    pub repo_url: Option<String>,
    pub featured: Option<bool>,
    pub order: Option<u32>,
}
