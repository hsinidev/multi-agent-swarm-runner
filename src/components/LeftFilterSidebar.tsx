import React from 'react';
import { 
  Filter, 
  Search, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import { FilterMatrixState, SwarmNodeDTO, NodeStatus, NodeType } from '../types/ipc';

interface LeftFilterSidebarProps {
  filters: FilterMatrixState;
  onFilterChange: (newFilters: FilterMatrixState) => void;
  onResetFilters: () => void;
  nodes: SwarmNodeDTO[];
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
}

export const LeftFilterSidebar: React.FC<LeftFilterSidebarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  nodes,
  selectedNodeId,
  onSelectNode,
}) => {
  const toggleNodeState = (status: NodeStatus) => {
    const exists = filters.node_state.includes(status);
    const updated = exists
      ? filters.node_state.filter(s => s !== status)
      : [...filters.node_state, status];
    onFilterChange({ ...filters, node_state: updated });
  };

  const toggleNodeType = (type: NodeType) => {
    const exists = filters.node_types.includes(type);
    const updated = exists
      ? filters.node_types.filter(t => t !== type)
      : [...filters.node_types, type];
    onFilterChange({ ...filters, node_types: updated });
  };

  // Filter nodes according to matrix state
  const filteredNodes = nodes.filter(node => {
    if (filters.search_query.trim()) {
      const q = filters.search_query.toLowerCase();
      const match = node.name.toLowerCase().includes(q) || 
                    node.agent_provider.toLowerCase().includes(q) ||
                    node.model_name.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (filters.node_state.length > 0 && !filters.node_state.includes(node.status)) return false;
    if (filters.node_types.length > 0 && !filters.node_types.includes(node.node_type)) return false;
    if (filters.hardware_tier === 'local' && !node.agent_provider.toLowerCase().includes('local') && !node.agent_provider.toLowerCase().includes('rust')) return false;
    if (filters.hardware_tier === 'cloud' && (node.agent_provider.toLowerCase().includes('local') || node.agent_provider.toLowerCase().includes('rust'))) return false;
    if (filters.circuit_breaker === 'tripped' && !node.circuit_breaker_tripped) return false;
    return true;
  });

  return (
    <aside className="w-80 bg-[#07080f] border-r border-[#1e293b] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Filter Header */}
      <div className="p-3 border-b border-[#1e293b] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-[#00f2fe]" />
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            15-Point Filter Matrix
          </span>
        </div>
        <button
          onClick={onResetFilters}
          className="flex items-center space-x-1 text-[11px] font-mono text-[#94a3b8] hover:text-[#00f2fe] transition"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Filter Matrix Controls (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3.5 custom-scrollbar text-xs">
        {/* Dimension 1: Search Query */}
        <div>
          <label className="text-[10px] font-mono uppercase text-[#94a3b8] block mb-1">
            Search Nodes & Models
          </label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#94a3b8] absolute left-2.5 top-2" />
            <input
              type="text"
              placeholder="e.g. Ingestion, Gemini, PII..."
              value={filters.search_query}
              onChange={(e) => onFilterChange({ ...filters, search_query: e.target.value })}
              className="w-full bg-[#0e101b] border border-[#1e293b] rounded-lg pl-8 pr-2.5 py-1 text-xs text-white placeholder-[#64748b] focus:outline-none focus:border-[#00f2fe]"
            />
          </div>
        </div>

        {/* Dimension 2: Node Execution State */}
        <div>
          <label className="text-[10px] font-mono uppercase text-[#94a3b8] block mb-1.5">
            Node Execution State
          </label>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
            {(['running', 'completed', 'pending', 'failed'] as NodeStatus[]).map((status) => {
              const active = filters.node_state.includes(status);
              return (
                <button
                  key={status}
                  onClick={() => toggleNodeState(status)}
                  className={`px-2 py-1 rounded border text-left flex items-center justify-between transition ${
                    active 
                      ? 'bg-[#00f2fe]/10 border-[#00f2fe] text-[#00f2fe] font-bold' 
                      : 'bg-[#0e101b] border-[#1e293b] text-[#94a3b8] hover:border-slate-600'
                  }`}
                >
                  <span className="capitalize">{status}</span>
                  {active && <CheckCircle2 className="w-2.5 h-2.5" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dimension 3: Node Type */}
        <div>
          <label className="text-[10px] font-mono uppercase text-[#94a3b8] block mb-1.5">
            Topological Node Type
          </label>
          <div className="flex flex-wrap gap-1 font-mono text-[10px]">
            {(['ingest', 'agent', 'tool', 'gate', 'reducer'] as NodeType[]).map((type) => {
              const active = filters.node_types.includes(type);
              return (
                <button
                  key={type}
                  onClick={() => toggleNodeType(type)}
                  className={`px-2 py-0.5 rounded border transition uppercase ${
                    active
                      ? 'bg-[#8b5cf6]/10 border-[#8b5cf6] text-[#8b5cf6] font-bold'
                      : 'bg-[#0e101b] border-[#1e293b] text-[#94a3b8] hover:border-slate-600'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dimension 4: Hardware Execution Tier */}
        <div>
          <label className="text-[10px] font-mono uppercase text-[#94a3b8] block mb-1.5">
            Hardware Execution Tier
          </label>
          <div className="grid grid-cols-3 gap-1 font-mono text-[10px]">
            {[
              { id: 'all', label: 'All' },
              { id: 'local', label: 'Local Core' },
              { id: 'cloud', label: 'Cloud API' }
            ].map(tier => (
              <button
                key={tier.id}
                onClick={() => onFilterChange({ ...filters, hardware_tier: tier.id as any })}
                className={`py-1 rounded border text-center transition ${
                  filters.hardware_tier === tier.id
                    ? 'bg-[#10b981]/10 border-[#10b981] text-[#10b981] font-bold'
                    : 'bg-[#0e101b] border-[#1e293b] text-[#94a3b8]'
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dimension 5: Max Latency Threshold */}
        <div>
          <div className="flex items-center justify-between text-[10px] font-mono mb-1">
            <span className="text-[#94a3b8]">MAX LATENCY CEILING</span>
            <span className="text-[#00f2fe] font-bold">{filters.max_latency_ms} ms</span>
          </div>
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={filters.max_latency_ms}
            onChange={(e) => onFilterChange({ ...filters, max_latency_ms: Number(e.target.value) })}
            className="w-full h-1 bg-[#1e293b] rounded-lg appearance-none cursor-pointer accent-[#00f2fe]"
          />
        </div>

        {/* Dimension 6: PII Masking State */}
        <div>
          <label className="text-[10px] font-mono uppercase text-[#94a3b8] block mb-1.5">
            PII Redaction Guard
          </label>
          <div className="grid grid-cols-3 gap-1 font-mono text-[10px]">
            {[
              { id: 'all', label: 'All' },
              { id: 'clean', label: 'Clean' },
              { id: 'redacted', label: 'Redacted' },
            ].map(p => (
              <button
                key={p.id}
                onClick={() => onFilterChange({ ...filters, pii_state: p.id as any })}
                className={`py-1 rounded border text-center transition ${
                  filters.pii_state === p.id
                    ? 'bg-[#8b5cf6]/10 border-[#8b5cf6] text-[#8b5cf6] font-bold'
                    : 'bg-[#0e101b] border-[#1e293b] text-[#94a3b8]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dimension 7: Circuit Breaker Gate */}
        <div>
          <label className="text-[10px] font-mono uppercase text-[#94a3b8] block mb-1.5">
            Circuit Breaker Status
          </label>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
            <button
              onClick={() => onFilterChange({ ...filters, circuit_breaker: 'all' })}
              className={`py-1 rounded border text-center transition ${
                filters.circuit_breaker === 'all'
                  ? 'bg-slate-800 border-slate-500 text-white font-bold'
                  : 'bg-[#0e101b] border-[#1e293b] text-[#94a3b8]'
              }`}
            >
              All Gates
            </button>
            <button
              onClick={() => onFilterChange({ ...filters, circuit_breaker: 'tripped' })}
              className={`py-1 rounded border text-center flex items-center justify-center space-x-1 transition ${
                filters.circuit_breaker === 'tripped'
                  ? 'bg-[#f43f5e]/10 border-[#f43f5e] text-[#f43f5e] font-bold'
                  : 'bg-[#0e101b] border-[#1e293b] text-[#94a3b8]'
              }`}
            >
              <AlertTriangle className="w-2.5 h-2.5" />
              <span>Tripped Only</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active DAG Nodes Stream Drawer */}
      <div className="h-44 border-t border-[#1e293b] flex flex-col bg-[#030305]">
        <div className="p-2 border-b border-[#1e293b] flex items-center justify-between text-[11px]">
          <span className="font-bold text-white font-mono">SWARM NODES ({filteredNodes.length})</span>
          <span className="text-[#94a3b8] text-[10px] font-mono">Topological Order</span>
        </div>
        <div className="flex-1 overflow-y-auto p-1.5 space-y-1 custom-scrollbar">
          {filteredNodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            return (
              <div
                key={node.id}
                onClick={() => onSelectNode(node.id)}
                className={`p-1.5 rounded-lg border cursor-pointer transition flex items-center justify-between text-xs ${
                  isSelected
                    ? 'bg-[#0e101b] border-[#00f2fe] glow-cyan'
                    : 'bg-[#07080f] border-[#1e293b] hover:border-slate-600'
                }`}
              >
                <div className="flex items-center space-x-2 truncate">
                  <div className={`w-2 h-2 rounded-full ${
                    node.status === 'completed' ? 'bg-[#10b981]' :
                    node.status === 'running' ? 'bg-[#00f2fe] animate-ping' :
                    node.status === 'circuit_tripped' ? 'bg-[#f43f5e]' :
                    'bg-[#94a3b8]'
                  }`} />
                  <span className="font-mono text-white text-[11px] truncate">{node.name}</span>
                </div>
                <span className="text-[10px] font-mono text-[#00f2fe] bg-[#00f2fe]/10 px-1 rounded">
                  {node.execution_ms}ms
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
