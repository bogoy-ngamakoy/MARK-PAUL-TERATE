import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  QrCode,
  X,
  Smartphone,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Terminal,
  Layers,
  Play,
  Cpu,
  Zap,
} from 'lucide-react';
import { MOBILE_PROJECTS } from '../data/portfolioData';
import { AppId } from '../types';

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAppId?: AppId;
}

export const QrModal: React.FC<QrModalProps> = ({
  isOpen,
  onClose,
  initialAppId = 'aurapulse',
}) => {
  const [activeTab, setActiveTab] = useState<'expo' | 'web' | 'cli'>('expo');
  const [selectedAppId, setSelectedAppId] = useState<AppId>(initialAppId);
  const [copied, setCopied] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);

  if (!isOpen) return null;

  const currentProject =
    MOBILE_PROJECTS.find((p) => p.id === selectedAppId) || MOBILE_PROJECTS[0];

  // URLs for Expo and Web
  const expoSnackUrl =
    currentProject.expoSnackUrl || `https://snack.expo.dev/@markterante/${currentProject.id}`;
  // Deep link format for Expo Go
  const expoGoDeepLink = expoSnackUrl.replace(/^https:\/\//, 'exp://');

  const currentWebUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : 'https://ais-dev-gxlcuznhd7noitjyzyw3ac-804863663750.asia-southeast1.run.app';

  const activeQrValue = activeTab === 'expo' ? expoSnackUrl : currentWebUrl;

  const handleCopyLink = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyCommand = (cmd: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cmd);
      setCopiedCommand(true);
      setTimeout(() => setCopiedCommand(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-white font-display">
                  Run on Phone & Expo
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-mono font-bold">
                  Expo SDK 52
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Launch Mark Terante’s React Native apps on your physical device
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-5 pt-3 pb-0 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2">
          <button
            onClick={() => setActiveTab('expo')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 ${
              activeTab === 'expo'
                ? 'border-indigo-500 text-white bg-slate-900'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            Expo Go (Native App)
          </button>
          <button
            onClick={() => setActiveTab('web')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 ${
              activeTab === 'web'
                ? 'border-indigo-500 text-white bg-slate-900'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <QrCode className="w-3.5 h-3.5 text-indigo-400" />
            Web Browser (No Install)
          </button>
          <button
            onClick={() => setActiveTab('cli')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 ${
              activeTab === 'cli'
                ? 'border-indigo-500 text-white bg-slate-900'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            Expo CLI
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-4">
          {activeTab === 'expo' && (
            <>
              {/* App Selector Pills */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                  Select React Native App to Test:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {MOBILE_PROJECTS.map((proj) => {
                    const isSelected = proj.id === selectedAppId;
                    return (
                      <button
                        key={proj.id}
                        onClick={() => setSelectedAppId(proj.id)}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                            : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: proj.color }}
                        />
                        <span>{proj.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* QR Code Presentation */}
              <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="p-3 rounded-xl bg-white shadow-xl shadow-indigo-500/10 shrink-0">
                  <QRCodeSVG
                    value={activeQrValue}
                    size={150}
                    level="H"
                    includeMargin={false}
                    fgColor="#0f172a"
                    bgColor="#ffffff"
                  />
                </div>

                <div className="space-y-2 text-left">
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-bold uppercase text-slate-950 font-mono"
                      style={{ backgroundColor: currentProject.color }}
                    >
                      {currentProject.name}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {currentProject.demoMetrics.fps} • Hermes
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    Scan with <strong className="text-white">Expo Go</strong> (Android) or the{' '}
                    <strong className="text-white">Camera app</strong> (iOS) to run this app natively on your device.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={expoSnackUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Open in Expo Snack
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <a
                      href={expoGoDeepLink}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 active:scale-95 transition-all"
                      title="Open in Expo Go App"
                    >
                      <Smartphone className="w-3 h-3 text-indigo-400" />
                      Launch in Expo Go
                    </a>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Instructions */}
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-xs">
                <div className="font-bold text-slate-300 text-[11px] font-mono uppercase tracking-wider flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-indigo-400" />
                  How to test on your phone in 3 steps:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-400">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800/80">
                    <span className="font-bold text-indigo-400 block mb-0.5">1. Get Expo Go</span>
                    Install the free <strong>Expo Go</strong> app from the App Store or Google Play.
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800/80">
                    <span className="font-bold text-indigo-400 block mb-0.5">2. Scan Code</span>
                    Scan the QR code above with Expo Go (Android) or Camera (iOS).
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800/80">
                    <span className="font-bold text-indigo-400 block mb-0.5">3. Live 60 FPS</span>
                    The React Native app runs with native gesture physics & sound!
                  </div>
                </div>
              </div>

              {/* Expo URL Bar */}
              <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2 text-left">
                <span className="text-xs font-mono text-slate-400 truncate flex-1 pl-1">
                  {expoSnackUrl}
                </span>
                <button
                  onClick={() => handleCopyLink(expoSnackUrl)}
                  className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors border border-slate-700 active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-indigo-400" />
                      <span>Copy URL</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}

          {activeTab === 'web' && (
            <div className="text-center space-y-4">
              <div className="inline-block p-4 rounded-2xl bg-white shadow-xl shadow-indigo-500/10 border-4 border-indigo-500/20">
                <QRCodeSVG
                  value={currentWebUrl}
                  size={180}
                  level="H"
                  includeMargin={false}
                  fgColor="#0f172a"
                  bgColor="#ffffff"
                />
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-sm text-white">Direct Web Mobile Preview</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Scan with your phone camera or browser QR reader. Opens Mark Terante’s responsive portfolio with the live phone simulator directly in mobile Safari or Chrome without installing anything.
                </p>
              </div>

              <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2 text-left">
                <span className="text-xs font-mono text-slate-400 truncate flex-1 pl-1">
                  {currentWebUrl}
                </span>
                <button
                  onClick={() => handleCopyLink(currentWebUrl)}
                  className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors border border-slate-700 active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-indigo-400" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'cli' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-[11px]">
                  <span className="flex items-center gap-1.5 text-indigo-400 font-bold">
                    <Terminal className="w-3.5 h-3.5" />
                    Clone & Run in Expo CLI
                  </span>
                  <button
                    onClick={() =>
                      handleCopyCommand(
                        `git clone ${currentProject.githubUrl}\ncd ${currentProject.id}\nnpx expo install\nnpx expo start --tunnel`
                      )
                    }
                    className="hover:text-white flex items-center gap-1 text-slate-400 transition-colors"
                  >
                    {copiedCommand ? (
                      <span className="text-emerald-400">Copied!</span>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Commands</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-slate-300 text-[11px] overflow-x-auto p-2.5 rounded-lg bg-slate-900 border border-slate-800 leading-relaxed">
                  <code>{`# 1. Clone repository
git clone ${currentProject.githubUrl}
cd ${currentProject.id}

# 2. Install Expo SDK 52 dependencies
npx expo install

# 3. Start Expo development server with tunnel (for real devices)
npx expo start --tunnel`}</code>
                </pre>
              </div>

              {/* Expo Config Preview */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                <div className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                  Expo Project Configuration:
                </div>
                <div>• Expo SDK: <span className="text-indigo-300">52.0.0</span></div>
                <div>• React Native: <span className="text-indigo-300">0.76 (New Architecture enabled)</span></div>
                <div>• JS Engine: <span className="text-indigo-300">Hermes Engine (V8 Bytecode)</span></div>
                <div>• EAS Project: <span className="text-indigo-300">com.markterante.portfolio</span></div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="px-5 py-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            Tested on iPhone 16 Pro & Pixel 9 Pro
          </span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-white font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
