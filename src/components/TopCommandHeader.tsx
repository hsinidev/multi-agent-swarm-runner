import React from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Settings, 
  Layers, 
  Zap, 
  Cpu, 
  Activity, 
  DollarSign, 
  ShieldCheck, 
  Square
} from 'lucide-react';
import { SwarmTelemetryDTO, SwarmWorkflowDTO } from '../types/ipc';

interface TopCommandHeaderProps {
  telemetry: SwarmTelemetryDTO;
  activeWorkflow: SwarmWorkflowDTO;
  workflows: SwarmWorkflowDTO[];
  onSelectWorkflow: (id: string) => void;
  isRunning: boolean;
  onToggleRun: () => void;
  onStepTick: () => void;
  onAbort: () => void;
  onReset: () => void;
  onOpenPresets: () => void;
  onOpenSettings: () => void;
}

export const TopCommandHeader: React.FC<TopCommandHeaderProps> = ({
  telemetry,
  activeWorkflow,
  workflows,
  onSelectWorkflow,
  isRunning,
  onToggleRun,
  onAbort,
  onReset,
  onOpenPresets,
  onOpenSettings,
}) => {
  return (
    <header className="h-16 bg-[#030305] border-b border-[#1e293b] px-4 flex items-center justify-between select-none z-20">
      {/* Left Branding & Workflow Selector */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#0e101b] border border-[#00f2fe]/40 flex items-center justify-center glow-cyan">
            <Zap className="w-5 h-5 text-[#00f2fe] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold tracking-wider text-white uppercase font-sans">
                Cyber Matrix
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30">
                SWARM DAG
              </span>
            </div>
            <p className="text-[11px] text-[#94a3b8] font-mono">
              High-Throughput Autonomous Orchestrator
            </p>
          </div>
        </div>

        <div className="h-6 w-px bg-[#1e293b] mx-1" />

        {/* Workflow Preset Selector */}
        <div className="flex items-center space-x-2 bg-[#0e101b] border border-[#1e293b] rounded-lg px-2.5 py-1.5">
          <Layers className="w-3.5 h-3.5 text-[#8b5cf6]" />
          <select 
            value={activeWorkflow.id}
            onChange={(e) => onSelectWorkflow(e.target.value)}
            className="bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer max-w-[210px] truncate"
          >
            {workflows.map((wf) => (
              <option key={wf.id} value={wf.id} className="bg-[#0e101b] text-white">
                {wf.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center Live Telemetry Gauges */}
      <div className="hidden lg:flex items-center space-x-4 bg-[#07080f] border border-[#1e293b] rounded-lg px-3 py-1 font-mono text-[11px]">
        {/* Workers */}
        <div className="flex items-center space-x-1.5 text-[#94a3b8]">
          <Cpu className="w-3.5 h-3.5 text-[#00f2fe]" />
          <span>Workers:</span>
          <span className="text-white font-bold">{telemetry.active_workers}/{telemetry.max_workers}</span>
        </div>

        <div className="w-px h-3.5 bg-[#1e293b]" />

        {/* Throughput */}
        <div className="flex items-center space-x-1.5 text-[#94a3b8]">
          <Activity className="w-3.5 h-3.5 text-[#10b981]" />
          <span>Throughput:</span>
          <span className="text-[#10b981] font-bold">{telemetry.tokens_per_sec.toLocaleString()} tok/s</span>
        </div>

        <div className="w-px h-3.5 bg-[#1e293b]" />

        {/* Burn Rate */}
        <div className="flex items-center space-x-1.5 text-[#94a3b8]">
          <DollarSign className="w-3.5 h-3.5 text-[#f59e0b]" />
          <span>Burn:</span>
          <span className="text-white font-bold">${telemetry.burn_rate_usd_hr.toFixed(2)}/hr</span>
        </div>

        <div className="w-px h-3.5 bg-[#1e293b]" />

        {/* P99 Latency */}
        <div className="flex items-center space-x-1.5 text-[#94a3b8]">
          <span>p99:</span>
          <span className="text-[#00f2fe] font-bold">{telemetry.p99_latency_ms}ms</span>
        </div>

        <div className="w-px h-3.5 bg-[#1e293b]" />

        {/* Filter Rejections */}
        <div className="flex items-center space-x-1.5 text-[#94a3b8]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#8b5cf6]" />
          <span>Guards:</span>
          <span className="text-[#f43f5e] font-bold">{telemetry.filter_rejections_count} Drops</span>
        </div>
      </div>

      {/* Right Controls & Developer Branding */}
      <div className="flex items-center space-x-2.5">
        {/* Execution Action Buttons */}
        <button
          onClick={onToggleRun}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
            isRunning
              ? 'bg-[#f59e0b] hover:bg-[#d97706] text-black font-bold'
              : 'bg-[#00f2fe] hover:bg-[#00d0dc] text-black font-bold glow-cyan'
          }`}
        >
          {isRunning ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          <span>{isRunning ? 'HOT-PAUSE' : 'EXECUTE'}</span>
        </button>

        {isRunning && (
          <button
            onClick={onAbort}
            className="p-1.5 rounded-lg bg-[#f43f5e]/10 border border-[#f43f5e]/40 text-[#f43f5e] hover:bg-[#f43f5e]/20 transition"
            title="Abort & Dump State"
          >
            <Square className="w-4 h-4 fill-current" />
          </button>
        )}

        <button
          onClick={onReset}
          className="p-1.5 rounded-lg bg-[#0e101b] border border-[#1e293b] text-[#94a3b8] hover:text-white hover:border-[#00f2fe] transition"
          title="Reset DAG State"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={onOpenPresets}
          className="p-1.5 rounded-lg bg-[#0e101b] border border-[#1e293b] text-[#94a3b8] hover:text-[#8b5cf6] hover:border-[#8b5cf6] transition"
          title="Swarm Templates & Presets"
        >
          <Layers className="w-4 h-4" />
        </button>

        <button
          onClick={onOpenSettings}
          className="p-1.5 rounded-lg bg-[#0e101b] border border-[#1e293b] text-[#94a3b8] hover:text-[#00f2fe] hover:border-[#00f2fe] transition"
          title="AI Inference & Key Settings"
        >
          <Settings className="w-4 h-4" />
        </button>

        <div className="h-6 w-px bg-[#1e293b] mx-1" />

        {/* Developer Signature Bar */}
        <a 
          href="https://hsini.dev" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center space-x-2 bg-[#0e101b] border border-[#1e293b] hover:border-[#00f2fe]/50 px-2 py-1 rounded-lg transition-all group"
        >
          <img 
            src="/profile.png" 
            alt="HSINI MOHAMED" 
            className="w-5 h-5 rounded-full object-cover border border-[#00f2fe]/40"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <div className="text-right">
            <span className="text-[10px] font-bold font-mono text-[#00f2fe] group-hover:underline block leading-tight">
              hsini.dev
            </span>
            <span className="text-[9px] text-[#94a3b8] block leading-tight">
              Architect
            </span>
          </div>
        </a>
      </div>
    </header>
  );
};
