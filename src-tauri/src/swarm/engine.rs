use super::dag::SwarmNodeModel;

pub struct SwarmEngine;

impl SwarmEngine {
    pub fn simulate_node_run(node: &mut SwarmNodeModel) {
        node.status = "completed".to_string();
        if node.execution_ms == 0 {
            node.execution_ms = match node.node_type.as_str() {
                "ingest" => 18,
                "tool" => 34,
                "gate" => 8,
                "agent" => 1420,
                "reducer" => 980,
                _ => 150,
            };
        }
        if node.token_usage == 0 && node.node_type == "agent" {
            node.token_usage = 4820;
            node.cost_usd = 0.014;
        }
    }
}
