import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { playClick } from '../utils/audio';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Play', href: '#play' },
  { name: 'Statistics', href: '#stats' },
  { name: 'History', href: '#history' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = () => {
    playClick();
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult: any) => {
      if (choiceResult.outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    });
  };

  return (
    <nav className="sticky top-0 z-50 h-14 border-b border-[#E5E7EB] bg-white flex items-center shrink-0 shadow-sm transition-all">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-full">
        <div className="flex justify-between items-center w-full md:w-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white font-black text-xl leading-none">T</div>
            <span className="font-bold text-xl text-gray-900 tracking-tight uppercase">TTT</span>
          </div>

          <div className="md:hidden flex items-center gap-4">
            {deferredPrompt && (
              <button 
                onClick={handleInstallClick}
                className="flex items-center gap-1.5 text-xs font-bold bg-[#F8FAFC] border border-[#E5E7EB] text-[#2563EB] px-3 py-1.5 rounded-full"
              >
                <Download className="w-3.5 h-3.5" />
                Install App
              </button>
            )}
            <button className="p-2 text-gray-600" onClick={() => { playClick(); setIsOpen(!isOpen); }}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
          {NAV_LINKS.map((link, idx) => (
            <a key={link.name} href={link.href} onClick={playClick} className={idx === 0 ? "text-[#2563EB]" : "text-[#6B7280] hover:text-[#111827] transition-colors"}>
              {link.name}
            </a>
          ))}
          {deferredPrompt && (
            <button 
              onClick={handleInstallClick} 
              className="flex items-center gap-2 bg-[#F8FAFC] border border-[#E5E7EB] text-[#2563EB] px-4 py-2 rounded-full text-sm font-bold shadow-sm hover:bg-blue-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Install App
            </button>
          )}
          <a href="#play" onClick={playClick} className="bg-[#2563EB] text-white px-5 py-2 rounded-full text-sm font-bold shadow-md hover:bg-blue-700 transition-colors">
            Play Now
          </a>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-14 left-0 w-full bg-white border-b border-[#E5E7EB] overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <a key={link.name} href={link.href} onClick={() => { playClick(); setIsOpen(false); }} className={`text-base font-semibold ${idx === 0 ? "text-[#2563EB]" : "text-[#6B7280]"}`}>
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
