import React from 'react';
import FadeIn from './FadeIn';
import { COURSE_LESSONS } from '../data/courseLessons';

const FACEBOOK_PAGE = 'https://www.facebook.com/DeutschLearningByShariar/';
const YOUTUBE_CHANNEL = 'https://www.youtube.com/@DeutschLearningByShariar';

const LESSONS = COURSE_LESSONS;

const SCHEDULE = [
  { time: '11:00', label: 'Lesson 1', icon: '▶' },
  { time: '13:00', label: 'Quiz 1', icon: '?' },
  { time: '15:00', label: 'Lesson 2', icon: '▶' },
  { time: '17:00', label: 'Quiz 2', icon: '?' },
  { time: '19:00', label: 'Visa Update', icon: '✈' },
];

const Course: React.FC = () => {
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
                  <p className="text-[#5b4351] leading-relaxed mb-6">Zero theke A1 — sohoj Banglay protidin lesson, quiz ar Germany visa/Ausbildung update. Niche class gula serial-e sajano ache.</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="flex-1 text-center px-6 py-3.5 bg-gradient-to-r from-pink-500 via-purple-500 to-teal-400 text-white font-bold rounded-full shadow-lg shadow-pink-500/30 hover:scale-[1.02] active:scale-95 transition">▶ YouTube Channel</a>
                    <a href={FACEBOOK_PAGE} target="_blank" rel="noopener noreferrer" className="flex-1 text-center px-6 py-3.5 glass-chip text-[#3b0a24] font-bold rounded-full hover:bg-pink-50 active:scale-95 transition">Facebook Page</a>
                  </div>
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
              {LESSONS.map(lesson => (
                  <article key={lesson.n} className="glass-card rounded-[1.6rem] p-5 relative overflow-hidden transition-all hover:-translate-y-1">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="w-12 h-12 rounded-2xl grid place-items-center bg-gradient-to-br from-pink-500 to-[#7a103f] text-white font-black shadow-lg shadow-pink-500/30">{lesson.n}</span>
                      <span className="glass-chip rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wider text-pink-600">{lesson.tag}</span>
                    </div>
                    <p className="text-[11px] font-black tracking-[0.25em] uppercase text-pink-500">Class {lesson.n}</p>
                    <h3 className="text-xl font-black text-[#3b0a24] leading-snug mt-1 mb-2">{lesson.title}</h3>
                    <p className="text-sm text-[#5b4351] leading-relaxed mb-5">{lesson.topic}</p>
                    <div className="flex items-center gap-2">
                      <a href={lesson.url} target="_blank" rel="noopener noreferrer" className="flex-1 text-center px-4 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-[#7a103f] text-white text-sm font-bold shadow-md shadow-pink-500/30 hover:scale-[1.02] active:scale-95 transition">▶ Watch Lesson</a>
                    </div>
                  </article>
              ))}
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
