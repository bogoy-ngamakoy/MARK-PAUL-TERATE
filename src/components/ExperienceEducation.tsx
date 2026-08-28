import React from 'react';
import { EXPERIENCE_EDUCATION, PERSONAL_INFO } from '../data/portfolioData';
import { GraduationCap, Briefcase, Award, MapPin, Calendar, CheckCircle, ExternalLink, Sparkles } from 'lucide-react';

export const ExperienceEducation: React.FC = () => {
  return (
    <section id="experience" className="py-20 border-t border-slate-900 bg-slate-950/60 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            University & Professional Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
            Experience & Academic Foundation
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Formed at the <strong className="text-slate-200">{PERSONAL_INFO.university}</strong>, combining computer science fundamentals with commercial mobile engineering.
          </p>
        </div>

        {/* Timeline Stream */}
        <div className="max-w-4xl mx-auto space-y-8">
          {EXPERIENCE_EDUCATION.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden hover:border-indigo-500/40 transition-all shadow-lg"
            >
              {/* Type Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.period}</span>
                  <span className="text-slate-600">•</span>
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-slate-400">{item.location}</span>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold font-mono ${
                    item.type === 'Education'
                      ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                      : 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
                  }`}
                >
                  {item.type}
                </span>
              </div>

              {/* Role & Org */}
              <h3 className="text-xl font-bold text-white font-display">
                {item.role}
              </h3>
              <div className="text-sm font-semibold text-slate-300 mt-0.5 mb-3">
                {item.organization}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                {item.description}
              </p>

              {/* Highlights List */}
              <div className="space-y-2 mb-5">
                {item.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800">
                {item.badges.map((badge, bIdx) => (
                  <span
                    key={bIdx}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
