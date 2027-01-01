import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import FadeIn from './FadeIn';

const glass = "scroll-flip rounded-[1.8rem] bg-white/55 backdrop-blur-xl border border-white/70 shadow-[0_24px_60px_-24px_rgba(147,51,234,.35),inset_0_1px_0_rgba(255,255,255,.9)]";
const glossy = "flex items-center gap-3 px-5 py-3.5 rounded-2xl text-white font-bold shadow-[inset_0_2px_3px_rgba(255,255,255,.55),0_16px_36px_-12px_rgba(147,51,234,.6)] hover:brightness-110 active:scale-[.98] transition";

const MockupDashboard: React.FC = () => {
  const { content } = usePortfolio();
  const projects = (content.projectsData || []).slice(0, 3);
  const skills = (content.skillsData || []).flatMap((s: any) => (s.technologies?.length ? s.technologies : [s.name])).slice(0, 6);
  return (
    <section className="relative p-2 sm:p-4 bg-[linear-gradient(135deg,#ffe4d6,#ffd6e8_30%,#d9d4ff_58%,#bdeee6)]">
      <FadeIn>
      <div className="grid lg:grid-cols-[1fr_1.15fr] gap-3 max-w-none mx-auto">
        <div className="grid gap-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className={`${glass} p-4 flex flex-col gap-3 justify-center`}>
              <a href="#contact" className={`${glossy} bg-[linear-gradient(135deg,#c084fc,#7c3aed)]`}><span className="w-6 h-6 grid place-items-center rounded-md border border-white/70">✓</span>Hire Me</a>
              <a href="#work" className={`${glossy} bg-[linear-gradient(135deg,#5eead4,#14b8a6)]`}><span aria-hidden="true">◉</span>View Projects</a>
            </div>
            <a href="#german" className={`${glass} p-5 flex items-center gap-4 hover:scale-[1.01] transition`}>
              <span className="w-20 h-20 shrink-0 rounded-full grid place-items-center bg-[conic-gradient(from_210deg,#ec2c8c,#a855f7,#2dd4bf,#ec2c8c)] p-[7px]"><span className="w-full h-full rounded-full bg-white/90 grid place-items-center font-black text-pink-500">A1</span></span>
              <span><span className="block text-2xl font-black text-gray-900">German<br/>A1</span><span className="text-sm text-gray-600">Learning · Level A1</span></span>
            </a>
          </div>
          <div className={`${glass} p-5`}>
            <div className="flex items-center justify-between"><h3 className="font-black text-gray-900">Skills</h3><span className="w-8 h-8 rounded-full bg-white grid place-items-center shadow font-bold">+</span></div>
            <ul className="mt-3 divide-y divide-white/70">
              {skills.map((s: string) => (
                <li key={s} className="py-2.5 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 text-white grid place-items-center text-xs font-black">{s.slice(0,1)}</span>
                  <span className="font-semibold text-gray-800 text-sm flex-1">{s}</span>
                  <span className="h-1.5 w-20 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" aria-hidden="true" />
                </li>))}
            </ul>
          </div>
        </div>
        <div className="grid gap-3">
          <div className={`${glass} p-5`}>
            <div className="flex items-center justify-between"><h3 className="font-black text-gray-900">Projects</h3><a href="#work" aria-label="All projects" className="w-8 h-8 rounded-full bg-white grid place-items-center shadow font-bold">+</a></div>
            <div className="mt-3 grid gap-2.5">
              {projects.map((p: any) => (
                <a key={p.title} href="#work" className="flex items-center gap-3 rounded-2xl bg-white/60 border border-white/80 px-4 py-3 hover:bg-white/85 transition">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-teal-400 text-white grid place-items-center font-black">&lt;/&gt;</span>
                  <span className="flex-1 min-w-0"><span className="block font-bold text-gray-900 truncate">{p.title}</span><span className="block text-xs text-gray-500 truncate">{p.category}</span></span><span aria-hidden="true">→</span>
                </a>))}
              <a href="#course" className="flex items-center gap-3 rounded-2xl bg-white/60 border border-white/80 px-4 py-3 hover:bg-white/85 transition">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 text-white grid place-items-center">🎓</span>
                <span className="flex-1"><span className="block font-bold text-gray-900">German A1 Course</span><span className="block text-xs text-gray-500">Daily lessons · Deutsch Learning</span></span><span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="rounded-[1.8rem] p-5 bg-[linear-gradient(120deg,rgba(45,212,191,.75),rgba(168,85,247,.65),rgba(236,72,153,.6))] backdrop-blur-xl border border-white/60 shadow-xl flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[180px]"><p className="text-2xl font-black text-white drop-shadow">Let's Build</p><p className="text-white/90 text-sm">Something great together.</p></div>
            <a href="#contact" className="px-5 py-3 rounded-2xl bg-white/85 backdrop-blur font-bold text-gray-900 shadow hover:scale-[1.02] active:scale-95 transition">✓ Let's Connect</a>
          </div>
        </div>
      </div>
      </FadeIn>
    </section>
  );
};
export default MockupDashboard;
