# Multi-Agent Swarm DAG Execution Runner (`Cyber Matrix`)

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-06-cyan?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Tokio](https://img.shields.io/badge/Rust-Tokio%20Worker%20Pool-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-WAL%20Engine-003B57?style=for-the-badge&logo=sqlite)
![Status](https://img.shields.io/badge/Status-Production%20Ready-emerald?style=for-the-badge)

**Distributed Autonomous Multi-Agent Swarms, High-Throughput DAG Execution, Advanced Filtering Pipelines & Task Routing Workstation.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Multi-Agent Swarm DAG Execution Runner (`Cyber Matrix`)** is a zero-latency, local-first distributed agent orchestrator built for AI Systems Engineers, Data Automation Architects, and Enterprise Operations teams. Built with **Tauri v2**, a native **Rust Tokio Worker Pool with SIMD graph traversal**, **SQLite WAL storage**, and a **React 19 Virtualized DAG Cockpit**, it executes multi-stage autonomous agent workflows with sub-millisecond inter-node transitions, live token burn governors, Presidio PII redaction gates, and automated circuit breakers.

---

## 🎨 Visual Identity: "Cyber Matrix"

- **Deep Quantum Black (`#030305`)**: High-contrast, distraction-free obsidian canvas for intense operational orchestration.
- **Electric Cyan (`#00f2fe`)**: High-throughput active data signal streams and selected node focus glows.
- **Zero-Latency Emerald (`#10b981`)**: Verified completed nodes, healthy worker slots, and deliverability signals.
- **Neural Purple (`#8b5cf6`)**: AI token weights, embeddings, and cognitive reasoning agent nodes.
- **Circuit Breaker Rose (`#f43f5e`)**: Tripped failure gates, deadlock detection, and schema rejection warnings.

---


---

## 📸 Application Showcase

![Multi-Agent Swarm DAG Execution Runner (`Cyber Matrix`)](./project 6.png)

---

## 🌟 Key Capabilities & Highlights

- 🕸️ **High-Throughput DAG Execution**: Hardware-accelerated topological node execution with live animated bezier signal streams and sub-pixel grid rendering.
- 🎛️ **15-Point Granular Filter Matrix Engine**: Filter by node execution lifecycle, agent provider, hardware tier, latency ceiling, token burn ceiling, cost, PII state, and circuit breakers.
- 🛡️ **Autonomous Fault Isolation & Circuit Breakers**: Automatically isolate failing or hallucinating agent nodes to prevent downstream cascade failures across fan-in reducers.
- 🔒 **Presidio PII Redaction & Regex Security Gates**: Inter-node payloads are validated against strict JSON schemas and scrubbed of sensitive PII before entering downstream models.
- 🤖 **Universal Multi-Model AI Orchestration**: Seamlessly coordinate pipelines across Google Gemini 1.5 Pro, OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet, and air-gapped local Ollama (`deepseek-r1`, `llama3.2`).
- 📦 **100% Offline Standalone Executable**: Self-contained Windows `.exe` binary with embedded SQLite WAL database and pre-bundled React 19 UI assets.

---

## 🏗️ Architecture & Data Pipeline

```mermaid
graph TD
    A["Swarm Trigger & Input Payload"] --> B["Global Ingestion Gate (PII & Schema Guard)"]
    B --> C["Rust Petgraph Topological Router"]
    C -->|"Concurrent Dispatch"| D1["Agent Node A (Local Ollama DeepSeek)"]
    C -->|"Concurrent Dispatch"| D2["Agent Node B (Cloud Gemini/GPT-4o)"]
    D1 & D2 --> E["15-Point Inter-Node Filter Matrix (Semantic, Cost, Guard)"]
    E -->|"Passed Payloads"| F["Fan-In Aggregator & Synthesis Reducer"]
    E -->|"Dropped/Failed Payloads"| G["Dead-Letter Queue & Fallback Handler"]
    F --> H["Final Output Artifact Vault"]
```

---

## 🗄️ Database Schema & Storage Protocol

The backend utilizes SQLite with Write-Ahead Logging (`WAL`) mode:

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `swarm_workflows` | Workflow definitions, DAG topology JSON, concurrency limits, and execution timeouts | `PRIMARY KEY (id)` |
| `swarm_executions` | DAG execution instances, runtime status, total token burn, cost USD, and elapsed ms | `idx_exec_workflow` |
| `agent_node_runs` | Individual node execution logs, input/output payloads, latency, and PII masking audits | `idx_node_runs_exec` |

---

## 📦 Dual-Distribution Directory Structure

```
apps/06-multi-agent-swarm-runner/dist/
├── desktop/
│   └── 06-multi-agent-swarm-runner.exe   # Standalone Offline Windows Binary
└── web/
    ├── index.html                        # Production SPA entrypoint
    ├── profile.png                       # Developer Avatar Asset
    └── assets/                           # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
