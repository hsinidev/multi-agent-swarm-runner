# Comprehensive User Guide & Technical Manual: Multi-Agent Swarm DAG Execution Runner (`Cyber Matrix`)

Welcome to the comprehensive documentation manual for **Cyber Matrix** (Distributed Autonomous Multi-Agent Swarms, High-Throughput Directed Acyclic Graph (DAG) Execution Workstation).

---

## 1. Executive Overview & Problem Solved

Single-agent AI workflows quickly fail when tasks require complex, multi-disciplinary reasoning (e.g., Code Authoring $\rightarrow$ Security Auditing $\rightarrow$ Performance Benchmarking $\rightarrow$ Documentation Generation). Running agents sequentially without state management, retry logic, or parallel execution branches leads to brittle pipelines.

**Cyber Matrix** provides:
1. **DAG Workflow Engine**: Visual node graph builder supporting linear, branching, map-reduce, and conditional execution paths.
2. **Specialized Agent Persona Registry**: Configurable agent roles with isolated system prompts, tool permissions, and temperature parameters.
3. **Inter-Agent Message Bus**: Real-time structured data passing between nodes with JSON schema validation.
4. **Interactive Execution Visualizer**: Real-time streaming status per node (Idle $\rightarrow$ Running $\rightarrow$ Complete $\rightarrow$ Failed), token metrics, and execution timelines.

---

## 2. System Architecture & DAG Execution Model

```mermaid
graph TD
    A["User Goal / Prompt Input"] --> B["DAG Orchestrator & Node Scheduler"]
    B --> C["Node 1: Research Agent (Parallel Branch A)"]
    B --> D["Node 2: Data Extraction Agent (Parallel Branch B)"]
    C & D --> E["Node 3: Synthesizer & Code Generator Agent"]
    E --> F["Node 4: Automated Security Linter Node"]
    F -->|Pass| G["Node 5: Final Packaging & Output Node"]
    F -->|Fail| E
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  CYBER MATRIX v2.0  [🟢 Active Swarm: Full-Stack Generator] [⚡ Total Nodes: 6] [⏱️ Exec: 4.2s]  |
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: SWARM & NODES| ZONE 2: DAG CANVAS & STREAMING VIEW  |  ZONE 3: AGENT CONFIG & OUTPUT  |
|                      |                                       |                                 |
|  📂 [Swarm Templates]|  [Node Graph Canvas - React Flow]     |  [Selected Node: Security Audit]|
|  • Full-Stack Coder  |  [Research] ---> [Code Generator]     |  • Persona: SecOps Senior Linter|
|  • Market Strategist |        |                 |            |  • Model: Claude 3.5 Sonnet     |
|  • Legal Compliance  |  [Data Scrape] -> [Security Audit]    |  • Max Tokens: 4,096            |
|                      |                          |            |                                 |
|  🤖 [Agent Personas] |                    [Final Output]    |  [Execution Payload Viewer]     |
|  • Architect Agent   |                                       |  ```json                        |
|  • Security Auditor  |  [▶️ Run DAG] [⏸️ Pause] [🔄 Reset]    |  { "vulnerabilities": [] }      |
|  • QA Validator      |                                       |  ```                            |
|                      |  [ Streaming Node Terminal Output ]   |                                 |
|  [➕ New Workflow]   |  > Security Auditor analyzing AST...  |  [ Export Graph ] [ Save JSON ] |
+----------------------+---------------------------------------+---------------------------------+
```

### Zone 1: Swarm Presets, Persona Library & Pipeline Management
- **Workflow Library**: Pre-configured multi-agent workflows (*Software Development Lifecycle, Deep Competitor Research, Financial Risk Modeling*).
- **Persona Configurator**: Customize temperature, system prompt guidelines, and allowed toolsets.

### Zone 2: Interactive DAG Canvas & Real-Time Node Telemetry
- **Visual Canvas**: Drag-and-drop node creation, port connecting, and branch condition editing.
- **Live State Indicators**: Pulsing green borders for active nodes, red highlights on errors with retry buttons.

### Zone 3: Node State Inspector & Artifact Viewer
- **Node Input/Output Inspector**: Real-time view of data payloads passed between upstream and downstream agents.
- **Combined Swarm Artifact Viewer**: Consolidated final deliverable (markdown reports, compiled code, or structured JSON).

---

## 4. Step-by-Step User Workflows

### 4.1 Running a Multi-Agent Swarm Execution
1. Select the **Full-Stack Coder** swarm template in Zone 1.
2. Enter your root objective in the prompt box (*e.g. "Build a high-performance Redis cache layer in Rust with Prometheus metrics"*).
3. Click **▶️ Run DAG**.
4. Watch parallel nodes activate in Zone 2, stream tokens into the terminal, and pass context to downstream reviewer agents.
5. Review the final audited codebase in Zone 3 and click **Export Output**.

---

## 5. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS swarms (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    dag_topology_json TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS swarm_executions (
    id TEXT PRIMARY KEY,
    swarm_id TEXT NOT NULL REFERENCES swarms(id),
    status TEXT NOT NULL DEFAULT 'pending', -- 'running', 'completed', 'failed'
    total_tokens_consumed INTEGER DEFAULT 0,
    execution_duration_ms INTEGER DEFAULT 0,
    final_output TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS node_execution_logs (
    id TEXT PRIMARY KEY,
    execution_id TEXT NOT NULL REFERENCES swarm_executions(id) ON DELETE CASCADE,
    node_id TEXT NOT NULL,
    agent_name TEXT NOT NULL,
    input_payload TEXT,
    output_payload TEXT,
    execution_time_ms INTEGER,
    status TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 6. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `get_available_swarms` | `{}` | `Vec<SwarmDefinition>` |
| `execute_swarm_dag` | `{ swarm_id: String, initial_input: String }` | `SwarmExecutionResult` |
| `get_node_execution_logs`| `{ execution_id: String }` | `Vec<NodeExecutionLog>` |
| `cancel_swarm_execution`| `{ execution_id: String }` | `Result<(), String>` |
