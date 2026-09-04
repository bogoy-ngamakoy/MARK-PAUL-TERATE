import React from 'react';
import { Smartphone, Sparkles, Terminal, ArrowRight, Download, CheckCircle2, Cpu, Zap, Layers, ShieldCheck, QrCode } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
  onJumpToSimulator: () => void;
  onOpenQr: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume, onJumpToSimulator, onOpenQr }) => {
  return (
    <section className="relative pt-12 pb-20 overflow-hidden">
      {/* Background Subtle Grid & Indigo Ambient Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Status & Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span>React Native Specialist</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300 font-normal">{PERSONAL_INFO.university}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-display leading-[1.1]">
            {PERSONAL_INFO.name}
            <span className="block text-2xl sm:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-slate-200 mt-2">
              Building 60 FPS Native Mobile Apps
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Architecting high-performance, accessible, and beautiful cross-platform iOS & Android applications with Reanimated 3 worklets, offline SQLite synchronization, and production-ready Expo pipelines that feel truly native.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              onClick={onJumpToSimulator}
              className="px-7 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25 active:scale-95 flex items-center gap-2 text-sm"
            >
              <Smartphone className="w-4 h-4" />
              Test Live Simulator
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenQr}
              className="px-6 py-3.5 bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 hover:text-white font-bold rounded-xl transition-all border border-indigo-500/30 active:scale-95 flex items-center gap-2 text-sm shadow-md"
            >
              <Smartphone className="w-4 h-4 text-indigo-400" />
              Expo Go & Phone (QR)
            </button>

            <button
              onClick={onOpenResume}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all border border-slate-700 active:scale-95 flex items-center gap-2 text-sm"
            >
              <Download className="w-4 h-4 text-indigo-400" />
              Download CV
            </button>
          </div>

          {/* Key Tech Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs font-mono text-slate-400">
            <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-indigo-400" /> Reanimated 3
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Hermes Bytecode
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" /> Expo Router v4
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" /> 100% TypeScript
            </span>
          </div>
        </div>

        {/* Sleek Stats Divider Section */}
        <div className="mt-14 max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-6 sm:gap-10 p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <div className="hidden sm:block w-px h-10 bg-slate-800" />}
              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-bold text-white font-display">
                  {stat.value}
                </span>
                <span className="text-[11px] uppercase text-slate-400 font-bold tracking-tighter mt-0.5">
                  {stat.label}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
