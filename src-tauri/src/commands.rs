use crate::db::DatabaseState;
use serde::{Deserialize, Serialize};
use tauri::State;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExecuteSwarmPayload {
    pub workflow_id: String,
    pub initial_input: String,
    pub max_concurrency: usize,
}

#[tauri::command]
pub async fn list_swarm_workflows(db: State<'_, DatabaseState>) -> Result<Vec<serde_json::Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_all_workflows(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn start_swarm_execution(
    _payload: ExecuteSwarmPayload,
    _db: State<'_, DatabaseState>,
) -> Result<bool, String> {
    // Return true to simulate execution confirmation
    Ok(true)
}

#[tauri::command]
pub async fn export_swarm_dossier(
    workflow_id: String,
    format: String,
) -> Result<String, String> {
    Ok(format!("Dossier for {} in format {}", workflow_id, format))
}
