import React, { useState } from 'react';
import { MOBILE_PROJECTS } from '../data/portfolioData';
import { AppId } from '../types';
import { Smartphone, Github, ExternalLink, Play, Star, Download, Cpu, Sparkles, Layers, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectsShowcaseProps {
  onSelectAppAndScroll: (appId: AppId) => void;
  onOpenQr?: (appId?: AppId) => void;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  onSelectAppAndScroll,
  onOpenQr,
}) => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Health & Fitness', 'E-Commerce & Food', 'Fintech & Web3', 'Social & Communication', 'Productivity'];

  const filteredProjects = MOBILE_PROJECTS.filter((p) => filter === 'All' || p.category === filter);

  return (
    <section id="projects" className="py-20 border-t border-slate-900 bg-slate-950/60 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5" />
              Production Mobile Portfolio
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Featured React Native Applications
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl">
              Engineered by Mark Terante with high-performance animations, offline-first architectures, and zero-compromise cross-platform parity.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  filter === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-indigo-950/20 relative overflow-hidden"
            >
              {/* Subtle top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 transition-all group-hover:h-1.5"
                style={{ backgroundColor: project.color }}
              />

              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-slate-950 font-black text-xl shadow-md"
                      style={{ backgroundColor: project.color }}
                    >
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-display group-hover:text-indigo-300 transition-colors">
                        {project.name}
                      </h3>
                      <span className="text-xs text-slate-400 font-mono">{project.category}</span>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-[10px] font-mono text-indigo-400 border border-slate-700 font-bold">
                    {project.badge}
                  </span>
                </div>

                {/* Tagline & Description */}
                <p className="text-xs text-slate-300 font-medium leading-relaxed mb-2">
                  {project.tagline}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-1.5 mb-5">
                  {project.architectureHighlights.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-lg bg-slate-800 border border-slate-700 text-[10px] text-slate-300 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    onSelectAppAndScroll(project.id);
                    confetti({ particleCount: 20, spread: 50, origin: { y: 0.6 } });
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/20 active:scale-95 transition-all"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Launch in Simulator
                </button>

                {onOpenQr && (
                  <button
                    onClick={() => onOpenQr(project.id)}
                    className="px-3 py-2.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-white transition-all border border-indigo-500/30 flex items-center gap-1 text-xs font-semibold"
                    title="Open in Expo Go on Phone"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Expo</span>
                  </button>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700"
                  title="View GitHub Repository"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
