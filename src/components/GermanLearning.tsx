import React from 'react';
import FadeIn from './FadeIn';

const FACEBOOK_PAGE = 'https://www.facebook.com/DeutschLearningByShariar/';
const YOUTUBE_CHANNEL = 'https://www.youtube.com/@DeutschLearningByShariar';

const GermanLearning: React.FC = () => {
    return (
        <section id="german" className="py-20 bg-slate-50 dark:bg-dark-bg scroll-mt-20">
            <div className="container mx-auto px-6">
                <FadeIn>
                    <div className="max-w-4xl mx-auto rounded-3xl border border-primary/25 bg-white dark:bg-dark-card p-8 md:p-12 shadow-lg relative overflow-hidden">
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
                            <div className="rounded-2xl bg-slate-50 dark:bg-dark-bg border border-gray-100 dark:border-gray-800 p-4">
                                <p className="text-2xl font-extrabold text-primary">A1</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Current level — learning</p>
                            </div>
                            <div className="rounded-2xl bg-slate-50 dark:bg-dark-bg border border-gray-100 dark:border-gray-800 p-4">
                                <p className="text-2xl font-extrabold text-primary">Daily</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Lessons &amp; quizzes</p>
                            </div>
                            <div className="rounded-2xl bg-slate-50 dark:bg-dark-bg border border-gray-100 dark:border-gray-800 p-4">
                                <p className="text-2xl font-extrabold text-primary">Dec 2026</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Started from zero</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 relative z-10">
                            <a
                                href={YOUTUBE_CHANNEL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center px-6 py-3 bg-gradient-to-r from-primary to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                                ▶ YouTube — Deutsch Learning by Shariar
                            </a>
                            <a
                                href={FACEBOOK_PAGE}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center px-6 py-3 bg-white dark:bg-gray-800 border border-primary/40 text-gray-800 dark:text-gray-100 font-semibold rounded-xl hover:bg-primary/10 transition-all duration-300"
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
