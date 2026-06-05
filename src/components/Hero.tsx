import React from 'react';
import { PlayCircle, BarChart3, Bot, Users, Trophy } from 'lucide-react';
import { playClick } from '../utils/audio';
import { motion } from 'motion/react';

export const Hero = () => {
  return (
    <section id="home" className="relative pt-24 pb-32 overflow-hidden bg-white">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] text-gray-900 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-1/2 bg-blue-50/50 -skew-x-12 translate-x-32 hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="col-span-6 text-center lg:text-left mb-16 lg:mb-0"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight leading-none mb-6">
              <span className="block text-[#2563EB]">TTT</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              A modern Tic-Tac-Toe platform featuring Single Player, Two Player, and Tournament modes with persistent statistics and match history.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#play" onClick={playClick} className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 md:py-4 text-white bg-[#2563EB] hover:bg-blue-700 rounded-full font-bold text-base md:text-lg transition-all shadow-md hover:-translate-y-1">
                <PlayCircle className="w-5 h-5" />
                Play Now
              </a>
              <a href="#stats" onClick={playClick} className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 md:py-4 text-[#111827] bg-white border border-[#E5E7EB] hover:bg-slate-50 rounded-full font-bold text-base md:text-lg transition-all hover:-translate-y-1 shadow-sm">
                <BarChart3 className="w-5 h-5" />
                View Statistics
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="col-span-6 relative"
          >
            <div className="relative mx-auto w-full max-w-md aspect-square">
               {/* Glassmorphism Board */}
              <div className="absolute inset-0 bg-white/40 backdrop-blur-xl border border-white/60 rounded-[32px] shadow-2xl p-6 sm:p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500 flex flex-col">
                <div className="grid grid-cols-3 gap-3 h-full">
                  {['X', 'O', null, null, 'X', 'O', 'O', null, 'X'].map((char, i) => (
                    <div key={i} className={`rounded-xl sm:rounded-2xl flex items-center justify-center text-5xl sm:text-7xl font-black transition-all ${char ? 'bg-[#F8FAFC] border-b-4 border-r-4 border-slate-200' : 'bg-white border border-[#E5E7EB]'}`}>
                      {char === 'X' && <span className="text-[#2563EB]">X</span>}
                      {char === 'O' && <span className="text-[#EF4444]">O</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const FeatureCards = () => {
  const features = [
    {
      title: "Single Player",
      description: "Challenge the computer with multiple difficulty levels.",
      bullets: ["Easy", "Medium", "Hard"],
      icon: Bot,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Two Player",
      description: "Play locally with friends on the same device.",
      bullets: ["Real-time turn tracking", "Instant rematches"],
      icon: Users,
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      title: "Tournament Mode",
      description: "Compete across multiple rounds and crown the champion.",
      bullets: ["4-player tournament", "8-player tournament", "Bracket tracking"],
      icon: Trophy,
      color: "bg-amber-100 text-amber-600"
    }
  ];

  return (
    <section className="py-24 bg-white border-b border-[#E5E7EB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-[#E5E7EB] rounded-[32px] p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group shadow-sm"
            >
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-[#111827] mb-3">{feature.title}</h3>
              <p className="text-[#6B7280] mb-6 font-semibold">
                {feature.description}
              </p>
              <ul className="space-y-3">
                {feature.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-center text-sm font-semibold text-[#111827]">
                    <span className="w-2 h-2 rounded-full border-2 border-[#2563EB] mr-3"></span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
