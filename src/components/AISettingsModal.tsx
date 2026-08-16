import React, { useState } from 'react';
import { X, Settings, Key, Server, Check } from 'lucide-react';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [geminiKey, setGeminiKey] = useState(localStorage.getItem('SWARM_GEMINI_KEY') || '');
  const [openAiKey, setOpenAiKey] = useState(localStorage.getItem('SWARM_OPENAI_KEY') || '');
  const [ollamaEndpoint, setOllamaEndpoint] = useState(localStorage.getItem('SWARM_OLLAMA_ENDPOINT') || 'http://localhost:11434');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem('SWARM_GEMINI_KEY', geminiKey);
    localStorage.setItem('SWARM_OPENAI_KEY', openAiKey);
    localStorage.setItem('SWARM_OLLAMA_ENDPOINT', ollamaEndpoint);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 select-none">
      <div className="bg-[#0e101b] border border-[#1e293b] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-[#1e293b] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-[#00f2fe]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
              Universal AI Provider Matrix & Keys
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#94a3b8] hover:text-white hover:bg-[#1e293b] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Settings Body */}
        <div className="p-5 space-y-4 text-xs">
          {/* Gemini */}
          <div>
            <label className="text-[#94a3b8] font-mono block mb-1.5 flex items-center space-x-1.5">
              <Key className="w-3.5 h-3.5 text-[#00f2fe]" />
              <span>Google Gemini API Key</span>
            </label>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              className="w-full bg-[#07080f] border border-[#1e293b] rounded-lg px-3 py-2 text-white font-mono placeholder-[#64748b] focus:outline-none focus:border-[#00f2fe]"
            />
          </div>

          {/* OpenAI */}
          <div>
            <label className="text-[#94a3b8] font-mono block mb-1.5 flex items-center space-x-1.5">
              <Key className="w-3.5 h-3.5 text-[#10b981]" />
              <span>OpenAI API Key (GPT-4o)</span>
            </label>
            <input
              type="password"
              placeholder="sk-proj-..."
              value={openAiKey}
              onChange={(e) => setOpenAiKey(e.target.value)}
              className="w-full bg-[#07080f] border border-[#1e293b] rounded-lg px-3 py-2 text-white font-mono placeholder-[#64748b] focus:outline-none focus:border-[#10b981]"
            />
          </div>

          {/* Local Ollama */}
          <div>
            <label className="text-[#94a3b8] font-mono block mb-1.5 flex items-center space-x-1.5">
              <Server className="w-3.5 h-3.5 text-[#8b5cf6]" />
              <span>Local Ollama Host Socket (Air-Gapped)</span>
            </label>
            <input
              type="text"
              placeholder="http://localhost:11434"
              value={ollamaEndpoint}
              onChange={(e) => setOllamaEndpoint(e.target.value)}
              className="w-full bg-[#07080f] border border-[#1e293b] rounded-lg px-3 py-2 text-white font-mono placeholder-[#64748b] focus:outline-none focus:border-[#8b5cf6]"
            />
          </div>

          <div className="p-3 bg-[#07080f] border border-[#1e293b] rounded-lg text-[11px] text-[#94a3b8] leading-relaxed">
            💡 <strong className="text-white">Offline Air-Gapped Resilience:</strong> If cloud API keys are empty, all swarm nodes automatically execute via the local embedded Tokio worker pool and local Ollama.
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#1e293b] flex items-center justify-end space-x-2 bg-[#07080f]">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg border border-[#1e293b] text-white hover:bg-[#1e293b] font-mono text-xs transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 rounded-lg bg-[#00f2fe] text-black font-bold font-mono text-xs hover:bg-[#00d0dc] flex items-center space-x-1.5 transition glow-cyan"
          >
            {saved ? <Check className="w-3.5 h-3.5" /> : null}
            <span>{saved ? 'Saved!' : 'Save Settings'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
