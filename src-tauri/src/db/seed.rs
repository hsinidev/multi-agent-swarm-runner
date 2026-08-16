use rusqlite::{Connection, Result};

pub fn seed_initial_workflows(conn: &Connection) -> Result<()> {
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM swarm_workflows", [], |row| row.get(0))?;
    if count > 0 {
        return Ok(());
    }

    let intel_dag = r#"[
        {"id":"node-01","name":"SEC EDGAR Ingestion Gate","node_type":"ingest","agent_provider":"Rust Tokio Async","model_name":"Raw Stream Buffer","status":"completed","execution_ms":18,"token_usage":0,"cost_usd":0.0,"pii_redacted":false,"circuit_breaker_tripped":false,"retry_count":0,"memory_mb":4.2,"confidence_score":1.0,"output_preview":"{\"status\": \"200_OK\", \"filing_id\": \"0001018724-26-000004\"}","inputs":[],"outputs":["node-02","node-03"],"x":80,"y":180},
        {"id":"node-02","name":"Financial Table Parser & Normalizer","node_type":"tool","agent_provider":"SIMD Polars Core","model_name":"FastParquet v2.1","status":"completed","execution_ms":34,"token_usage":0,"cost_usd":0.0,"pii_redacted":false,"circuit_breaker_tripped":false,"retry_count":0,"memory_mb":18.5,"confidence_score":0.98,"output_preview":"[{\"metric\": \"Q2_Revenue\", \"value\": 142500000}]","inputs":["node-01"],"outputs":["node-04"],"x":320,"y":80},
        {"id":"node-03","name":"Presidio PII Masking & Regex Gate","node_type":"gate","agent_provider":"Rust FastRegex","model_name":"Strict Redaction v3","status":"completed","execution_ms":8,"token_usage":0,"cost_usd":0.0,"pii_redacted":true,"circuit_breaker_tripped":false,"retry_count":0,"memory_mb":6.1,"confidence_score":1.0,"output_preview":"{\"redacted_fields\": 4, \"clean\": true}","inputs":["node-01"],"outputs":["node-04"],"x":320,"y":280},
        {"id":"node-04","name":"Autonomous SWOT Risk Analyst","node_type":"agent","agent_provider":"Local Ollama Core","model_name":"deepseek-r1:14b-q4","status":"running","execution_ms":1420,"token_usage":4820,"cost_usd":0.0,"pii_redacted":true,"circuit_breaker_tripped":false,"retry_count":0,"memory_mb":84.0,"confidence_score":0.94,"output_preview":"Strengths: 28.4% YoY Margin expansion. Opportunities: low-latency edge inference.","inputs":["node-02","node-03"],"outputs":["node-05"],"x":580,"y":180},
        {"id":"node-05","name":"Executive Synthesis & Vault Reducer","node_type":"reducer","agent_provider":"Google Gemini Pro","model_name":"gemini-1.5-pro","status":"pending","execution_ms":0,"token_usage":0,"cost_usd":0.0,"pii_redacted":true,"circuit_breaker_tripped":false,"retry_count":0,"memory_mb":0.0,"confidence_score":0.0,"output_preview":"Awaiting upstream DAG node completion...","inputs":["node-04"],"outputs":[],"x":840,"y":180}
    ]"#;

    conn.execute(
        "INSERT INTO swarm_workflows (id, name, description, dag_json, max_concurrency, timeout_seconds) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        (
            "wf-enterprise-intelligence",
            "Enterprise Market Intelligence Swarm",
            "High-throughput 6-node DAG scraping competitor SEC 10-K filings, normalizing financial tables, sanitizing PII, and generating executive sentiment SWOT reports.",
            intel_dag,
            8,
            300,
        ),
    )?;

    Ok(())
}
