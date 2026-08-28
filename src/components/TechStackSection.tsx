import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { Smartphone, Code2, Database, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-indigo-400" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-purple-400" />;
      case 'Database': return <Database className="w-5 h-5 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-amber-400" />;
      default: return <Sparkles className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="architecture" className="py-20 border-t border-slate-900 bg-slate-950/60 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            Engineering Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
            Mobile Technology & Architecture Stack
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            A comprehensive overview of Mark Terente’s proficiency across the React Native and cross-platform mobile ecosystem.
          </p>
        </div>

        {/* Architecture Diagram Deep Dive */}
        <ArchitectureDiagram />

        {/* 4 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 hover:border-indigo-500/40 transition-all shadow-lg"
            >
              {/* Category Header */}
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                  {getCategoryIcon(category.icon)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-display">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Skill Bars */}
              <div className="space-y-3 pt-2">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                        {skill.isPrimary && (
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                        )}
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                        <span>{skill.experience}</span>
                        <span className="text-indigo-400 font-bold">{skill.level}%</span>
                      </div>
                    </div>

                    {/* Progress Track */}
                    <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
