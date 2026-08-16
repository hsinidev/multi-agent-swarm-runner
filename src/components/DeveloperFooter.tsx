import React from 'react';
import { Globe, Github, Mail, ShieldCheck } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="h-10 bg-[#030305] border-t border-[#1e293b] px-4 flex items-center justify-between text-xs select-none z-20">
      {/* Left Developer Profile */}
      <div className="flex items-center space-x-3">
        <a 
          href="https://hsini.dev" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center space-x-2 group"
        >
          <img 
            src="/profile.png" 
            alt="HSINI MOHAMED" 
            className="w-5 h-5 rounded-full object-cover border border-[#00f2fe]/40"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <span className="font-bold text-white group-hover:text-[#00f2fe] transition">
            HSINI MOHAMED
          </span>
        </a>
        <span className="text-[#64748b]">•</span>
        <span className="text-[#94a3b8] font-mono text-[11px]">
          Lead Systems Architect & Full-Stack Developer
        </span>
      </div>

      {/* Center Links */}
      <div className="hidden md:flex items-center space-x-4 font-mono text-[11px]">
        <a 
          href="https://hsini.dev" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center space-x-1 text-[#00f2fe] hover:underline"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>https://hsini.dev</span>
        </a>
        <a 
          href="https://github.com/hsinidev" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center space-x-1 text-[#94a3b8] hover:text-white transition"
        >
          <Github className="w-3.5 h-3.5" />
          <span>@hsinidev</span>
        </a>
        <a 
          href="mailto:contact@hsini.dev" 
          className="flex items-center space-x-1 text-[#94a3b8] hover:text-white transition"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>contact@hsini.dev</span>
        </a>
      </div>

      {/* Right Architecture & Status Badges */}
      <div className="flex items-center space-x-2 font-mono text-[10px]">
        <span className="flex items-center space-x-1 px-1.5 py-0.5 rounded bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30">
          <ShieldCheck className="w-3 h-3" />
          <span>100% Offline Standalone Operational</span>
        </span>
        <span className="px-1.5 py-0.5 rounded bg-[#0e101b] text-[#94a3b8] border border-[#1e293b]">
          v2.0-SIMD
        </span>
      </div>
    </footer>
  );
};
