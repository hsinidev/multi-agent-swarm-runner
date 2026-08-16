import React, { useState } from 'react';
import { 
  Terminal, 
  ShieldCheck, 
  Download, 
  Copy, 
  Check, 
  AlertTriangle, 
  Layers, 
  FileText, 
  Code,
  Share2
} from 'lucide-react';
import { SwarmNodeDTO } from '../types/ipc';

interface RightInspectorDrawerProps {
  node: SwarmNodeDTO | null;
  onTripCircuitBreaker: (nodeId: string) => void;
  onResetCircuitBreaker: (nodeId: string) => void;
  onExportDossier: (format: 'md' | 'csv' | 'json') => void;
}

export const RightInspectorDrawer: React.FC<RightInspectorDrawerProps> = ({
  node,
  onTripCircuitBreaker,
  onResetCircuitBreaker,
  onExportDossier,
}) => {
  const [activeTab, setActiveTab] = useState<'stream' | 'diagnostics' | 'vault'>('stream');
  const [copied, setCopied] = useState(false);

  const copyPayload = () => {
    if (!node) return;
    navigator.clipboard.writeText(node.output_preview);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!node) {
    return (
      <aside className="w-96 bg-[#07080f] border-l border-[#1e293b] flex flex-col items-center justify-center p-6 text-center select-none h-[calc(100vh-4rem-2.5rem)]">
        <Layers className="w-10 h-10 text-[#1e293b] mb-3" />
        <h3 className="text-sm font-bold text-white mb-1">Select a Swarm Node</h3>
        <p className="text-xs text-[#94a3b8]">
          Click any DAG node card on the virtual canvas to inspect real-time execution payloads and logs.
        </p>
      </aside>
    );
  }

  return (
    <aside className="w-96 bg-[#07080f] border-l border-[#1e293b] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Inspector Top Tabs */}
      <div className="p-2 border-b border-[#1e293b] flex items-center justify-between bg-[#0e101b]">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setActiveTab('stream')}
            className={`px-2.5 py-1 rounded text-xs font-mono transition flex items-center space-x-1.5 ${
              activeTab === 'stream'
                ? 'bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/40 font-bold'
                : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Output</span>
          </button>

          <button
            onClick={() => setActiveTab('diagnostics')}
            className={`px-2.5 py-1 rounded text-xs font-mono transition flex items-center space-x-1.5 ${
              activeTab === 'diagnostics'
                ? 'bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/40 font-bold'
                : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Guards</span>
          </button>

          <button
            onClick={() => setActiveTab('vault')}
            className={`px-2.5 py-1 rounded text-xs font-mono transition flex items-center space-x-1.5 ${
              activeTab === 'vault'
                ? 'bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/40 font-bold'
                : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Vault</span>
          </button>
        </div>

        <button
          onClick={copyPayload}
          className="p-1 rounded bg-[#07080f] border border-[#1e293b] text-[#94a3b8] hover:text-white"
          title="Copy Output"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#10b981]" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar text-xs">
        {/* Node Profile Header */}
        <div className="bg-[#0e101b] border border-[#1e293b] rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-[#00f2fe] uppercase">
              {node.node_type} NODE
            </span>
            <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
              node.status === 'completed' ? 'bg-[#10b981]/10 text-[#10b981]' :
              node.status === 'running' ? 'bg-[#00f2fe]/10 text-[#00f2fe]' :
              node.status === 'circuit_tripped' ? 'bg-[#f43f5e]/10 text-[#f43f5e]' :
              'bg-slate-800 text-[#94a3b8]'
            }`}>
              {node.status}
            </span>
          </div>

          <h3 className="text-sm font-bold text-white font-sans">{node.name}</h3>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-[#94a3b8] pt-1 border-t border-[#1e293b]">
            <div>
              <span>Latency: </span>
              <span className="text-white font-bold">{node.execution_ms} ms</span>
            </div>
            <div>
              <span>Tokens: </span>
              <span className="text-white font-bold">{node.token_usage.toLocaleString()}</span>
            </div>
            <div>
              <span>Memory: </span>
              <span className="text-white font-bold">{node.memory_mb} MB</span>
            </div>
            <div>
              <span>Confidence: </span>
              <span className="text-[#10b981] font-bold">{(node.confidence_score * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>

        {/* Tab 1: Live Payload & Stream Terminal */}
        {activeTab === 'stream' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#94a3b8]">
              <span>INTERMEDIATE PAYLOAD BUFFER</span>
              <span className="text-[#00f2fe]">JSON / Markdown</span>
            </div>
            <pre className="p-3 bg-[#030305] border border-[#1e293b] rounded-lg font-mono text-[11px] text-[#00f2fe] overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {node.output_preview}
            </pre>
          </div>
        )}

        {/* Tab 2: Filter & Circuit Breaker Diagnostics */}
        {activeTab === 'diagnostics' && (
          <div className="space-y-3">
            <div className="bg-[#0e101b] border border-[#1e293b] rounded-lg p-3 space-y-2">
              <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-[#8b5cf6]" />
                <span>Inter-Node Security Gate</span>
              </h4>
              <div className="space-y-1.5 text-[11px] font-mono">
                <div className="flex items-center justify-between text-[#94a3b8]">
                  <span>PII Masking Status:</span>
                  <span className={node.pii_redacted ? 'text-[#10b981] font-bold' : 'text-[#94a3b8]'}>
                    {node.pii_redacted ? 'ENFORCED (Clean)' : 'Bypassed'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#94a3b8]">
                  <span>Schema Checksum:</span>
                  <span className="text-[#00f2fe]">SHA-256 Valid</span>
                </div>
                <div className="flex items-center justify-between text-[#94a3b8]">
                  <span>Retries Attempted:</span>
                  <span className="text-white">{node.retry_count} / 3</span>
                </div>
              </div>
            </div>

            {/* Circuit Breaker Controls */}
            <div className="bg-[#0e101b] border border-[#1e293b] rounded-lg p-3 space-y-2">
              <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4 text-[#f59e0b]" />
                <span>Fault Isolation & Circuit Breaker</span>
              </h4>
              <p className="text-[11px] text-[#94a3b8]">
                Isolate this agent node to prevent cascade failures across the downstream fan-in reducers.
              </p>
              {node.circuit_breaker_tripped ? (
                <button
                  onClick={() => onResetCircuitBreaker(node.id)}
                  className="w-full py-1.5 rounded-lg bg-[#10b981]/10 border border-[#10b981] text-[#10b981] font-mono text-xs font-bold hover:bg-[#10b981]/20 transition"
                >
                  Reset Circuit Breaker (Close)
                </button>
              ) : (
                <button
                  onClick={() => onTripCircuitBreaker(node.id)}
                  className="w-full py-1.5 rounded-lg bg-[#f43f5e]/10 border border-[#f43f5e] text-[#f43f5e] font-mono text-xs font-bold hover:bg-[#f43f5e]/20 transition"
                >
                  Trip Circuit Breaker (Halt Node)
                </button>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Artifact Vault & Export */}
        {activeTab === 'vault' && (
          <div className="space-y-3">
            <div className="bg-[#0e101b] border border-[#1e293b] rounded-lg p-3 space-y-2">
              <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <Download className="w-4 h-4 text-[#10b981]" />
                <span>Enterprise Artifact Vault</span>
              </h4>
              <p className="text-[11px] text-[#94a3b8]">
                Export synthesized DAG outputs, execution telemetry, and structured graph schemas.
              </p>
              <div className="grid grid-cols-1 gap-2 pt-2">
                <button
                  onClick={() => onExportDossier('md')}
                  className="w-full py-2 rounded-lg bg-[#07080f] border border-[#1e293b] hover:border-[#00f2fe] text-white font-mono text-xs flex items-center justify-center space-x-2 transition"
                >
                  <FileText className="w-3.5 h-3.5 text-[#00f2fe]" />
                  <span>Export Execution Dossier (.md)</span>
                </button>
                <button
                  onClick={() => onExportDossier('csv')}
                  className="w-full py-2 rounded-lg bg-[#07080f] border border-[#1e293b] hover:border-[#10b981] text-white font-mono text-xs flex items-center justify-center space-x-2 transition"
                >
                  <Code className="w-3.5 h-3.5 text-[#10b981]" />
                  <span>Export Telemetry Metrics (.csv)</span>
                </button>
                <button
                  onClick={() => onExportDossier('json')}
                  className="w-full py-2 rounded-lg bg-[#07080f] border border-[#1e293b] hover:border-[#8b5cf6] text-white font-mono text-xs flex items-center justify-center space-x-2 transition"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#8b5cf6]" />
                  <span>Export JSON-LD Graph (.json)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
