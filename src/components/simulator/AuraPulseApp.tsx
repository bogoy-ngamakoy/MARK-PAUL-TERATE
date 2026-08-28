import React, { useState, useEffect } from 'react';
import { Activity, Flame, Footprints, Heart, Moon, Play, Pause, RotateCcw, CheckCircle2, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AuraPulseApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'vitals' | 'workout' | 'history'>('vitals');
  const [heartRate, setHeartRate] = useState(74);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [steps, setSteps] = useState(7842);
  const [stepGoal] = useState(10000);
  const [calories, setCalories] = useState(486);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [workoutSeconds, setWorkoutSeconds] = useState(0);
  const [workoutType, setWorkoutType] = useState('HIIT Cardio');

  // Dynamic heart rate fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const target = isWorkoutActive ? 142 : 72;
        const next = prev + delta + (prev < target ? 1 : -1);
        return Math.max(58, Math.min(178, next));
      });
    }, 1800);
    return () => clearInterval(interval);
  }, [isWorkoutActive]);

  // Workout timer
  useEffect(() => {
    let timer: any;
    if (isWorkoutActive) {
      timer = setInterval(() => {
        setWorkoutSeconds((s) => s + 1);
        setCalories((c) => c + 1);
        setSteps((st) => st + 3);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isWorkoutActive]);

  const handleMeasurePulse = () => {
    setIsMeasuring(true);
    setTimeout(() => {
      setIsMeasuring(false);
      setHeartRate(Math.floor(Math.random() * 15) + 68);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.6 } });
    }, 2000);
  };

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const stepPercent = Math.min(100, Math.round((steps / stepGoal) * 100));

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none text-xs">
      {/* App Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-cyan-500 to-teal-400 flex items-center justify-center text-slate-950 font-bold shadow-sm shadow-cyan-500/20">
            <Activity className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="font-bold text-slate-100 leading-tight">AuraPulse</div>
            <div className="text-[10px] text-cyan-400 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              Sensor Online • 60 FPS
            </div>
          </div>
        </div>
        <button
          onClick={handleMeasurePulse}
          disabled={isMeasuring}
          className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30 active:scale-95 transition-all text-[11px] font-medium"
        >
          {isMeasuring ? 'Scanning...' : 'Sync Sensor'}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar">
        {activeTab === 'vitals' && (
          <>
            {/* Heart Rate Hero Card */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30 relative overflow-hidden shadow-lg shadow-cyan-950/20">
              <div className="flex justify-between items-start">
                <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
                  Live Heart Rate (BPM)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  {isWorkoutActive ? 'Cardio Zone' : 'Resting State'}
                </span>
              </div>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white tracking-tight font-display">
                  {heartRate}
                </span>
                <span className="text-slate-400 text-xs font-mono">BPM</span>
              </div>

              {/* Animated Waveform Curve */}
              <div className="mt-3 h-10 w-full flex items-end gap-1 px-1">
                {[40, 55, 30, 70, 95, 20, 45, 80, 100, 35, 60, 85, 45, 65, 90, 30, 50, 75, 40].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${(h * (heartRate / 80)) * 0.35}px` }}
                    className="flex-1 bg-cyan-400/70 rounded-full transition-all duration-500"
                  />
                ))}
              </div>
            </div>

            {/* Metrics Dual Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {/* Steps */}
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-1">
                  <span className="text-[11px] flex items-center gap-1">
                    <Footprints className="w-3.5 h-3.5 text-emerald-400" />
                    Steps
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">{stepPercent}%</span>
                </div>
                <div className="text-lg font-bold text-slate-100 font-display">
                  {steps.toLocaleString()}
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
                  <div
                    className="bg-emerald-400 h-full rounded-full transition-all duration-700"
                    style={{ width: `${stepPercent}%` }}
                  />
                </div>
                <div className="text-[9px] text-slate-500 mt-1 font-mono">Goal: {stepGoal.toLocaleString()}</div>
              </div>

              {/* Active Calories */}
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-1">
                  <span className="text-[11px] flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    Active Kcal
                  </span>
                  <span className="text-[10px] font-mono text-amber-400">+12%</span>
                </div>
                <div className="text-lg font-bold text-slate-100 font-display">
                  {calories} <span className="text-[10px] font-normal text-slate-400">kcal</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-amber-500 to-orange-400 h-full rounded-full"
                    style={{ width: '65%' }}
                  />
                </div>
                <div className="text-[9px] text-slate-500 mt-1 font-mono">Burn target: 750 kcal</div>
              </div>
            </div>

            {/* Sleep & Recovery Card */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Moon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-200 text-xs">Sleep Recovery</div>
                  <div className="text-[10px] text-slate-400">7h 42m • 92% Sleep Score</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 text-[10px] font-mono">
                Optimal
              </span>
            </div>
          </>
        )}

        {activeTab === 'workout' && (
          <div className="space-y-3">
            {/* Live Workout Controller */}
            <div className="p-4 rounded-2xl bg-gradient-to-b from-cyan-950/50 to-slate-900 border border-cyan-500/30 text-center">
              <div className="text-[11px] text-cyan-400 font-mono tracking-wide uppercase">
                {workoutType} Session
              </div>
              <div className="text-4xl font-extrabold text-white my-3 font-mono tracking-wider">
                {formatTimer(workoutSeconds)}
              </div>

              <div className="grid grid-cols-2 gap-2 text-left bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 mb-3">
                <div>
                  <div className="text-[10px] text-slate-400">Heart Zone</div>
                  <div className="font-bold text-rose-400 text-sm">{heartRate} BPM</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Burned</div>
                  <div className="font-bold text-amber-400 text-sm">+{Math.floor(workoutSeconds * 0.35)} Kcal</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsWorkoutActive(!isWorkoutActive)}
                  className={`flex-1 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all shadow-md ${
                    isWorkoutActive
                      ? 'bg-rose-500 text-white hover:bg-rose-600'
                      : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                  }`}
                >
                  {isWorkoutActive ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause Session
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" /> Start Workout
                    </>
                  )}
                </button>
                {workoutSeconds > 0 && (
                  <button
                    onClick={() => {
                      setIsWorkoutActive(false);
                      setWorkoutSeconds(0);
                    }}
                    className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Workout Presets */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-slate-400 px-1">Select Workout Mode</div>
              {[
                { name: 'HIIT Cardio Burst', duration: '25 min', cal: '~320 kcal', color: 'text-cyan-400' },
                { name: 'Outdoor Trail Running', duration: '40 min', cal: '~480 kcal', color: 'text-emerald-400' },
                { name: 'Hypertrophy Strength', duration: '50 min', cal: '~290 kcal', color: 'text-amber-400' },
              ].map((w, idx) => (
                <button
                  key={idx}
                  onClick={() => setWorkoutType(w.name)}
                  className={`w-full p-2.5 rounded-xl flex items-center justify-between border transition-all text-left ${
                    workoutType === w.name
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-white'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-xs">{w.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {w.duration} • {w.cal}
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-2">
            <div className="text-[11px] font-semibold text-slate-400 px-1">Recent SQLite Activity Logs</div>
            {[
              { title: 'Morning Cardio Run', date: 'Today, 7:15 AM', stats: '5.2 km • 380 kcal', score: '98%' },
              { title: 'Full Body Resistance', date: 'Yesterday, 6:00 PM', stats: '48 min • 310 kcal', score: '94%' },
              { title: 'Recovery Yoga Flow', date: '2 days ago', stats: '30 min • 140 kcal', score: '99%' },
            ].map((log, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <div>
                    <div className="font-semibold text-slate-200">{log.title}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{log.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-cyan-300 text-[11px]">{log.stats}</div>
                  <div className="text-[9px] text-emerald-400">Score: {log.score}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Segmented Tabs */}
      <div className="p-2 border-t border-slate-800/80 bg-slate-900/90 flex justify-around gap-1">
        <button
          onClick={() => setActiveTab('vitals')}
          className={`flex-1 py-1.5 rounded-lg font-medium text-[11px] flex items-center justify-center gap-1 transition-all ${
            activeTab === 'vitals' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-3 h-3" /> Vitals
        </button>
        <button
          onClick={() => setActiveTab('workout')}
          className={`flex-1 py-1.5 rounded-lg font-medium text-[11px] flex items-center justify-center gap-1 transition-all ${
            activeTab === 'workout' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Flame className="w-3 h-3" /> Workout
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-1.5 rounded-lg font-medium text-[11px] flex items-center justify-center gap-1 transition-all ${
            activeTab === 'history' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <CheckCircle2 className="w-3 h-3" /> Logs
        </button>
      </div>
    </div>
  );
};
