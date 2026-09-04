import React, { useState } from 'react';
import { Smartphone, Code, FileText, Send, Menu, X, Github, Linkedin, Sparkles, Terminal, QrCode } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenMetro: () => void;
  onOpenQr: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenMetro, onOpenQr }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Simulator Lab', href: '#simulator' },
    { name: 'Mobile Projects', href: '#projects' },
    { name: 'Architecture & Stack', href: '#architecture' },
    { name: 'Experience & UM', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-900 bg-slate-950/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white font-bold tracking-tighter text-lg shadow-md group-hover:border-indigo-500/50 transition-all">
            MT<span className="text-indigo-500">.</span>
          </div>
          <div>
            <div className="font-extrabold text-white text-base leading-none font-display tracking-tight flex items-center gap-1.5">
              {PERSONAL_INFO.name}
            </div>
            <div className="text-[11px] text-indigo-400 font-mono mt-1 font-semibold uppercase tracking-wider">
              React Native Specialist
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold uppercase tracking-widest text-slate-400">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-indigo-400 transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenQr}
            className="px-3.5 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20 hover:text-white transition-all font-semibold text-xs flex items-center gap-1.5 active:scale-95 shadow-sm"
            title="Scan QR Code to open in Expo Go or Phone"
          >
            <Smartphone className="w-3.5 h-3.5 text-indigo-400" />
            <span>Expo Go & Phone</span>
          </button>

          <button
            onClick={onOpenMetro}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-indigo-400 hover:border-indigo-500/40 transition-all font-mono text-xs flex items-center gap-1.5"
            title="Open Metro Terminal CLI"
          >
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden lg:inline font-semibold">Metro CLI</span>
          </button>

          <button
            onClick={onOpenResume}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all border border-slate-700 active:scale-95 flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            Download CV
          </button>

          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-indigo-500/20 active:scale-95 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            Hire Mark
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenQr}
            className="p-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300"
            title="QR Code"
          >
            <QrCode className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenResume}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs"
          >
            <FileText className="w-4 h-4 text-indigo-400" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-950/95 border-b border-slate-800 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-xs uppercase tracking-widest font-semibold text-slate-300 hover:bg-slate-900 hover:text-indigo-400"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQr();
              }}
              className="flex-1 py-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <QrCode className="w-3.5 h-3.5" />
              Scan QR
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMetro();
              }}
              className="flex-1 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              Metro CLI
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold text-center shadow-lg shadow-indigo-500/20"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
