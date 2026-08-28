import React from 'react';
import { RotateCw, Bug, Cpu, Layers, Sparkles, Terminal, X, Check } from 'lucide-react';

interface DevMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onReload: () => void;
  showInspector: boolean;
  toggleInspector: () => void;
  showPerfMonitor: boolean;
  togglePerfMonitor: () => void;
  openCodeView: () => void;
  openMetro: () => void;
}

export const ReactNativeDevMenu: React.FC<DevMenuProps> = ({
  isOpen,
  onClose,
  onReload,
  showInspector,
  toggleInspector,
  showPerfMonitor,
  togglePerfMonitor,
  openCodeView,
  openMetro,
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-[280px] bg-slate-900 border border-indigo-500/40 rounded-2xl p-4 shadow-2xl space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Sparkles className="w-3 h-3" />
            </div>
            <span className="font-bold text-xs text-white">React Native Dev Menu</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="space-y-1.5 text-xs">
          <button
            onClick={() => {
              onReload();
              onClose();
            }}
            className="w-full p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 flex items-center justify-between text-left transition-all"
          >
            <span className="flex items-center gap-2">
              <RotateCw className="w-3.5 h-3.5 text-indigo-400" />
              Reload JS Bundle (r)
            </span>
          </button>

          <button
            onClick={() => {
              toggleInspector();
              onClose();
            }}
            className="w-full p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 flex items-center justify-between text-left transition-all"
          >
            <span className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              Toggle Element Inspector
            </span>
            {showInspector && <Check className="w-3.5 h-3.5 text-indigo-400" />}
          </button>

          <button
            onClick={() => {
              togglePerfMonitor();
              onClose();
            }}
            className="w-full p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 flex items-center justify-between text-left transition-all"
          >
            <span className="flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              Toggle Hermes Perf Monitor
            </span>
            {showPerfMonitor && <Check className="w-3.5 h-3.5 text-indigo-400" />}
          </button>

          <button
            onClick={() => {
              openCodeView();
              onClose();
            }}
            className="w-full p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 flex items-center justify-between text-left transition-all"
          >
            <span className="flex items-center gap-2">
              <Bug className="w-3.5 h-3.5 text-amber-400" />
              Inspect Screen TypeScript Code
            </span>
          </button>

          <button
            onClick={() => {
              openMetro();
              onClose();
            }}
            className="w-full p-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 flex items-center justify-between text-left transition-all"
          >
            <span className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5" />
              Open Metro CLI Terminal
            </span>
          </button>
        </div>

        <div className="text-[10px] text-center text-slate-500 font-mono pt-1">
          Hermes v0.12 • New Architecture Fabric JSI
        </div>
      </div>
    </div>
  );
};
