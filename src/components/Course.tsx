import React, { useEffect, useState } from 'react';
import FadeIn from './FadeIn';

const FACEBOOK_PAGE = 'https://www.facebook.com/DeutschLearningByShariar/';
const YOUTUBE_CHANNEL = 'https://www.youtube.com/@DeutschLearningByShariar';

const LESSONS = [
  { n: 1, title: 'German Alphabet', topic: 'Alphabet A–Z, Ä Ö Ü ß ar special sound', url: 'https://youtu.be/JSHEsAGH7fU', tag: 'Start here' },
  { n: 2, title: 'Greetings', topic: 'Hallo, Guten Morgen, Danke, Tschüss', url: 'https://youtu.be/W0ERhdq6-MI', tag: 'Daily use' },
  { n: 3, title: 'Nijer Porichoy', topic: 'Ich heiße… nijer naam bola', url: 'https://youtu.be/ux5rE0DhKeo', tag: 'Intro' },
  { n: 4, title: 'Numbers 0–10', topic: 'null theke zehn porjonto counting', url: 'https://youtu.be/X8-wD4AT9S8', tag: 'Numbers' },
  { n: 5, title: 'Numbers 11–20', topic: 'elf theke zwanzig porjonto counting', url: 'https://youtu.be/kBYOBBjkWuE', tag: 'Numbers' },
  { n: 6, title: 'sein — ich bin / du bist', topic: 'ich bin, du bist, er/sie ist', url: 'https://youtu.be/hZ9V9h5xG20', tag: 'Grammar' },
  { n: 7, title: 'haben — ich habe / du hast', topic: 'ich habe, du hast, er/sie hat', url: 'https://youtu.be/HxA7EVCOJWU', tag: 'Grammar' },
];

const SCHEDULE = [
  { time: '11:00', label: 'Lesson 1', icon: '▶' },
  { time: '13:00', label: 'Quiz 1', icon: '?' },
  { time: '15:00', label: 'Lesson 2', icon: '▶' },
  { time: '17:00', label: 'Quiz 2', icon: '?' },
  { time: '19:00', label: 'Visa Update', icon: '✈' },
];

