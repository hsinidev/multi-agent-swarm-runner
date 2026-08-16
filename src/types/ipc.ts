export type NodeStatus = 'pending' | 'running' | 'completed' | 'failed' | 'circuit_tripped' | 'skipped';
export type NodeType = 'ingest' | 'agent' | 'tool' | 'gate' | 'reducer';
export type HardwareTier = 'local' | 'cloud';

export interface SwarmNodeDTO {
  id: string;
  name: string;
  node_type: NodeType;
  agent_provider: string;
  model_name: string;
  status: NodeStatus;
  execution_ms: number;
  token_usage: number;
  cost_usd: number;
  pii_redacted: boolean;
  circuit_breaker_tripped: boolean;
  retry_count: number;
  memory_mb: number;
  confidence_score: number;
  output_preview: string;
  inputs: string[];
  outputs: string[];
  x: number;
  y: number;
}

export interface SwarmWorkflowDTO {
  id: string;
  name: string;
  description: string;
  max_concurrency: number;
  timeout_seconds: number;
  nodes: SwarmNodeDTO[];
  total_tokens: number;
  total_cost_usd: number;
  status: 'idle' | 'running' | 'paused' | 'completed' | 'aborted';
}

export interface SwarmTelemetryDTO {
  active_workers: number;
  max_workers: number;
  tokens_per_sec: number;
  burn_rate_usd_hr: number;
  p99_latency_ms: number;
  filter_rejections_count: number;
  total_nodes: number;
  completed_nodes: number;
}

export interface FilterMatrixState {
  search_query: string;
  node_state: NodeStatus[];
  node_types: NodeType[];
  agent_provider: string[];
  hardware_tier: 'all' | 'local' | 'cloud';
  max_latency_ms: number;
  token_ceiling: number;
  cost_threshold: number;
  pii_state: 'all' | 'clean' | 'redacted' | 'flagged';
  json_schema: 'all' | 'valid' | 'coerced' | 'rejected';
  min_confidence: number;
  circuit_breaker: 'all' | 'closed' | 'tripped';
}
