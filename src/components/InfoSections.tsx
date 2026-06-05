import React from 'react';
import { Github, Instagram, Linkedin, Mail, Code2, ExternalLink } from 'lucide-react';

export const InfoSections = () => {
  return (
    <>
      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-6">About TTT</h2>
              <div className="prose text-gray-600 leading-relaxed max-w-none space-y-6">
                <p>
                  TTT is a modern browser-based Tic-Tac-Toe platform designed for players who enjoy quick matches, competitive tournaments, and detailed statistics. 
                </p>
                <p>
                  Built with performance and simplicity in mind, TTT delivers a smooth gaming experience directly in your browser without requiring downloads, accounts, or installations.
                </p>
                <ul className="space-y-2 mt-4 ml-4 list-disc marker:text-blue-500">
                  <li>No backend or database dependencies</li>
                  <li>Lightning fast responsive interface</li>
                  <li>Persistent local storage</li>
                  <li>Accessible and mobile-friendly</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 max-w-sm mx-auto w-full">
              <div className="aspect-square bg-blue-50 rounded-full flex items-center justify-center p-8 relative">
                <div className="absolute inset-0 border-2 border-dashed border-blue-200 rounded-full animate-[spin_20s_linear_infinite]"></div>
                <div className="w-full h-full bg-white rounded-3xl shadow-xl flex items-center justify-center -rotate-6 shadow-blue-100">
                  <div className="text-8xl font-bold text-blue-600">TTT</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Section */}
      <section className="py-24 bg-slate-50 border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">The Developer</h2>
          <h3 className="text-3xl font-bold text-gray-900 mb-12">Meet the Creator</h3>
          
          <div className="bg-[#111827] rounded-[32px] p-8 sm:p-12 shadow-2xl transition-all duration-500 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-[#2563EB]"></div>
            <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center mb-6 text-4xl font-black text-[#111827]">
              SP
            </div>
            <h4 className="text-3xl font-black mb-2">Shubham Pokale</h4>
            <p className="text-sm font-bold text-[#6B7280] mb-6 uppercase tracking-wider">Student &bull; Developer</p>
            <p className="text-gray-400 max-w-md mx-auto leading-relaxed mb-8">
              Passionate about building practical web applications, innovative projects, and user-friendly digital experiences. Focused on learning modern technologies and creating solutions that combine functionality with great design.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'UI/UX'].map(skill => (
                <span key={skill} className="px-5 py-2 bg-gray-800 text-white rounded-full text-sm font-bold">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
         <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2563EB 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-[#111827] tracking-tight">Let's Connect</h2>
            <p className="mt-4 text-[#6B7280] font-medium">Reach out for collaborations, questions, or just to say hi.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'GitHub', icon: Github, link: 'https://github.com/shubham392007-sketch', desc: 'Explore projects and code.', color: 'hover:border-gray-900 hover:bg-gray-900 group-hover:text-white' },
              { name: 'Instagram', icon: Instagram, link: 'https://www.instagram.com/shubhamofficial_2007/', desc: 'Follow for creative content.', color: 'hover:border-pink-600 hover:bg-pink-600 group-hover:text-white' },
              { name: 'LinkedIn', icon: Linkedin, link: 'https://www.linkedin.com/in/shubham-pokale-94030b37a', desc: 'Connect professionally.', color: 'hover:border-blue-700 hover:bg-blue-700 group-hover:text-white' },
              { name: 'Gmail', icon: Mail, link: 'mailto:shubham392007@gmail.com', desc: 'Get in touch directly.', color: 'hover:border-red-500 hover:bg-red-500 group-hover:text-white' }
            ].map((contact, i) => (
              <a 
                key={i}
                href={contact.link}
                target="_blank"
                rel="noreferrer"
                className={`group bg-white border border-[#E5E7EB] rounded-[24px] p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 block text-[#6B7280] relative ${contact.color}`}
              >
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-white">
                  <ExternalLink className="w-5 h-5" />
                </div>
                <div className="w-14 h-14 bg-[#F8FAFC] group-hover:bg-white/20 rounded-2xl flex items-center justify-center mb-6 transition-colors">
                  <contact.icon className="w-7 h-7 text-[#111827] group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-black text-[#111827] group-hover:text-white mb-2 transition-colors">{contact.name}</h4>
                <p className="text-sm font-semibold group-hover:text-white/80 transition-colors">{contact.desc}</p>
              </a>
            ))}
          </div>
         </div>
      </section>
    </>
  );
}

export const Footer = () => {
  return (
    <footer className="bg-[#111827] text-white py-12 border-t border-[#1f2937]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white font-black text-xl leading-none">T</div>
          <span className="font-bold text-xl text-white tracking-tight uppercase">TTT</span>
        </div>
        
        <div className="text-sm text-center md:text-left text-[#6B7280] font-semibold">
          <p>&copy; {new Date().getFullYear()} TTT. All Rights Reserved.</p>
          <p className="mt-1">Developed by Shubham Pokale.</p>
        </div>

        <div className="flex items-center gap-4 text-[#6B7280]">
          <a href="https://github.com/shubham392007-sketch" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          <a href="https://www.instagram.com/shubhamofficial_2007/" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
          <a href="https://www.linkedin.com/in/shubham-pokale-94030b37a" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
          <a href="mailto:shubham392007@gmail.com" className="hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
}
