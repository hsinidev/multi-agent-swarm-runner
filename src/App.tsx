import React, { useState, useEffect } from 'react';
import { 
  DEFAULT_SWARM_WORKFLOWS, 
  INITIAL_TELEMETRY, 
  fetchSwarmWorkflows 
} from './services/tauri';
import { 
  SwarmWorkflowDTO, 
  SwarmTelemetryDTO, 
  FilterMatrixState 
} from './types/ipc';
import { TopCommandHeader } from './components/TopCommandHeader';
import { LeftFilterSidebar } from './components/LeftFilterSidebar';
import { CenterDagCanvas } from './components/CenterDagCanvas';
import { RightInspectorDrawer } from './components/RightInspectorDrawer';
import { SwarmPresetsModal } from './components/SwarmPresetsModal';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';

const INITIAL_FILTERS: FilterMatrixState = {
  search_query: '',
  node_state: [],
  node_types: [],
  agent_provider: [],
  hardware_tier: 'all',
  max_latency_ms: 5000,
  token_ceiling: 50000,
  cost_threshold: 5.0,
  pii_state: 'all',
  json_schema: 'all',
  min_confidence: 0.0,
  circuit_breaker: 'all',
};

export const App: React.FC = () => {
  const [workflows, setWorkflows] = useState<SwarmWorkflowDTO[]>(DEFAULT_SWARM_WORKFLOWS);
  const [activeWorkflowId, setActiveWorkflowId] = useState<string>('wf-enterprise-intelligence');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('node-01');
  const [filters, setFilters] = useState<FilterMatrixState>(INITIAL_FILTERS);
  const [telemetry, setTelemetry] = useState<SwarmTelemetryDTO>(INITIAL_TELEMETRY);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isPresetsOpen, setIsPresetsOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  const activeWorkflow = workflows.find(w => w.id === activeWorkflowId) || workflows[0];
  const selectedNode = activeWorkflow.nodes.find(n => n.id === selectedNodeId) || activeWorkflow.nodes[0] || null;

  // Load initial workflows
  useEffect(() => {
    fetchSwarmWorkflows().then(wfs => {
      if (wfs && wfs.length > 0) {
        setWorkflows(wfs);
      }
    });
  }, []);

  // Execution Step Simulator
  useEffect(() => {
    let interval: any = null;
    if (isRunning) {
      interval = setInterval(() => {
        setWorkflows(prev => prev.map(wf => {
          if (wf.id !== activeWorkflowId) return wf;

          // Find first pending node
          const pendingIdx = wf.nodes.findIndex(n => n.status === 'pending');
          const runningIdx = wf.nodes.findIndex(n => n.status === 'running');

          if (runningIdx !== -1) {
            // Finish currently running node
            const updatedNodes = [...wf.nodes];
            updatedNodes[runningIdx] = {
              ...updatedNodes[runningIdx],
              status: 'completed',
              execution_ms: updatedNodes[runningIdx].execution_ms || Math.floor(Math.random() * 800 + 400),
            };
            return { ...wf, nodes: updatedNodes };
          } else if (pendingIdx !== -1) {
            // Start next pending node
            const updatedNodes = [...wf.nodes];
            updatedNodes[pendingIdx] = {
              ...updatedNodes[pendingIdx],
              status: 'running',
            };
            return { ...wf, nodes: updatedNodes };
          } else {
            // All completed
            setIsRunning(false);
            return { ...wf, status: 'completed' };
          }
        }));

        // Jitter Telemetry
        setTelemetry(prev => ({
          ...prev,
          tokens_per_sec: Math.floor(4000 + Math.random() * 800),
          p99_latency_ms: Math.floor(38 + Math.random() * 12),
        }));
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [isRunning, activeWorkflowId]);

  const handleToggleRun = () => {
    setIsRunning(!isRunning);
  };

  const handleAbort = () => {
    setIsRunning(false);
    setWorkflows(prev => prev.map(wf => {
      if (wf.id !== activeWorkflowId) return wf;
      return {
        ...wf,
        status: 'aborted',
        nodes: wf.nodes.map(n => n.status === 'running' ? { ...n, status: 'failed' } : n)
      };
    }));
  };

  const handleReset = () => {
    setIsRunning(false);
    setWorkflows(prev => prev.map(wf => {
      if (wf.id !== activeWorkflowId) return wf;
      return {
        ...wf,
        status: 'idle',
        nodes: wf.nodes.map((n, idx) => ({
          ...n,
          status: idx === 0 ? 'completed' : 'pending',
          execution_ms: idx === 0 ? 18 : 0,
        }))
      };
    }));
  };

  const handleTripCircuitBreaker = (nodeId: string) => {
    setWorkflows(prev => prev.map(wf => {
      if (wf.id !== activeWorkflowId) return wf;
      return {
        ...wf,
        nodes: wf.nodes.map(n => n.id === nodeId ? {
          ...n,
          status: 'circuit_tripped',
          circuit_breaker_tripped: true,
        } : n)
      };
    }));
  };

  const handleResetCircuitBreaker = (nodeId: string) => {
    setWorkflows(prev => prev.map(wf => {
      if (wf.id !== activeWorkflowId) return wf;
      return {
        ...wf,
        nodes: wf.nodes.map(n => n.id === nodeId ? {
          ...n,
          status: 'completed',
          circuit_breaker_tripped: false,
        } : n)
      };
    }));
  };

  const handleExportDossier = (format: 'md' | 'csv' | 'json') => {
    const filename = `swarm-execution-${activeWorkflow.id}.${format}`;
    let content = '';

    if (format === 'json') {
      content = JSON.stringify(activeWorkflow, null, 2);
    } else if (format === 'csv') {
      content = 'Node_ID,Name,Type,Provider,Status,Latency_ms,Tokens,Memory_MB\n' +
        activeWorkflow.nodes.map(n => 
          `"${n.id}","${n.name}","${n.node_type}","${n.agent_provider}","${n.status}",${n.execution_ms},${n.token_usage},${n.memory_mb}`
        ).join('\n');
    } else {
      content = `# Swarm Execution Dossier: ${activeWorkflow.name}\n\n` +
        `**Topology ID**: \`${activeWorkflow.id}\`\n` +
        `**Status**: \`${activeWorkflow.status}\`\n` +
        `**Concurrency Limit**: ${activeWorkflow.max_concurrency} Worker Threads\n\n` +
        `## Swarm Node Execution Traces\n\n` +
        activeWorkflow.nodes.map(n => 
          `### ${n.name} (\`${n.node_type.toUpperCase()}\`)\n` +
          `- **Status**: ${n.status.toUpperCase()}\n` +
          `- **Provider**: ${n.agent_provider} (${n.model_name})\n` +
          `- **Latency**: ${n.execution_ms} ms | **Tokens**: ${n.token_usage}\n` +
          `\`\`\`json\n${n.output_preview}\n\`\`\`\n`
        ).join('\n');
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#030305] text-[#f8fafc]">
      {/* Top Global Command Bar */}
      <TopCommandHeader
        telemetry={telemetry}
        activeWorkflow={activeWorkflow}
        workflows={workflows}
        onSelectWorkflow={setActiveWorkflowId}
        isRunning={isRunning}
        onToggleRun={handleToggleRun}
        onStepTick={() => {}}
        onAbort={handleAbort}
        onReset={handleReset}
        onOpenPresets={() => setIsPresetsOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Tri-Pane Workstation */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left 15-Point Filter Sidebar */}
        <LeftFilterSidebar
          filters={filters}
          onFilterChange={setFilters}
          onResetFilters={() => setFilters(INITIAL_FILTERS)}
          nodes={activeWorkflow.nodes}
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
        />

        {/* Center Interactive Virtualized DAG Canvas */}
        <CenterDagCanvas
          workflow={activeWorkflow}
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
        />

        {/* Right Deep Inspector & Stream Drawer */}
        <RightInspectorDrawer
          node={selectedNode}
          onTripCircuitBreaker={handleTripCircuitBreaker}
          onResetCircuitBreaker={handleResetCircuitBreaker}
          onExportDossier={handleExportDossier}
        />
      </div>

      {/* Developer Footer Signature */}
      <DeveloperFooter />

      {/* Modals */}
      <SwarmPresetsModal
        isOpen={isPresetsOpen}
        onClose={() => setIsPresetsOpen(false)}
        workflows={workflows}
        activeWorkflowId={activeWorkflowId}
        onSelectWorkflow={setActiveWorkflowId}
      />

      <AISettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
};

export default App;
