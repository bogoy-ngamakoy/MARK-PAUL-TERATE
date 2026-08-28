import React, { useState, useEffect } from 'react';
import { Wifi, BatteryMedium, Signal, RefreshCw, Smartphone, Layers, Terminal, Sparkles, Moon, Sun, SmartphoneNfc } from 'lucide-react';
import { AuraPulseApp } from './AuraPulseApp';
import { QuickBiteApp } from './QuickBiteApp';
import { NovaPayApp } from './NovaPayApp';
import { ZenithChatApp } from './ZenithChatApp';
import { TaskFlowApp } from './TaskFlowApp';
import { ReactNativeDevMenu } from './ReactNativeDevMenu';
import { AppId, DeviceType } from '../../types';
import { MOBILE_PROJECTS } from '../../data/portfolioData';

interface PhoneFrameProps {
  selectedApp: AppId;
  onSelectApp: (app: AppId) => void;
  deviceType: DeviceType;
  onSelectDevice: (device: DeviceType) => void;
  onOpenCode: () => void;
  onOpenMetro: () => void;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  selectedApp,
  onSelectApp,
  deviceType,
  onSelectDevice,
  onOpenCode,
  onOpenMetro,
}) => {
  const [currentTime, setCurrentTime] = useState('9:41');
  const [batteryLevel] = useState(98);
  const [isReloading, setIsReloading] = useState(false);
  const [showDevMenu, setShowDevMenu] = useState(false);
  const [showInspector, setShowInspector] = useState(false);
  const [showPerfMonitor, setShowPerfMonitor] = useState(false);
  const [fps, setFps] = useState(60);

  // Time ticker
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  // Slight FPS oscillation around 59.8 - 60.0
  useEffect(() => {
    if (showPerfMonitor) {
      const interval = setInterval(() => {
        setFps(+(59.4 + Math.random() * 0.6).toFixed(1));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [showPerfMonitor]);

  const handleReload = () => {
    setIsReloading(true);
    setTimeout(() => {
      setIsReloading(false);
    }, 450);
  };

  const currentProject = MOBILE_PROJECTS.find((p) => p.id === selectedApp) || MOBILE_PROJECTS[0];

  // Device sizing constraints
  const getDeviceDimensions = () => {
    switch (deviceType) {
      case 'pixel':
        return 'w-[340px] h-[690px] rounded-[48px]';
      case 'tablet':
        return 'w-[440px] h-[640px] rounded-[36px]';
      case 'iphone':
      default:
        return 'w-[340px] h-[690px] rounded-[52px]';
    }
  };

  return (
    <div className="flex flex-col items-center select-none">
      {/* Top Simulator Control Bar */}
      <div className="w-full max-w-[440px] flex items-center justify-between mb-4 px-2 py-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-lg">
        {/* Device Switcher */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onSelectDevice('iphone')}
            className={`px-2.5 py-1 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              deviceType === 'iphone'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">iPhone 16 Pro</span>
            <span className="sm:hidden">iOS</span>
          </button>

          <button
            onClick={() => onSelectDevice('pixel')}
            className={`px-2.5 py-1 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              deviceType === 'pixel'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <SmartphoneNfc className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Pixel 9 Pro</span>
            <span className="sm:hidden">Android</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={handleReload}
            title="Fast Refresh (Reload JS)"
            className="p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all active:scale-95"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isReloading ? 'animate-spin text-indigo-400' : ''}`} />
          </button>

          <button
            onClick={() => setShowDevMenu(true)}
            title="React Native Dev Menu (Shake device)"
            className="px-2 py-1 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/25 transition-all text-xs font-mono font-semibold flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3" />
            Dev Menu
          </button>
        </div>
      </div>

      {/* Outer Phone Shell with metallic rim */}
      <div className="relative p-3 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 rounded-[56px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_0_2px_rgba(255,255,255,0.1)] transition-all duration-300">
        {/* Hardware side buttons (iPhone / Pixel style) */}
        {/* Left: Volume Up/Down & Action Button */}
        <div className="absolute -left-[5px] top-28 w-[5px] h-9 bg-slate-700 rounded-l-md" />
        <div className="absolute -left-[5px] top-44 w-[5px] h-12 bg-slate-700 rounded-l-md" />
        <div className="absolute -left-[5px] top-60 w-[5px] h-12 bg-slate-700 rounded-l-md" />
        {/* Right: Power / Sleep Button */}
        <div className="absolute -right-[5px] top-36 w-[5px] h-16 bg-slate-700 rounded-r-md" />

        {/* Screen Frame Container */}
        <div
          className={`relative bg-slate-950 overflow-hidden shadow-inner border-[5px] border-slate-950 flex flex-col ${getDeviceDimensions()}`}
        >
          {/* Status Bar */}
          <div className="h-10 w-full px-6 flex items-center justify-between text-[11px] font-semibold text-slate-200 z-40 bg-slate-950/80 backdrop-blur-sm select-none">
            <span className="font-mono tracking-tight">{currentTime}</span>

            {/* Dynamic Island / Camera Pill */}
            {deviceType === 'iphone' ? (
              <div className="h-5 px-3 bg-black border border-slate-800/80 rounded-full flex items-center justify-center gap-2 shadow-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700/60" />
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/80 animate-pulse" />
              </div>
            ) : (
              <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-800" />
            )}

            {/* Status Icons */}
            <div className="flex items-center gap-1.5 text-slate-300">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <div className="flex items-center gap-0.5 font-mono text-[10px]">
                <BatteryMedium className="w-3.5 h-3.5 text-emerald-400" />
                <span>{batteryLevel}%</span>
              </div>
            </div>
          </div>

          {/* Perf Monitor Overlay (if enabled) */}
          {showPerfMonitor && (
            <div className="absolute top-11 right-3 z-50 p-2 rounded-xl bg-black/90 border border-cyan-500/50 text-[9px] font-mono text-cyan-300 shadow-2xl pointer-events-none space-y-0.5">
              <div className="flex justify-between gap-3">
                <span className="text-slate-400">UI Thread:</span>
                <span className="font-bold text-emerald-400">{fps} FPS</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-400">JS Thread:</span>
                <span className="font-bold text-emerald-400">60.0 FPS</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-400">Hermes RAM:</span>
                <span className="text-amber-400">46.8 MB</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-400">Fabric JSI:</span>
                <span className="text-cyan-400">ENABLED</span>
              </div>
            </div>
          )}

          {/* Element Inspector Overlay (if enabled) */}
          {showInspector && (
            <div className="absolute top-11 left-3 z-50 p-2 rounded-xl bg-purple-950/90 border border-purple-500/60 text-[9px] font-mono text-purple-200 shadow-2xl pointer-events-none">
              <div className="font-bold text-purple-300 mb-0.5">&lt;ScreenContainer flex=1&gt;</div>
              <div className="text-slate-400">• NativeID: root-view</div>
              <div className="text-slate-400">• Layout: 340 × 640 dp</div>
              <div className="text-slate-400">• Reanimated: Active Worklet</div>
            </div>
          )}

          {/* Screen Content / Active App Container */}
          <div className="flex-1 relative overflow-hidden bg-slate-950">
            {isReloading ? (
              <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center space-y-3 z-30">
                <div className="w-10 h-10 border-3 border-indigo-500/20 border-t-indigo-400 rounded-full animate-spin" />
                <div className="font-mono text-xs text-indigo-400">Reloading Hermes JS Bundle...</div>
              </div>
            ) : (
              <>
                {selectedApp === 'aurapulse' && <AuraPulseApp />}
                {selectedApp === 'quickbite' && <QuickBiteApp />}
                {selectedApp === 'novapay' && <NovaPayApp />}
                {selectedApp === 'zenithchat' && <ZenithChatApp />}
                {selectedApp === 'taskflow' && <TaskFlowApp />}
              </>
            )}
          </div>

          {/* React Native Bottom App Switcher Bar inside the phone */}
          <div className="h-13 bg-slate-900 border-t border-slate-800/80 px-2 flex items-center justify-around z-40 select-none">
            {MOBILE_PROJECTS.map((project) => {
              const isSelected = selectedApp === project.id;
              return (
                <button
                  key={project.id}
                  onClick={() => onSelectApp(project.id)}
                  title={`Launch ${project.name}`}
                  className={`flex flex-col items-center py-1 px-1.5 rounded-xl transition-all relative ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full mb-1 transition-all"
                    style={{
                      backgroundColor: isSelected ? project.color : '#475569',
                      boxShadow: isSelected ? `0 0 8px ${project.color}` : 'none',
                    }}
                  />
                  <span className="text-[9px] font-semibold tracking-tight">{project.name}</span>
                </button>
              );
            })}
          </div>

          {/* Home Indicator Bar */}
          <div className="h-4 bg-slate-900 flex items-center justify-center pb-1 z-40">
            <div className="w-32 h-1 bg-slate-600 rounded-full hover:bg-slate-400 transition-colors cursor-pointer" />
          </div>

          {/* Dev Menu Modal */}
          <ReactNativeDevMenu
            isOpen={showDevMenu}
            onClose={() => setShowDevMenu(false)}
            onReload={handleReload}
            showInspector={showInspector}
            toggleInspector={() => setShowInspector(!showInspector)}
            showPerfMonitor={showPerfMonitor}
            togglePerfMonitor={() => setShowPerfMonitor(!showPerfMonitor)}
            openCodeView={onOpenCode}
            openMetro={onOpenMetro}
          />
        </div>
      </div>

      {/* Simulator Quick Legend */}
      <div className="mt-4 flex items-center gap-3 text-xs text-slate-400 font-mono">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Active App: <strong className="text-slate-200">{currentProject.name}</strong>
        </span>
        <span>•</span>
        <button
          onClick={onOpenCode}
          className="text-indigo-400 hover:underline flex items-center gap-1"
        >
          View TypeScript Source &gt;
        </button>
      </div>
    </div>
  );
};
