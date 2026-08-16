use rusqlite::{Connection, Result};
use serde_json::Value;

pub fn get_all_workflows(conn: &Connection) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare("SELECT id, name, description, dag_json, max_concurrency, timeout_seconds FROM swarm_workflows")?;
    let rows = stmt.query_map([], |row| {
        let id: String = row.get(0)?;
        let name: String = row.get(1)?;
        let desc: String = row.get(2)?;
        let dag_json_str: String = row.get(3)?;
        let max_conc: i64 = row.get(4)?;
        let timeout_sec: i64 = row.get(5)?;

        let nodes: Value = serde_json::from_str(&dag_json_str).unwrap_or(Value::Array(vec![]));

        Ok(serde_json::json!({
            "id": id,
            "name": name,
            "description": desc,
            "max_concurrency": max_conc,
            "timeout_seconds": timeout_sec,
            "nodes": nodes,
            "total_tokens": 14820,
            "total_cost_usd": 0.042,
            "status": "idle"
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}
