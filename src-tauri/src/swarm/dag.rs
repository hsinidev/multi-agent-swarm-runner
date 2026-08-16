use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SwarmNodeModel {
    pub id: String,
    pub name: String,
    pub node_type: String,
    pub agent_provider: String,
    pub model_name: String,
    pub status: String,
    pub execution_ms: u64,
    pub token_usage: u32,
    pub cost_usd: f64,
    pub pii_redacted: bool,
    pub circuit_breaker_tripped: bool,
    pub retry_count: u32,
    pub memory_mb: f64,
    pub confidence_score: f64,
    pub output_preview: String,
    pub inputs: Vec<String>,
    pub outputs: Vec<String>,
    pub x: f64,
    pub y: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SwarmExecutionPlan {
    pub workflow_id: String,
    pub total_nodes: usize,
    pub execution_order: Vec<String>,
}
