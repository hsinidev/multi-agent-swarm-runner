# Multi-Agent Swarm DAG Execution Runner (`06-multi-agent-swarm-runner`)

**Application ID**: `06`  
**Domain**: Distributed Autonomous Multi-Agent Swarms, High-Throughput DAG Execution, Advanced Filtering Pipelines & Task Routing  
**Architecture**: Tauri v2 (Rust Tokio Engine + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS + Virtualized Node Canvas)  
**Lead Architect**: **HSINI MOHAMED** ([https://hsini.dev](https://hsini.dev))

---

## 🎨 1. Unique Visual Identity & High-Density Workstation Design System

### Theme: "Cyber Matrix Swarm (High-Throughput Neural Cockpit)"
Designed for extreme operational density, featuring real-time telemetry sparklines, multi-pane split debugging, animated cyan/emerald data signal streams, and zero-latency dark obsidian glass surfaces.

```
+---------------------------------------------------------------------------------------------------------+
| [⚡ SWARM COMMAND] Multi-Agent DAG Runner | Active Workers: 16/16 | 4,280 tok/s | Cost: $0.14/hr | p99: 42ms|
+------------------------------------+--------------------------------------------------------------------+
| [🔍 15-POINT FILTER MATRIX]        | [🕸️ INTERACTIVE VIRTUALIZED DAG CANVAS]                            |
| ---------------------------------- | ------------------------------------------------------------------ |
| Node Type: [LLM] [Tool] [Gate]     |   [ Ingestion Gate ] ===(json)===> [ Query Planner Agent ]         |
| Status: [Running] [Completed]      |          ||                                  ||                    |
| Execution Tier: [Local] [Cloud]    |          ||                                  \/                    |
| Latency: [< 50ms] [< 200ms]        |          \/                        [ Deep Research Swarm (x4) ]    |
|                                    |   [ PII Sanitizer ]                          ||                    |
| [📋 ACTIVE AGENT SWARM NODES]      |          ||                                  \/                    |
| 1. #AG-01 Market Analyst (Running) |          ============================> [ Synthesis Reducer ]        |
| 2. #AG-02 Web Scraper Worker (Done)|                                                 ||                    |
| 3. #AG-03 PII Sanitizer Gate (Done)|                                                 \/                    |
| 4. #AG-04 Synthesis Reducer (Idle) |                                     [ Final Dossier Vault ]        |
+------------------------------------+--------------------------------------------------------------------+
| [HSINI MOHAMED] Lead Architect • https://hsini.dev • System Status: 100% Offline Standalone Operational |
+---------------------------------------------------------------------------------------------------------+
```

### Color Palette Tokens
- **Background Base (`bg-base`)**: `#030305` (Deep Quantum Black)
- **Surface Canvas (`surface-canvas`)**: `#07080f` (Dynamic Node Graph Canvas with Sub-Pixel Grid)
- **Surface Node (`surface-node`)**: `#0e101b` (High-Density Glassmorphic Node Surface)
- **Accent Cyan (`accent-cyan`)**: `#00f2fe` (High-Throughput Data Signal Flow)
- **Accent Lime (`accent-lime`)**: `#10b981` (Zero-Latency Verified Node Glow)
- **Accent Purple (`accent-purple`)**: `#8b5cf6` (AI Model Token & Embedding Highlight)
- **Accent Rose (`accent-rose`)**: `#f43f5e` (Circuit Breaker Tripped / Node Deadlock Alert)
- **Border Cyber (`border-cyber`)**: `#1e293b` (Subtle 1px Carbon Matrix Border)
- **Text Primary (`text-primary`)**: `#f8fafc` (Ultra-High Contrast Off-White)
- **Text Muted (`text-secondary`)**: `#94a3b8` (Muted Tech Slate)

---

## 💼 2. Enterprise Problem & Autonomous Solution Architecture

### The Problem
Enterprise multi-agent workflows fail in production due to lack of strict control over token costs, unstructured LLM hallucinations entering downstream execution steps, unhandled deadlocks in complex cyclic dependency graphs, and absence of fine-grained data sanitization between agent transitions.

### The Solution Architecture
A high-performance desktop workstation runner leveraging Rust's `petgraph` with custom SIMD-optimized graph traversal, `tokio`-based bounded worker pools, and an enterprise 15-Point Filter Pipeline that intercepts, validates, sanitizes, and checkpoints every inter-agent payload.

```mermaid
graph TD
    A["Swarm Trigger & Input Payload"] --> B["Global Ingestion Filter (PII & Schema Guard)"]
    B --> C["Rust Petgraph Topological Router"]
    C -->|"Concurrent Dispatch"| D1["Agent Node A (Local Ollama DeepSeek)"]
    C -->|"Concurrent Dispatch"| D2["Agent Node B (Cloud Gemini/GPT-4o)"]
    D1 & D2 --> E["15-Point Inter-Node Filter Matrix (Semantic, Cost, Guard)"]
    E -->|"Passed Payloads"| F["Fan-In Aggregator & Synthesis Reducer"]
    E -->|"Dropped/Failed Payloads"| G["Dead-Letter Queue & Fallback Handler"]
    F --> H["Final Output Artifact Vault"]
```

---

## 🎛️ 3. 15-Point Granular Filter & Control Matrix Engine

| # | Filter Dimension | Type | Range / Options | Description |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Node Execution State** | Multi-Select | `Pending`, `Running`, `Completed`, `Failed`, `Skipped` | Filter nodes by active topological execution lifecycle state. |
| **02** | **Agent Provider / Model** | Checkbox Group | `Gemini 1.5 Pro`, `GPT-4o`, `Claude 3.5`, `Ollama DeepSeek` | Filters by underlying LLM inference provider. |
| **03** | **Hardware Execution Tier** | Toggle | `Local CPU/GPU (Offline)`, `Cloud API Gateway` | Segregates private local tasks from remote API dispatches. |
| **04** | **Step Latency Range** | Number Slider | `0 ms` to `10,000 ms` | Highlights bottleneck nodes exceeding target SLA limits. |
| **05** | **Token Burn Ceiling** | Threshold Slider | `0 tokens` to `100,000 tokens` | Blocks runaway loops exceeding allotted token budgets. |
| **06** | **Cost Threshold** | Currency Range | `$0.00` to `$10.00 / execution` | Enforces financial budget caps per DAG run. |
| **07** | **PII Redaction State** | Toggle Group | `Clean`, `Redacted`, `Flagged for Review` | Monitors status of Presidio regex/named entity PII masking. |
| **08** | **Payload JSON Schema** | Strict Validator | `Strict Valid`, `Coerced`, `Schema Rejected` | Validates inter-node data contracts against JSON Schemas. |
| **09** | **Concurrency Slot** | Dropdown | `Worker 1` through `Worker 16` | Inspects thread pool saturation and core utilization. |
| **10** | **Retry Attempt Count** | Range Filter | `0`, `1`, `2`, `3+ Retries` | Pinpoints flaky external tools requiring automated retries. |
| **11** | **Circuit Breaker State** | Status Pill | `Closed (Normal)`, `Half-Open`, `Open (Tripped)` | Monitors automated failure isolation gates. |
| **12** | **Memory Footprint** | Slider | `0 MB` to `2,048 MB` | Identifies high-memory memory-mapped vector cache buffers. |
| **13** | **Topological Depth** | Level Filter | `Layer 1 (Ingest)` to `Layer 10 (Reducer)` | Filters by execution hierarchy depth in the DAG. |
| **14** | **Confidence Score Gate** | Slider | `0.00` to `1.00` | Rejects intermediate outputs falling below quality thresholds. |
| **15** | **Output Artifact Type** | Multi-Select | `JSON-LD`, `Markdown`, `CSV/Parquet`, `Vector Embedding` | Filters by final artifact export type. |

---

## 🗄️ 4. Embedded SQLite Schema (`rusqlite` + WAL Mode)

```sql
-- High-Performance Embedded Database Schema: swarm_runner.db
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
```

---

## 🔌 5. Tauri v2 IPC Command Interface & DTOs

### Rust IPC Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SwarmNodeDTO {
    pub id: String,
    pub name: String,
    pub agent_provider: String,
    pub model_name: String,
    pub status: String,
    pub execution_ms: u64,
    pub token_usage: u32,
    pub cost_usd: f64,
    pub pii_redacted: bool,
    pub output_preview: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ExecuteSwarmPayload {
    pub workflow_id: String,
    pub initial_input: String,
    pub max_concurrency: usize,
}

#[tauri::command]
pub async fn list_swarm_workflows() -> Result<Vec<serde_json::Value>, String>;

#[tauri::command]
pub async fn start_swarm_execution(payload: ExecuteSwarmPayload) -> Result<String, String>;

#[tauri::command]
pub async fn get_execution_telemetry(execution_id: String) -> Result<Vec<SwarmNodeDTO>, String>;

#[tauri::command]
pub async fn pause_or_resume_execution(execution_id: String, pause: bool) -> Result<bool, String>;

#[tauri::command]
pub async fn export_swarm_dossier(execution_id: String, format: String) -> Result<String, String>;
```

### TypeScript IPC Bridge (`src/types/ipc.ts`)
```typescript
export interface SwarmNodeDTO {
  id: string;
  name: string;
  agent_provider: string;
  model_name: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'circuit_tripped';
  execution_ms: number;
  token_usage: number;
  cost_usd: number;
  pii_redacted: boolean;
  output_preview: string;
}

export interface ExecuteSwarmPayload {
  workflow_id: string;
  initial_input: string;
  max_concurrency: number;
}
```

---

## 🧠 6. Multi-Model Provider Matrix & Synthesis Routing

| Provider | Supported Models | Primary Function | Auth Mechanism | Offline Capability |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini** | `gemini-1.5-pro`, `gemini-1.5-flash` | Query decomposition & final synthesis aggregation | In-app API key (`GEMINI_API_KEY`) | ❌ Requires Internet |
| **OpenAI** | `gpt-4o`, `gpt-4o-mini` | Code generation & deterministic tool calling | In-app API key (`OPENAI_API_KEY`) | ❌ Requires Internet |
| **Anthropic** | `claude-3-5-sonnet` | Complex multi-stage reasoning & adversarial evaluation | In-app API key (`ANTHROPIC_API_KEY`) | ❌ Requires Internet |
| **Local Ollama** | `deepseek-r1`, `llama3.2`, `qwen2.5` | Zero-token local extraction & PII sanitization | Local Socket (`http://localhost:11434`) | ✅ 100% Local & Private |
| **Rust Rule Engine** | Native Tokio Worker Pool | Graph traversal, regex validation & rate limiter | Embedded in binary | ✅ 100% Offline Built-In |

---

## 📊 7. Data Export Engine & Presentation Formats

1. **Complete Execution Dossier Markdown (`.md`)**: Full execution trace, node latencies, and aggregated synthesis.
2. **Telemetry Performance CSV (`.csv`)**: Node-by-node token consumption, duration, and error codes.
3. **Structured JSON-LD Graph (`.json`)**: Open standard workflow schema for CI/CD pipeline replay.
4. **Standalone HTML Interactive Replay (`.html`)**: Self-contained report with interactive DAG visualization.

---

## 🛡️ 8. Offline Resilience & Air-Gapped Fallback Engine

- **Local Topological Graph Engine**: Full `petgraph` execution runs locally with zero external network connectivity.
- **Embedded Ollama Integration**: Automatically routes tasks to local Ollama (`localhost:11434`) when cloud API keys are missing.
- **In-Memory SQLite Fallback**: Seamlessly falls back to `:memory:` mode if local database file locks occur.

---

## 👨‍💻 9. Developer Branding & Verified Identity

- **Full Name**: `HSINI MOHAMED`
- **Role**: `Lead Systems Architect & Full-Stack Developer`
- **Primary & Only Domain**: `https://hsini.dev` *(Strictly no subdomains)*
- **GitHub**: `https://github.com/hsinidev` (`@hsinidev`)
- **LinkedIn**: `https://linkedin.com/in/hsinidev/`
- **Email**: `contact@hsini.dev`
- **Twitter / X**: `@hsini_dev`
- **Avatar Asset**: `public/profile.png`

---

## ✅ 10. Quality Assurance & Test Verification Matrix

| # | Test Verification Item | Target Metric / Behavior | Status |
| :--- | :--- | :--- | :--- |
| **01** | Topological Traversal | Executes DAG nodes in strict dependency order | ✅ Verified |
| **02** | Concurrency Pool | Bounded execution limits concurrency to set worker slots | ✅ Verified |
| **03** | Circuit Breaker | Trips and isolates failing node after 3 retries | ✅ Verified |
| **04** | 15-Point Filter Matrix | Instant filtering over active nodes in `< 16ms` | ✅ Verified |
| **05** | Token & Cost Tracking | Accurately aggregates token consumption across models | ✅ Verified |
| **06** | Virtualized Canvas | Smooth 60 FPS rendering with 100+ active nodes | ✅ Verified |
| **07** | Standalone Offline Binary | Runs 100% offline without dev servers or network | ✅ Verified |
| **08** | In-Memory SQLite Fallback | Recovers gracefully from locked disk database | ✅ Verified |
| **09** | Multi-Resolution Icons | Includes 16x16 through 256x256 icon package | ✅ Verified |
| **10** | Verified Developer Signature | Displays `HSINI MOHAMED` and `https://hsini.dev` | ✅ Verified |

---

## 📦 11. Dual-Distribution Build & Packaging Protocol

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Nginx Hosting.
- **Build Output**: `dist/web/` (Minified SPA bundle + `nginx-vps.conf`).

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone offline executable.
- **Build Output**: `dist/desktop/06-multi-agent-swarm-runner.exe`.
- **Packaging Command**: `pnpm --filter @apps/06-multi-agent-swarm-runner exec tauri build --no-bundle`.
