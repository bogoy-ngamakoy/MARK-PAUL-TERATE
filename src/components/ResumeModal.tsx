import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, Phone, MapPin, Globe, CheckCircle2, GraduationCap, Briefcase } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE_EDUCATION, SKILL_CATEGORIES } from '../data/portfolioData';
import confetti from 'canvas-confetti';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.6 } });
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden my-auto">
        {/* Modal Top Action Bar */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-white">Curriculum Vitae</span>
            <span className="text-xs font-mono text-indigo-400 font-semibold">• {PERSONAL_INFO.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-slate-950 text-slate-200 space-y-8 font-sans">
          {/* Resume Header */}
          <div className="border-b border-slate-800 pb-6">
            <h1 className="text-3xl font-black text-white font-display">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-indigo-400 font-semibold text-sm mt-1">
              {PERSONAL_INFO.title}
            </p>

            <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                {PERSONAL_INFO.phone}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                {PERSONAL_INFO.location}
              </span>
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
                {PERSONAL_INFO.github}
              </span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono mb-2">
              Professional Profile
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Core Technical Expertise */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono mb-3">
              Technical Skill Matrix
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="font-bold text-xs text-white mb-1.5">{cat.title}</div>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 font-mono"
                      >
                        {s.name} ({s.experience})
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional & Academic Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono mb-4">
              Experience & Education
            </h2>
            <div className="space-y-6">
              {EXPERIENCE_EDUCATION.map((item, idx) => (
                <div key={idx} className="border-l-2 border-indigo-500/40 pl-4 space-y-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-sm text-white">{item.role}</h3>
                      <div className="text-xs text-indigo-400 font-medium">{item.organization}</div>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">{item.period}</span>
                  </div>
                  <p className="text-xs text-slate-400 pt-1">{item.description}</p>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-0.5 pt-1">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
