import React from 'react';
import { X, Layers, Check, Zap } from 'lucide-react';
import { SwarmWorkflowDTO } from '../types/ipc';

interface SwarmPresetsModalProps {
  isOpen: boolean;
  onClose: () => void;
  workflows: SwarmWorkflowDTO[];
  activeWorkflowId: string;
  onSelectWorkflow: (id: string) => void;
}

export const SwarmPresetsModal: React.FC<SwarmPresetsModalProps> = ({
  isOpen,
  onClose,
  workflows,
  activeWorkflowId,
  onSelectWorkflow,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 select-none">
      <div className="bg-[#0e101b] border border-[#1e293b] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-[#1e293b] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-[#8b5cf6]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
              Swarm Topology Presets & Workflows
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#94a3b8] hover:text-white hover:bg-[#1e293b] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Workflow List */}
        <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {workflows.map((wf) => {
            const isSelected = activeWorkflowId === wf.id;
            return (
              <div
                key={wf.id}
                onClick={() => {
                  onSelectWorkflow(wf.id);
                  onClose();
                }}
                className={`p-4 rounded-xl border cursor-pointer transition flex items-start justify-between ${
                  isSelected
                    ? 'bg-[#07080f] border-[#00f2fe] glow-cyan'
                    : 'bg-[#07080f]/80 border-[#1e293b] hover:border-slate-600'
                }`}
              >
                <div className="space-y-1.5 pr-4">
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-[#00f2fe]" />
                    <h4 className="text-sm font-bold text-white">{wf.name}</h4>
                    <span className="text-[10px] font-mono bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/30 px-1.5 py-0.5 rounded">
                      {wf.nodes.length} Nodes
                    </span>
                  </div>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">
                    {wf.description}
                  </p>
                  <div className="flex items-center space-x-4 text-[11px] font-mono text-[#64748b] pt-1">
                    <span>Concurrency: {wf.max_concurrency} Workers</span>
                    <span>Timeout: {wf.timeout_seconds}s</span>
                  </div>
                </div>

                {isSelected && (
                  <div className="p-1 rounded-full bg-[#00f2fe]/10 text-[#00f2fe]">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
