pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS swarm_workflows (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    dag_json TEXT NOT NULL,
    max_concurrency INTEGER DEFAULT 8,
    timeout_seconds INTEGER DEFAULT 300,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS swarm_executions (
    id TEXT PRIMARY KEY,
    workflow_id TEXT NOT NULL REFERENCES swarm_workflows(id) ON DELETE CASCADE,
    status TEXT CHECK(status IN ('pending', 'running', 'completed', 'failed', 'aborted')) NOT NULL,
    total_tokens INTEGER DEFAULT 0,
    total_cost_usd REAL DEFAULT 0.0,
    elapsed_ms INTEGER DEFAULT 0,
    started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME
);

CREATE TABLE IF NOT EXISTS agent_node_runs (
    id TEXT PRIMARY KEY,
    execution_id TEXT NOT NULL REFERENCES swarm_executions(id) ON DELETE CASCADE,
    node_name TEXT NOT NULL,
    agent_provider TEXT NOT NULL,
    input_payload TEXT NOT NULL,
    output_payload TEXT,
    status TEXT CHECK(status IN ('pending', 'running', 'completed', 'failed', 'circuit_tripped')) NOT NULL,
    execution_ms INTEGER DEFAULT 0,
    token_usage INTEGER DEFAULT 0,
    cost_usd REAL DEFAULT 0.0,
    pii_redacted INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_exec_workflow ON swarm_executions(workflow_id, status);
CREATE INDEX IF NOT EXISTS idx_node_runs_exec ON agent_node_runs(execution_id, status);
"#;
