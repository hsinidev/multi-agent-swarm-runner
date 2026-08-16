import React from 'react';
import { 
  ShieldCheck, 
  Activity 
} from 'lucide-react';
import { SwarmWorkflowDTO } from '../types/ipc';

interface CenterDagCanvasProps {
  workflow: SwarmWorkflowDTO;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
}

export const CenterDagCanvas: React.FC<CenterDagCanvasProps> = ({
  workflow,
  selectedNodeId,
  onSelectNode,
}) => {
  // Compute SVG Bezier Curves between connected DAG nodes
  const renderConnectionCurves = () => {
    const curves: React.ReactNode[] = [];
    const nodeMap = new Map(workflow.nodes.map(n => [n.id, n]));

    workflow.nodes.forEach(sourceNode => {
      sourceNode.outputs.forEach(targetId => {
        const targetNode = nodeMap.get(targetId);
        if (!targetNode) return;

        // Start point at right side of source card
        const startX = sourceNode.x + 220;
        const startY = sourceNode.y + 60;
        // End point at left side of target card
        const endX = targetNode.x;
        const endY = targetNode.y + 60;

        // Control points for smooth S-curve
        const dx = (endX - startX) * 0.5;
        const pathData = `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;

        const isConnectionActive = sourceNode.status === 'completed' || sourceNode.status === 'running';

        curves.push(
          <g key={`${sourceNode.id}-${targetId}`}>
            {/* Background trace line */}
            <path
              d={pathData}
              fill="none"
              stroke="#1e293b"
              strokeWidth="2"
            />
            {/* Active glowing data pulse */}
            {isConnectionActive && (
              <path
                d={pathData}
                fill="none"
                stroke="#00f2fe"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                className="animate-data-stream"
                style={{ filter: 'drop-shadow(0 0 6px rgba(0, 242, 254, 0.8))' }}
              />
            )}
          </g>
        );
      });
    });

    return curves;
  };

  return (
    <main className="flex-1 cyber-grid-canvas relative overflow-hidden flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Canvas Top Bar Controls & Zoom Info */}
      <div className="absolute top-3 left-4 z-10 flex items-center space-x-3 bg-[#0e101b]/90 border border-[#1e293b] rounded-lg px-3 py-1.5 backdrop-blur font-mono text-xs">
        <div className="flex items-center space-x-2">
          <span className="text-[#94a3b8]">Topology:</span>
          <span className="text-white font-bold">{workflow.name}</span>
        </div>
        <div className="h-3.5 w-px bg-[#1e293b]" />
        <div className="flex items-center space-x-1.5 text-[#00f2fe]">
          <Activity className="w-3 h-3 animate-pulse" />
          <span>DAG Engine: petgraph-SIMD Active</span>
        </div>
      </div>

      {/* SVG Canvas for Bezier Link Routing */}
      <div className="w-full h-full relative overflow-auto p-12">
        <svg className="absolute inset-0 w-[1600px] h-[1000px] pointer-events-none z-0">
          {renderConnectionCurves()}
        </svg>

        {/* Render DAG Node Cards */}
        {workflow.nodes.map((node) => {
          const isSelected = selectedNodeId === node.id;

          return (
            <div
              key={node.id}
              onClick={() => onSelectNode(node.id)}
              style={{
                left: `${node.x}px`,
                top: `${node.y}px`,
                position: 'absolute',
                width: '220px',
              }}
              className={`rounded-xl border cursor-pointer transition-all duration-200 z-10 ${
                isSelected
                  ? 'bg-[#0e101b] border-[#00f2fe] glow-cyan scale-[1.03]'
                  : node.status === 'running'
                  ? 'bg-[#0e101b] border-[#00f2fe]/80 glow-cyan animate-pulse'
                  : node.status === 'circuit_tripped'
                  ? 'bg-[#0e101b] border-[#f43f5e] glow-rose'
                  : node.status === 'completed'
                  ? 'bg-[#0e101b] border-[#10b981]/50 hover:border-[#10b981]'
                  : 'bg-[#0e101b]/90 border-[#1e293b] hover:border-slate-500'
              }`}
            >
              {/* Card Header */}
              <div className="p-2.5 border-b border-[#1e293b] flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                    node.node_type === 'ingest' ? 'bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30' :
                    node.node_type === 'agent' ? 'bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/30' :
                    node.node_type === 'gate' ? 'bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30' :
                    node.node_type === 'tool' ? 'bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30' :
                    'bg-[#f43f5e]/10 text-[#f43f5e] border border-[#f43f5e]/30'
                  }`}>
                    {node.node_type}
                  </span>
                </div>

                <div className="flex items-center space-x-1">
                  {node.pii_redacted && (
                    <span title="PII Scrubbed">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#8b5cf6]" />
                    </span>
                  )}
                  <div className={`w-2 h-2 rounded-full ${
                    node.status === 'completed' ? 'bg-[#10b981]' :
                    node.status === 'running' ? 'bg-[#00f2fe] animate-ping' :
                    node.status === 'circuit_tripped' ? 'bg-[#f43f5e]' :
                    'bg-[#94a3b8]'
                  }`} />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-3 space-y-2">
                <h4 className="text-xs font-bold text-white leading-snug line-clamp-1">
                  {node.name}
                </h4>

                <div className="bg-[#07080f] rounded p-1.5 border border-[#1e293b] font-mono text-[10px] space-y-1">
                  <div className="flex items-center justify-between text-[#94a3b8]">
                    <span>Provider:</span>
                    <span className="text-white truncate max-w-[100px]">{node.agent_provider}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#94a3b8]">
                    <span>Model:</span>
                    <span className="text-[#00f2fe] truncate max-w-[100px]">{node.model_name}</span>
                  </div>
                </div>

                {/* Execution Metrics */}
                <div className="flex items-center justify-between font-mono text-[10px] pt-1">
                  <span className="text-[#94a3b8]">
                    {node.token_usage > 0 ? `${node.token_usage.toLocaleString()} tok` : `${node.memory_mb} MB`}
                  </span>
                  <span className="text-[#10b981] font-bold">
                    {node.status === 'completed' ? `${node.execution_ms}ms` : node.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};