const Course: React.FC = () => {
  const [done, setDone] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('deutsch-course-done') || '[]'); } catch { return []; }
  });
  useEffect(() => { localStorage.setItem('deutsch-course-done', JSON.stringify(done)); }, [done]);
  const toggle = (n: number) => setDone(d => d.includes(n) ? d.filter(x => x !== n) : [...d, n]);
  const pct = Math.round((done.length / LESSONS.length) * 100);

  return (
    <section id="course" className="py-16 md:py-20 glass-section scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="max-w-5xl mx-auto">
            <div className="glass-card rounded-[2rem] p-6 sm:p-8 md:p-12 relative overflow-hidden mb-6">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-pink-400/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-16 w-64 h-64 bg-teal-300/20 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
                <div className="flex-1">
                  <p className="text-xs font-black uppercase tracking-[0.3em] text-pink-500 mb-3">Deutsch Learning by Shariar · Course</p>
                  <h2 className="text-3xl md:text-5xl font-black text-[#3b0a24] leading-tight mb-4">🇩🇪 German A1 Course<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-[#7a103f]">Protidin notun lesson</span></h2>
                  <p className="text-[#5b4351] leading-relaxed mb-6">Zero theke A1 — sohoj Banglay protidin lesson, quiz ar Germany visa/Ausbildung update. Niche class gula serial-e dekho, sesh hole tick dao.</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="flex-1 text-center px-6 py-3.5 bg-gradient-to-r from-pink-500 via-purple-500 to-teal-400 text-white font-bold rounded-full shadow-lg shadow-pink-500/30 hover:scale-[1.02] active:scale-95 transition">▶ YouTube Channel</a>
                    <a href={FACEBOOK_PAGE} target="_blank" rel="noopener noreferrer" className="flex-1 text-center px-6 py-3.5 glass-chip text-[#3b0a24] font-bold rounded-full hover:bg-pink-50 active:scale-95 transition">Facebook Page</a>
                  </div>
                </div>
                <div className="relative w-36 h-36 shrink-0 mx-auto" aria-label={`Course progress ${pct}%`}>
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(236,44,140,.15)" strokeWidth="10" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke="url(#courseGrad)" strokeWidth="10" strokeLinecap="round" strokeDasharray="264" strokeDashoffset={264 - (264 * pct) / 100} className="transition-all duration-700" />
                    <defs><linearGradient id="courseGrad"><stop offset="0%" stopColor="#ec2c8c" /><stop offset="100%" stopColor="#2dd4bf" /></linearGradient></defs>
                  </svg>
                  <span className="absolute inset-0 grid place-items-center text-center"><span><span className="block text-2xl font-black text-pink-500">{pct}%</span><span className="text-[11px] font-bold text-[#5b4351]">{done.length}/{LESSONS.length} class</span></span></span>
                </div>
              </div>
              <div className="relative z-10 mt-8">
                <p className="text-[11px] font-black tracking-[0.3em] uppercase text-pink-500 mb-3">Daily Schedule · Asia/Dhaka</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {SCHEDULE.map(s => (
                    <div key={s.time} className="glass-chip rounded-2xl px-4 py-3 text-center shadow-[0_10px_30px_-12px_rgba(236,44,140,0.35)]">
                      <span className="mx-auto mb-1.5 w-8 h-8 rounded-full grid place-items-center bg-gradient-to-br from-pink-500 to-[#7a103f] text-white text-sm font-black shadow-md shadow-pink-500/30">{s.icon}</span>
                      <p className="font-black text-[#3b0a24]">{s.time}</p>
                      <p className="text-xs font-semibold text-[#5b4351]">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {LESSONS.map(lesson => {
                const isDone = done.includes(lesson.n);
                return (
                  <article key={lesson.n} className={`glass-card rounded-[1.6rem] p-5 relative overflow-hidden transition-all hover:-translate-y-1 ${isDone ? 'ring-2 ring-teal-300' : ''}`}>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="w-12 h-12 rounded-2xl grid place-items-center bg-gradient-to-br from-pink-500 to-[#7a103f] text-white font-black shadow-lg shadow-pink-500/30">{lesson.n}</span>
                      <span className="glass-chip rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wider text-pink-600">{lesson.tag}</span>
                    </div>
                    <p className="text-[11px] font-black tracking-[0.25em] uppercase text-pink-500">Class {lesson.n}</p>
                    <h3 className="text-xl font-black text-[#3b0a24] leading-snug mt-1 mb-2">{lesson.title}</h3>
                    <p className="text-sm text-[#5b4351] leading-relaxed mb-5">{lesson.topic}</p>
                    <div className="flex items-center gap-2">
                      <a href={lesson.url} target="_blank" rel="noopener noreferrer" className="flex-1 text-center px-4 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-[#7a103f] text-white text-sm font-bold shadow-md shadow-pink-500/30 hover:scale-[1.02] active:scale-95 transition">▶ Watch Lesson</a>
                      <button onClick={() => toggle(lesson.n)} aria-pressed={isDone} aria-label={`Mark Class ${lesson.n} ${isDone ? 'not done' : 'done'}`} className={`w-11 h-11 shrink-0 rounded-full grid place-items-center font-black transition active:scale-90 ${isDone ? 'bg-teal-400 text-white shadow-md shadow-teal-400/40' : 'glass-chip text-pink-500'}`}>{isDone ? '✓' : '○'}</button>
                    </div>
                  </article>
                );
              })}
              <article className="rounded-[1.6rem] p-5 bg-gradient-to-br from-pink-500 via-purple-500 to-teal-400 text-white shadow-lg shadow-pink-500/30 flex flex-col justify-center">
                <p className="text-[11px] font-black tracking-[0.25em] uppercase text-white/80">Next Class</p>
                <h3 className="text-2xl font-black leading-snug mt-1 mb-2">Protidin 11ta &amp; 3tay notun lesson</h3>
                <p className="text-sm text-white/90 leading-relaxed mb-5">Follow/subscribe kore pashe thakun — quiz 1ta &amp; 5tay, visa update sondha 7tay.</p>
                <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="text-center px-4 py-2.5 rounded-full bg-white text-pink-600 text-sm font-black shadow-md hover:scale-[1.02] active:scale-95 transition">Subscribe ▶</a>
              </article>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Course;
