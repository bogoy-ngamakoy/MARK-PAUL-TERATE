import React, { useState } from 'react';
import { Cpu, Zap, Layers, ArrowRight, ShieldCheck, CheckCircle2, Box, Code2 } from 'lucide-react';

export const ArchitectureDiagram: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'jsi' | 'fabric' | 'turbo' | 'hermes'>('jsi');

  const layers = [
    {
      id: 'hermes',
      title: 'Hermes Bytecode Engine',
      subtitle: 'Ahead-of-Time JS Compilation',
      icon: <Cpu className="w-4 h-4 text-amber-400" />,
      desc: 'Optimized JavaScript engine tuned for mobile. Compiles JS into bytecode at build time, shrinking startup TTI and memory footprint.',
    },
    {
      id: 'jsi',
      title: 'JSI (JavaScript Interface)',
      subtitle: 'Zero-Bridge Direct C++ Host Access',
      icon: <Zap className="w-4 h-4 text-cyan-400" />,
      desc: 'Replaces the asynchronous JSON bridge. Allows JS code to hold references to C++ Host Objects directly, enabling 60fps synchronous animations.',
    },
    {
      id: 'fabric',
      title: 'Fabric UI Manager',
      subtitle: 'Thread-Safe Concurrent Rendering',
      icon: <Layers className="w-4 h-4 text-purple-400" />,
      desc: 'Renders React component trees synchronously onto native UIKit and Android Views with seamless priority queues and smooth gesture tracking.',
    },
    {
      id: 'turbo',
      title: 'TurboModules',
      subtitle: 'On-Demand Native Loading',
      icon: <Box className="w-4 h-4 text-emerald-400" />,
      desc: 'Initializes native hardware modules (Biometrics, Bluetooth, SQLite) on-demand when called rather than all at startup.',
    },
  ];

  return (
    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-2">
        <div>
          <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            React Native 0.76+ New Architecture Deep Dive
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            How Mark Terente designs applications for native-level responsiveness and zero frame drops.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-bold uppercase tracking-wider self-start sm:self-auto">
          Fabric & JSI Worklets
        </span>
      </div>

      {/* Visual Flow Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6">
        {layers.map((layer) => {
          const isSelected = activeLayer === layer.id;
          return (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(layer.id as any)}
              className={`p-4 rounded-xl text-left border transition-all relative overflow-hidden ${
                isSelected
                  ? 'bg-slate-800 border-indigo-500/60 shadow-lg shadow-indigo-950/40'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500" />
              )}
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  {layer.icon}
                </div>
                {isSelected && (
                  <span className="text-[10px] font-mono text-indigo-400 font-bold">Active</span>
                )}
              </div>
              <div className="font-bold text-xs text-white">{layer.title}</div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">{layer.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Detail description banner */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
          <Zap className="w-4 h-4" />
        </div>
        <div>
          <div className="font-bold text-xs text-indigo-400 font-mono">
            {layers.find((l) => l.id === activeLayer)?.title}
          </div>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {layers.find((l) => l.id === activeLayer)?.desc}
          </p>
        </div>
      </div>
    </div>
  );
};
