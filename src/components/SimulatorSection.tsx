import React, { useState } from 'react';
import { PhoneFrame } from './simulator/PhoneFrame';
import { MOBILE_PROJECTS } from '../data/portfolioData';
import { AppId, DeviceType } from '../types';
import { Code2, Cpu, Sparkles, Check, Copy, ExternalLink, Smartphone, Terminal, Zap, ShieldCheck, Flame, Utensils, CreditCard, MessageSquare, CheckSquare, QrCode, Play } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';

interface SimulatorSectionProps {
  selectedApp: AppId;
  onSelectApp: (app: AppId) => void;
  onOpenMetro: () => void;
  onOpenQr?: () => void;
}

export const SimulatorSection: React.FC<SimulatorSectionProps> = ({
  selectedApp,
  onSelectApp,
  onOpenMetro,
  onOpenQr,
}) => {
  const [deviceType, setDeviceType] = useState<DeviceType>('iphone');
  const [activeRightTab, setActiveRightTab] = useState<'architecture' | 'code' | 'expo'>('architecture');
  const [copied, setCopied] = useState(false);
  const [copiedExpoCmd, setCopiedExpoCmd] = useState(false);

  const currentProject = MOBILE_PROJECTS.find((p) => p.id === selectedApp) || MOBILE_PROJECTS[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentProject.sampleCodeSnippet.code);
    setCopied(true);
    confetti({ particleCount: 20, spread: 40, origin: { y: 0.7 } });
    setTimeout(() => setCopied(false), 2000);
  };

  const getProjectIcon = (id: AppId) => {
    switch (id) {
      case 'aurapulse': return <Zap className="w-4 h-4 text-cyan-400" />;
      case 'quickbite': return <Utensils className="w-4 h-4 text-orange-400" />;
      case 'novapay': return <CreditCard className="w-4 h-4 text-purple-400" />;
      case 'zenithchat': return <MessageSquare className="w-4 h-4 text-emerald-400" />;
      case 'taskflow': return <CheckSquare className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <section id="simulator" className="py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Smartphone className="w-3.5 h-3.5" />
            Interactive Mobile Simulator Lab
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
            Live React Native App Simulator
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Interact directly with Mark Terante’s production-grade mobile applications. Test gestures, check live telemetry, and inspect the underlying TypeScript & Reanimated codebase.
          </p>
          {onOpenQr && (
            <div className="pt-1">
              <button
                onClick={onOpenQr}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 hover:text-white text-xs font-semibold transition-all shadow-sm active:scale-95"
              >
                <QrCode className="w-3.5 h-3.5 text-indigo-400" />
                <span>Want to test directly on your phone? Scan QR Code</span>
              </button>
            </div>
          )}
        </div>

        {/* Apps Navigation Selector Ribbon */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2 no-scrollbar">
          {MOBILE_PROJECTS.map((proj) => {
            const isSelected = selectedApp === proj.id;
            return (
              <button
                key={proj.id}
                onClick={() => onSelectApp(proj.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all whitespace-nowrap border ${
                  isSelected
                    ? 'bg-slate-900 border-indigo-500/60 text-white shadow-lg shadow-indigo-500/10'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {getProjectIcon(proj.id)}
                <span>{proj.name}</span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: isSelected ? proj.color : '#475569' }}
                />
              </button>
            );
          })}
        </div>

        {/* Dual Column Layout: Simulator on Left, Deep Dive & Code on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Phone Simulator (lg:col-span-5) */}
          <div className="lg:col-span-5 flex justify-center">
            <PhoneFrame
              selectedApp={selectedApp}
              onSelectApp={onSelectApp}
              deviceType={deviceType}
              onSelectDevice={setDeviceType}
              onOpenCode={() => setActiveRightTab('code')}
              onOpenMetro={onOpenMetro}
            />
          </div>

          {/* Column 2: Architecture & Code Inspector (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-5">
            {/* App Overview Card */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
              {/* Header Details */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-slate-950 font-black shadow-lg"
                    style={{ backgroundColor: currentProject.color }}
                  >
                    {getProjectIcon(currentProject.id)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white font-display">
                        {currentProject.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-400 font-bold">
                        {currentProject.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{currentProject.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    onClick={() => setActiveRightTab('architecture')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      activeRightTab === 'architecture'
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Architecture
                  </button>
                  <button
                    onClick={() => setActiveRightTab('code')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      activeRightTab === 'code'
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Source Code
                  </button>
                  <button
                    onClick={() => setActiveRightTab('expo')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      activeRightTab === 'expo'
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                        : 'bg-slate-800 text-indigo-300 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    Expo Go & Snack
                  </button>
                </div>
              </div>

              {/* Performance Benchmarks Matrix */}
              <div className="grid grid-cols-3 gap-3 my-5">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <div className="text-[11px] text-slate-400 font-mono">Frame Rate</div>
                  <div className="text-lg font-bold text-emerald-400 font-display mt-0.5">
                    {currentProject.demoMetrics.fps}
                  </div>
                  <div className="text-[10px] text-slate-500">Reanimated Worklets</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <div className="text-[11px] text-slate-400 font-mono">Bundle Size</div>
                  <div className="text-lg font-bold text-indigo-400 font-display mt-0.5">
                    {currentProject.demoMetrics.bundleSize}
                  </div>
                  <div className="text-[10px] text-slate-500">Hermes Bytecode</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <div className="text-[11px] text-slate-400 font-mono">Startup TTI</div>
                  <div className="text-lg font-bold text-purple-400 font-display mt-0.5">
                    {currentProject.demoMetrics.startupTime}
                  </div>
                  <div className="text-[10px] text-slate-500">Instant Splash</div>
                </div>
              </div>

              {/* Tab 1: Architecture Highlights */}
              {activeRightTab === 'architecture' && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                      Engineering & Native Architecture
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentProject.architectureHighlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5"
                        >
                          <div className="mt-0.5 w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                          <span className="text-xs text-slate-300 leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                      Modules & Dependencies
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {currentProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Code Viewer */}
              {activeRightTab === 'code' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-3.5 py-2 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono">
                    <span className="text-indigo-400 flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" />
                      src/screens/{currentProject.sampleCodeSnippet.filename}
                    </span>
                    <button
                      onClick={handleCopyCode}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1 transition-all"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Snippet</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono overflow-x-auto max-h-[360px] leading-relaxed">
                    <code>{currentProject.sampleCodeSnippet.code}</code>
                  </pre>
                </div>
              )}

              {/* Tab 3: Expo Go & Snack Hub */}
              {activeRightTab === 'expo' && (
                <div className="space-y-4">
                  {/* Expo Badges & Summary */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 font-mono font-bold text-[11px]">
                        Expo SDK 52
                      </span>
                      <span className="text-slate-400 font-mono text-[11px]">
                        React Native 0.76 • Hermes V8
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-semibold">
                      New Architecture Enabled
                    </span>
                  </div>

                  {/* QR Presentation for Mobile */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-white shadow-lg shrink-0">
                      <QRCodeSVG
                        value={currentProject.expoSnackUrl || `https://snack.expo.dev/@markterante/${currentProject.id}`}
                        size={130}
                        level="H"
                        includeMargin={false}
                        fgColor="#0f172a"
                        bgColor="#ffffff"
                      />
                    </div>
                    <div className="space-y-2 text-left">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                        Scan with Expo Go App
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Open the <strong>Expo Go</strong> app on Android or the <strong>Camera</strong> app on iOS to run <strong className="text-white">{currentProject.name}</strong> directly on your physical device.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <a
                          href={currentProject.expoSnackUrl || `https://snack.expo.dev/@markterante/${currentProject.id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          Launch in Expo Snack
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href={(currentProject.expoSnackUrl || `https://snack.expo.dev/@markterante/${currentProject.id}`).replace(/^https:\/\//, 'exp://')}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 active:scale-95 transition-all"
                        >
                          <Smartphone className="w-3 h-3 text-indigo-400" />
                          Launch in Expo Go
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* CLI Quick Command */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 font-mono text-xs">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span className="flex items-center gap-1 text-indigo-400 font-bold">
                        <Terminal className="w-3 h-3" />
                        Expo CLI Command
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(`npx expo start --tunnel`);
                          setCopiedExpoCmd(true);
                          setTimeout(() => setCopiedExpoCmd(false), 2000);
                        }}
                        className="hover:text-white flex items-center gap-1 text-slate-400 transition-colors"
                      >
                        {copiedExpoCmd ? (
                          <span className="text-emerald-400">Copied!</span>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Command</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-2 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-300 text-[11px] overflow-x-auto">
                      <code>npx expo start --tunnel</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Helper Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950/40 border border-indigo-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Want to inspect the Metro bundler?</div>
                  <div className="text-[11px] text-slate-400">Run CLI commands and test Hermes build outputs.</div>
                </div>
              </div>
              <button
                onClick={onOpenMetro}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-mono font-semibold border border-slate-700 transition-all"
              >
                Launch Metro CLI &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
