import { SwarmWorkflowDTO, SwarmTelemetryDTO } from '../types/ipc';

// Detect if running inside native Tauri v2 shell
export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

// Initial Seed Workflows
export const DEFAULT_SWARM_WORKFLOWS: SwarmWorkflowDTO[] = [
  {
    id: 'wf-enterprise-intelligence',
    name: 'Enterprise Market Intelligence Swarm',
    description: 'High-throughput 6-node DAG scraping competitor SEC 10-K filings, normalizing financial tables, sanitizing PII, and generating executive sentiment SWOT reports.',
    max_concurrency: 8,
    timeout_seconds: 300,
    total_tokens: 14820,
    total_cost_usd: 0.042,
    status: 'idle',
    nodes: [
      {
        id: 'node-01',
        name: 'SEC EDGAR Ingestion Gate',
        node_type: 'ingest',
        agent_provider: 'Rust Tokio Async',
        model_name: 'Raw Stream Buffer',
        status: 'completed',
        execution_ms: 18,
        token_usage: 0,
        cost_usd: 0.0,
        pii_redacted: false,
        circuit_breaker_tripped: false,
        retry_count: 0,
        memory_mb: 4.2,
        confidence_score: 1.0,
        output_preview: '{"status": "200_OK", "filing_id": "0001018724-26-000004", "tables_found": 14}',
        inputs: [],
        outputs: ['node-02', 'node-03'],
        x: 80,
        y: 180,
      },
      {
        id: 'node-02',
        name: 'Financial Table Parser & Normalizer',
        node_type: 'tool',
        agent_provider: 'SIMD Polars Core',
        model_name: 'FastParquet v2.1',
        status: 'completed',
        execution_ms: 34,
        token_usage: 0,
        cost_usd: 0.0,
        pii_redacted: false,
        circuit_breaker_tripped: false,
        retry_count: 0,
        memory_mb: 18.5,
        confidence_score: 0.98,
        output_preview: '[{"metric": "Q2_Revenue", "value": 142500000, "growth_yoy": "+28.4%"}, {"metric": "Operating_Margin", "value": 0.32}]',
        inputs: ['node-01'],
        outputs: ['node-04'],
        x: 320,
        y: 80,
      },
      {
        id: 'node-03',
        name: 'Presidio PII Masking & Regex Gate',
        node_type: 'gate',
        agent_provider: 'Rust FastRegex',
        model_name: 'Strict Redaction v3',
        status: 'completed',
        execution_ms: 8,
        token_usage: 0,
        cost_usd: 0.0,
        pii_redacted: true,
        circuit_breaker_tripped: false,
        retry_count: 0,
        memory_mb: 6.1,
        confidence_score: 1.0,
        output_preview: '{"redacted_fields": 4, "ssn_scrubbed": 0, "emails_masked": 4, "clean": true}',
        inputs: ['node-01'],
        outputs: ['node-04'],
        x: 320,
        y: 280,
      },
      {
        id: 'node-04',
        name: 'Autonomous SWOT Risk Analyst',
        node_type: 'agent',
        agent_provider: 'Local Ollama Core',
        model_name: 'deepseek-r1:14b-q4',
        status: 'running',
        execution_ms: 1420,
        token_usage: 4820,
        cost_usd: 0.0,
        pii_redacted: true,
        circuit_breaker_tripped: false,
        retry_count: 0,
        memory_mb: 84.0,
        confidence_score: 0.94,
        output_preview: '### Strengths & Opportunities:\n- 28.4% YoY Cloud Infrastructure margin expansion.\n- Zero short-term debt maturity risk through 2029.\n- Competitive moat in low-latency inferencing.',
        inputs: ['node-02', 'node-03'],
        outputs: ['node-05'],
        x: 580,
        y: 180,
      },
      {
        id: 'node-05',
        name: 'Executive Synthesis & Vault Reducer',
        node_type: 'reducer',
        agent_provider: 'Google Gemini Pro',
        model_name: 'gemini-1.5-pro',
        status: 'pending',
        execution_ms: 0,
        token_usage: 0,
        cost_usd: 0.0,
        pii_redacted: true,
        circuit_breaker_tripped: false,
        retry_count: 0,
        memory_mb: 0.0,
        confidence_score: 0.0,
        output_preview: 'Awaiting upstream DAG node completion...',
        inputs: ['node-04'],
        outputs: [],
        x: 840,
        y: 180,
      }
    ]
  },
  {
    id: 'wf-autonomous-seo-factory',
    name: 'Multi-Modal Programmatic SEO Swarm',
    description: 'Autonomous multi-stage content graph: keyword intent expansion, competitive SERP scraping, schema markup generation, and markdown compilation.',
    max_concurrency: 12,
    timeout_seconds: 450,
    total_tokens: 38400,
    total_cost_usd: 0.098,
    status: 'idle',
    nodes: [
      {
        id: 'seo-01',
        name: 'SERP Keyword & Intent Ingest',
        node_type: 'ingest',
        agent_provider: 'Rust Tokio Async',
        model_name: 'HTTP Stream Pool',
        status: 'completed',
        execution_ms: 24,
        token_usage: 0,
        cost_usd: 0.0,
        pii_redacted: false,
        circuit_breaker_tripped: false,
        retry_count: 0,
        memory_mb: 8.0,
        confidence_score: 1.0,
        output_preview: '{"seed_keyword": "offline tauri v2 architecture", "search_volume": 14800}',
        inputs: [],
        outputs: ['seo-02'],
        x: 100,
        y: 200,
      },
      {
        id: 'seo-02',
        name: 'Competitor Gap & Outline Agent',
        node_type: 'agent',
        agent_provider: 'OpenAI GPT-4o',
        model_name: 'gpt-4o',
        status: 'completed',
        execution_ms: 2100,
        token_usage: 8400,
        cost_usd: 0.042,
        pii_redacted: false,
        circuit_breaker_tripped: false,
        retry_count: 0,
        memory_mb: 42.0,
        confidence_score: 0.96,
        output_preview: 'Generated 14-section comprehensive H2/H3 outline with code benchmarks.',
        inputs: ['seo-01'],
        outputs: ['seo-03'],
        x: 400,
        y: 200,
      },
      {
        id: 'seo-03',
        name: 'JSON-LD Schema & Markdown Reducer',
        node_type: 'reducer',
        agent_provider: 'Local Ollama Core',
        model_name: 'llama3.2:latest',
        status: 'completed',
        execution_ms: 1650,
        token_usage: 4200,
        cost_usd: 0.0,
        pii_redacted: false,
        circuit_breaker_tripped: false,
        retry_count: 0,
        memory_mb: 60.0,
        confidence_score: 0.99,
        output_preview: 'Compiled 2,400 word technical article with valid Article + TechArticle JSON-LD schema.',
        inputs: ['seo-02'],
        outputs: [],
        x: 750,
        y: 200,
      }
    ]
  }
];

export const INITIAL_TELEMETRY: SwarmTelemetryDTO = {
  active_workers: 16,
  max_workers: 16,
  tokens_per_sec: 4280,
  burn_rate_usd_hr: 0.14,
  p99_latency_ms: 42,
  filter_rejections_count: 3,
  total_nodes: 5,
  completed_nodes: 3,
};

export async function fetchSwarmWorkflows(): Promise<SwarmWorkflowDTO[]> {
  if (isTauriEnvironment()) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<SwarmWorkflowDTO[]>('list_swarm_workflows');
    } catch (e) {
      console.warn('Native IPC call failed, fallback to local preset state', e);
    }
  }
  return DEFAULT_SWARM_WORKFLOWS;
}

export async function executeSwarmDAG(workflowId: string): Promise<boolean> {
  if (isTauriEnvironment()) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<boolean>('start_swarm_execution', {
        payload: {
          workflow_id: workflowId,
          initial_input: 'Trigger autonomous swarm DAG run',
          max_concurrency: 8,
        }
      });
    } catch (e) {
      console.warn('Native execute failed', e);
    }
  }
  return true;
}
