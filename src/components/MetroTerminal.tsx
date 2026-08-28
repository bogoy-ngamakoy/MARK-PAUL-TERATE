import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, Play, RefreshCw, Sparkles, Check, ChevronRight } from 'lucide-react';
import { TERMINAL_COMMANDS } from '../data/portfolioData';

interface MetroTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MetroTerminal: React.FC<MetroTerminalProps> = ({ isOpen, onClose }) => {
  const [history, setHistory] = useState<Array<{ command: string; output: string }>>([
    {
      command: 'npx expo start',
      output: TERMINAL_COMMANDS['npx expo start'],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isOpen]);

  if (!isOpen) return null;

  const handleRunCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInputValue('');
      return;
    }

    let output = `Command not recognized: "${trimmed}". Type "help" to view available commands.`;
    if (TERMINAL_COMMANDS[trimmed]) {
      output = TERMINAL_COMMANDS[trimmed];
    } else if (trimmed.toLowerCase() === 'help') {
      output = TERMINAL_COMMANDS['help'];
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
    setInputValue('');
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-3xl h-[560px] bg-slate-950 border border-indigo-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden font-mono text-xs">
        {/* Terminal Header Bar */}
        <div className="h-12 px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={onClose} />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="ml-3 flex items-center gap-1.5 text-slate-300 font-semibold">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              <span>metro-bundler@mark-terente: ~ /workspace</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-bold">
              Hermes: ON (Port 8081)
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Command Suggestions */}
        <div className="px-4 py-2 bg-slate-900/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider shrink-0">Quick Run:</span>
          {['npx expo start', 'npm run android', 'eas build --platform all', 'mark --info', 'help', 'clear'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleRunCommand(cmd)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-300 border border-slate-700 text-[11px] transition-all whitespace-nowrap"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Output Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-slate-300 leading-relaxed no-scrollbar">
          <div className="text-slate-400 text-[11px] pb-2 border-b border-slate-900">
            Welcome to Mark Terente’s React Native Metro Bundler Interactive CLI.
            Type <span className="text-indigo-400 font-bold">help</span> to view commands or click the chips above.
          </div>

          {history.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center gap-2 text-indigo-400 font-bold">
                <span>➜</span>
                <span className="text-emerald-400">mark-terente-apps</span>
                <span className="text-slate-400">$</span>
                <span className="text-white">{item.command}</span>
              </div>
              <pre className="text-slate-300 whitespace-pre-wrap pl-4 border-l border-slate-800 py-1 text-[11px] font-mono leading-relaxed">
                {item.output}
              </pre>
            </div>
          ))}

          <div ref={bottomRef} />
        </div>

        {/* Command Input Field */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleRunCommand(inputValue);
          }}
          className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2"
        >
          <span className="text-indigo-400 font-bold pl-2">➜</span>
          <span className="text-emerald-400 font-bold">$</span>
          <input
            type="text"
            autoFocus
            placeholder="Type command (e.g. npx expo start, mark --info, clear)..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-transparent text-white focus:outline-none text-xs font-mono placeholder:text-slate-500"
          />
          <button
            type="submit"
            className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all shadow-md shadow-indigo-500/20 active:scale-95"
          >
            Execute
          </button>
        </form>
      </div>
    </div>
  );
};
