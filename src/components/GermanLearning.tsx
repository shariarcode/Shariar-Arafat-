import React from 'react';
import FadeIn from './FadeIn';

const FACEBOOK_PAGE = 'https://www.facebook.com/DeutschLearningByShariar/';
const YOUTUBE_CHANNEL = 'https://www.youtube.com/@DeutschLearningByShariar';

const GermanLearning: React.FC = () => {
    return (
        <section id="german" className="py-20 glass-section scroll-mt-20">
            <div className="container mx-auto px-6">
                <FadeIn>
                    <div className="max-w-4xl mx-auto glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute -top-16 -right-16 w-56 h-56 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
                            Deutsch Learning by Shariar
                        </p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
                            🇩🇪 Learning German — A1 Journey
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                            I started learning German from zero in December 2026 and I am
                            currently working through A1 with daily lessons. I share the
                            journey publicly — simple Bangla explanations, daily lesson
                            videos, quizzes and Germany visa/Ausbildung updates — so other
                            Bangladeshi learners can learn along with me.
                        </p>

                        <div className="grid sm:grid-cols-3 gap-4 mb-8 text-center">
                            <div className="glass-chip rounded-2xl p-4">
                                <p className="text-2xl font-extrabold text-primary">A1</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Current level — learning</p>
                            </div>
                            <div className="glass-chip rounded-2xl p-4">
                                <p className="text-2xl font-extrabold text-primary">Daily</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Lessons &amp; quizzes</p>
                            </div>
                            <div className="glass-chip rounded-2xl p-4">
                                <p className="text-2xl font-extrabold text-primary">Dec 2026</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Started from zero</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 relative z-10">
                            <div className="relative w-28 h-28 shrink-0" aria-label="A1 in progress">
                                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(236,44,140,.15)" strokeWidth="10" />
                                    <circle cx="50" cy="50" r="42" fill="none" stroke="url(#germanGrad)" strokeWidth="10" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="150" />
                                    <defs><linearGradient id="germanGrad"><stop offset="0%" stopColor="#ec2c8c" /><stop offset="100%" stopColor="#2dd4bf" /></linearGradient></defs>
                                </svg>
                                <span className="absolute inset-0 grid place-items-center font-black text-pink-500">A1</span>
                            </div>
                            <ul className="flex-1 w-full space-y-2 text-sm text-gray-600">
                                {['Daily lesson videos','Daily quizzes','Visa / Ausbildung updates'].map(item => (
                                    <li key={item} className="glass-chip rounded-full px-4 py-2 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gradient-to-br from-pink-500 to-teal-400 text-white grid place-items-center text-[11px]">✓</span>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 relative z-10">
                            <a
                                href={YOUTUBE_CHANNEL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-teal-400 text-white font-semibold rounded-full shadow-lg shadow-purple-500/30 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                                ▶ YouTube — Deutsch Learning by Shariar
                            </a>
                            <a
                                href="/#page/course"
                                className="flex-1 text-center px-6 py-3 bg-gradient-to-r from-[#7a103f] to-pink-500 text-white font-semibold rounded-full shadow-lg shadow-pink-500/30 hover:scale-[1.02] transition-all duration-300"
                            >
                                🎓 Course — Sob Lesson
                            </a>
                            <a
                                href={FACEBOOK_PAGE}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center px-6 py-3 glass-chip text-gray-800 font-semibold rounded-full hover:bg-primary/10 transition-all duration-300"
                            >
                                Facebook Page — Deutsch Learning by Shariar
                            </a>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
};

export default GermanLearning;
