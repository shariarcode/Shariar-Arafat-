import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowRightIcon, DownloadIcon, FacebookIcon, YoutubeIcon, ThreadsIcon, LinkedInIcon, InstagramIcon, GithubIcon } from './Icons';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { heroBurgundy } from '../assets/heroBurgundy';
import SearchButton from './SearchButton';
import { MenuIcon } from './Icons';

const Hero: React.FC = () => {
    const { content, t } = usePortfolio();
    const { userName, userLocation, heroRoles, heroSubheading, socialLinks, heroAvailableText, resumeUrl } = content;
    const heroImage = heroBurgundy;
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayedRole, setDisplayedRole] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [liked, setLiked] = useState(false);
    const reduce = useReducedMotion();
    const { scrollY } = useScroll();
    const blobY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70]);
    const photoY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 26]);

    useEffect(() => {
        if (!heroRoles?.length) return;
        const fullRole = heroRoles[currentRoleIndex % heroRoles.length];
        const timeout = setTimeout(() => {
            if (isDeleting) {
                setDisplayedRole(fullRole.substring(0, displayedRole.length - 1));
                if (displayedRole === "") { setIsDeleting(false); setCurrentRoleIndex(p => (p + 1) % heroRoles.length); }
            } else {
                setDisplayedRole(fullRole.substring(0, displayedRole.length + 1));
                if (displayedRole === fullRole) setTimeout(() => setIsDeleting(true), 2000);
            }
        }, isDeleting ? 70 : 120);
        return () => clearTimeout(timeout);
    }, [displayedRole, isDeleting, currentRoleIndex, heroRoles]);

    const socials = [
        { href: 'https://facebook.com/shariararafat.official', icon: <FacebookIcon />, label: 'Facebook' },
        { href: 'https://instagram.com/shariar_arafat_7', icon: <InstagramIcon />, label: 'Instagram' },
        { href: 'https://www.youtube.com/@shariar_arafat_07', icon: <YoutubeIcon />, label: 'YouTube' },
        { href: 'https://www.threads.com/@shariar_arafat.official', icon: <ThreadsIcon />, label: 'Threads' },
        { href: 'https://github.com/shariarcode', icon: <GithubIcon />, label: 'GitHub' },
        ...(socialLinks?.linkedin && socialLinks.linkedin !== '#' ? [{ href: socialLinks.linkedin, icon: <LinkedInIcon />, label: 'LinkedIn' }] : []),
    ];
    return (
        <section id="hero" className="relative overflow-hidden p-2 sm:p-4 font-sans min-h-screen bg-[linear-gradient(135deg,#ffe4d6_0%,#ffd6e8_28%,#d9d4ff_55%,#bdeee6_82%,#ffe9c9_100%)]">
            <motion.div style={{y:blobY}} className="hero-blob absolute -top-32 -left-32 w-96 h-96 rounded-full bg-pink-300/40 blur-3xl pointer-events-none" aria-hidden="true" />
            <motion.div style={{y:blobY}} className="hero-blob hero-blob-2 absolute -bottom-40 -right-24 w-96 h-96 rounded-full bg-rose-200/50 blur-3xl pointer-events-none" aria-hidden="true" />

            <motion.div
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-none mx-auto min-h-[calc(100vh-32px)] flex flex-col bg-white/75 backdrop-blur-xl rounded-[2rem] sm:rounded-[2.8rem] shadow-[0_30px_90px_-20px_rgba(147,51,234,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] border border-white/80 p-3 sm:p-5"
            >
                {/* Top bar — nav merged inside the idol card (mockup style) */}
                <div className="hero-rise flex items-center justify-between gap-3 px-2 sm:px-4 py-2" style={{'--d':'0.05s'} as React.CSSProperties}>
                    <div className="flex items-center gap-3">
                        <span className="font-black italic text-2xl tracking-tighter text-pink-500 font-space">SA</span>
                        <span className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 dark:bg-white/10 text-gray-400">
                            <span className="grid grid-cols-2 gap-0.5" aria-hidden="true">
                                {[0,1,2,3].map(i => <span key={i} className="w-1.5 h-1.5 rounded-[3px] bg-gray-400" />)}
                            </span>
                            <span className="text-[11px] font-bold tracking-widest uppercase">Portfolio</span>
                        </span>
                    </div>
                    <nav className="hidden xl:flex items-center gap-7 text-sm font-semibold text-gray-700 dark:text-gray-200">
                        {[['About','/#about'],['Skills','/#skills'],['Work','/#work'],['German','/#german'],['Course','/#course'],['Contact','/#contact']].map(([label,href]) => (
                            <a key={label} href={href} className="hover:text-pink-500 transition-colors">{label}</a>
                        ))}
                    </nav>
                    <span className="block w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full overflow-hidden ring-2 ring-pink-400 ring-offset-2 ring-offset-white dark:ring-offset-[#21161d]"><img src={heroImage} alt={userName} className="w-full h-full object-cover object-[68%_20%] [transform:translateX(-16%)_scale(1.45)]" /></span>
                    <div className="flex items-center gap-2 sm:gap-3">
                        <span className="hidden md:block"><SearchButton /></span>
                        {resumeUrl && <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="shine hidden md:inline-flex px-5 py-2.5 rounded-full bg-pink-500 text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-pink-500/30 active:scale-95 transition">{t.nav.resume}</a>}
                        <span className="hidden sm:grid w-9 h-9 place-items-center text-gray-700" aria-hidden="true">▤</span><span className="hidden sm:grid w-9 h-9 place-items-center text-gray-700" aria-hidden="true">◉</span><span className="hidden sm:block text-pink-500 text-xl leading-none" aria-hidden="true">★</span><span className="hidden sm:block text-gray-800 font-black" aria-hidden="true">➔</span><span className="hidden lg:block font-black italic text-2xl tracking-tighter text-gray-900" aria-hidden="true">SA</span>
                        <button onClick={() => window.dispatchEvent(new Event('open-portfolio-menu'))} aria-label="Open menu" className="p-2.5 rounded-full text-gray-600 dark:text-gray-200 hover:bg-pink-50 dark:hover:bg-white/10 active:scale-95 transition"><MenuIcon className="w-6 h-6" /></button>
                    </div>
                </div>
                <div className="mx-2 sm:mx-4 h-1 rounded-full bg-pink-100 dark:bg-white/10 overflow-hidden">
                    <motion.div className="h-full w-1/3 bg-pink-500 rounded-full" initial={{ x: '-100%' }} animate={{ x: '220%' }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} />
                </div>

                {/* Main card body */}
                <div className="mt-3 grid lg:grid-cols-[360px_1fr_72px] xl:grid-cols-[400px_1fr_76px] gap-3 flex-1">
                    {/* Left info panel */}
                    <div style={{'--d':'0.28s'} as React.CSSProperties} className="hero-rise order-3 lg:order-1 flex flex-col items-stretch lg:items-start gap-4 lg:gap-3 px-3 sm:px-5 lg:px-4 pt-4 pb-1 lg:py-6">
                        <div className="flex lg:block items-center justify-between gap-3">
                            <p className="hidden lg:block text-[11px] font-bold tracking-widest uppercase text-gray-400">Hello, I'm</p>
                            <div className="hidden lg:block mt-8 relative">
                                <p className="text-[54px] xl:text-[68px] font-black uppercase text-gray-900 dark:text-white font-space leading-[0.9] tracking-tight">{userName.split(' ')[0]}</p>
                                <p className="name-blob relative inline-block mt-1 px-5 py-1 -rotate-2 rounded-[2rem] bg-[#3d0a24] shadow-xl">
                                    <span className="absolute -top-2 left-2 right-2 h-1.5 rounded-full bg-pink-500 -rotate-2" aria-hidden="true" />
                                    <span className="text-[46px] xl:text-[58px] font-black italic uppercase text-white font-space leading-none tracking-tight">{userName.split(' ').slice(1).join(' ')}</span>
                                </p>
                                <p className="mt-5 text-sm font-bold tracking-[0.35em] uppercase text-gray-700 dark:text-gray-200">German A1 Journey</p>
                                <p className="mt-1 text-xs tracking-widest text-gray-400">Learning · Creating · Growing</p>
                            </div>
                            <p className="lg:mt-2 inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-50 dark:bg-pink-500/10 border border-pink-200 dark:border-pink-500/30 text-pink-600 dark:text-pink-300 text-xs font-semibold">
                                <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                                {heroAvailableText || t.hero.availableForHire}
                            </p>
                            <span className="lg:hidden text-[11px] font-bold tracking-widest uppercase text-gray-400 text-right">German A1<br className="sm:hidden" /> Journey</span>
                        </div>
                        <div className="lg:mt-4 text-left">
                            <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400">Role</p>
                            <p className="text-base font-bold text-pink-500 font-space uppercase tracking-wide min-h-7 leading-snug">
                                {displayedRole}<span className="border-r-2 border-pink-500 animate-blink ml-0.5">|</span>
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-none lg:max-w-[220px]">{heroSubheading}</p>
                        </div>
                    </div>

                    {/* Huge central photo */}
                    <motion.div style={{y:photoY}} initial={{opacity:0,scale:.985}} animate={{opacity:1,scale:1}} transition={{duration:reduce?0:.8,ease:[0.22,1,0.36,1]}} className="hero-photo-in order-1 lg:order-2 relative rounded-[2rem] sm:rounded-[2.8rem] overflow-hidden bg-pink-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,.6)] min-h-[500px] sm:min-h-[560px] lg:min-h-0 h-full">
                        <img src={heroImage} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-top blur-2xl scale-110 opacity-60" />
                        <img src={heroImage} alt={userName} className="absolute inset-0 w-full h-full object-cover object-[84%_8%] md:object-[82%_10%] scale-[1.18] origin-[50%_16%] md:max-lg:[transform:translateX(-6%)_scale(1.22)] lg:object-[68%_0%] lg:[transform:translateX(-10%)_scale(1.16)] lg:origin-[50%_0%]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" aria-hidden="true" />
                        <span className="hero-sheen" aria-hidden="true" />
                        <span className="sparkle sparkle-1" aria-hidden="true">✦</span>
                        <span className="sparkle sparkle-2" aria-hidden="true">✦</span>
                        <span className="sparkle sparkle-3" aria-hidden="true">★</span>
                        <button
                            onClick={() => setLiked(v => !v)} aria-label="Like"
                            className={`absolute left-4 top-4 w-12 h-12 rounded-full grid place-items-center text-xl shadow-lg transition-transform active:scale-90 ${liked ? 'bg-pink-500 text-white' : 'bg-pink-500/90 text-white hover:scale-105'}`}
                        >♥</button>
                        {/* Glass name badge */}
                        <div className="lg:hidden absolute left-3 right-3 sm:right-auto sm:left-5 bottom-[104px] sm:bottom-20 sm:max-w-sm rounded-[1.6rem] bg-white/25 backdrop-blur-xl border border-white/50 px-4 py-3 sm:px-5 sm:py-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,.45),inset_0_1px_0_rgba(255,255,255,.8)]">
                            <h1 className="text-[34px] sm:text-5xl whitespace-nowrap font-black italic tracking-tight text-white leading-none drop-shadow-[0_2px_10px_rgba(236,44,140,.65)]" style={{fontFamily:"'Segoe Script','Brush Script MT',cursive"}}>
                                {userName.split(' ')[0]}<span className="text-pink-400"> </span>{userName.split(' ').slice(1).join(' ') || ''}
                            </h1>
                        </div>
                        <div className="absolute left-3 right-[84px] sm:right-auto sm:left-5 bottom-3 sm:bottom-5 flex flex-wrap gap-1.5 sm:gap-2">
                            <span className="px-3 py-1.5 rounded-full bg-pink-500 text-white text-[11px] sm:text-xs whitespace-nowrap font-bold shadow-lg shadow-pink-500/40">&lt;/&gt; Web Developer</span>
                            <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-gray-800 text-[11px] sm:text-xs font-bold shadow whitespace-nowrap">✎ Designer</span>
                            <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-gray-800 text-[11px] sm:text-xs font-bold shadow whitespace-nowrap">📍 {userLocation}</span>
                        </div>
                    </motion.div>

                    {/* Right icon rail */}
                    <div style={{'--d':'0.45s'} as React.CSSProperties} className="hero-rise order-2 lg:order-3 hidden lg:flex lg:flex-col flex-row flex-wrap justify-center items-center gap-2.5 py-3 lg:py-6">
                        <button onClick={() => setLiked(v => !v)} aria-label="Like" className={`w-11 h-11 rounded-full grid place-items-center shadow transition active:scale-90 ${liked ? 'bg-pink-500 text-white' : 'bg-pink-50 dark:bg-white/10 text-pink-500'}`}>♥</button>
                        {socials.map((s,i) => (
                            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={{'--d':`${0.55+i*0.09}s`} as React.CSSProperties}
                               className="rail-pop hero-rise w-11 h-11 rounded-full grid place-items-center bg-gray-50 dark:bg-white/10 text-gray-500 dark:text-gray-300 border border-gray-100 dark:border-white/10 hover:text-pink-500 hover:border-pink-300 transition">
                                {s.icon}
                            </a>
                        ))}
                        <span className="lg:mt-auto text-pink-500" aria-hidden="true">★</span>
                    </div>
                </div>

                {/* Bottom strip */}
                <div style={{'--d':'0.55s'} as React.CSSProperties} className="hero-rise mt-2 lg:mt-3 grid gap-4 sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_auto] lg:justify-between items-center px-3 sm:px-5 lg:px-4 py-4 lg:py-3 lg:pr-24 border-t border-pink-100/80 dark:border-white/10 lg:border-t-0">
                    <div className="flex items-center gap-3">
                        <span className="block w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full overflow-hidden ring-2 ring-pink-300"><img src={heroImage} alt="" className="w-full h-full object-cover object-[68%_20%] [transform:translateX(-16%)_scale(1.45)]" /></span>
                        <div>
                            <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400">Media</p>
                            <div className="flex flex-nowrap gap-1.5 sm:gap-2 mt-2">
                                {socials.map(s => (
                                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full grid place-items-center bg-pink-50 dark:bg-white/10 text-pink-600 dark:text-pink-300 border border-pink-100 hover:bg-pink-500 hover:text-white transition [&>svg]:w-[18px] [&>svg]:h-[18px]">{s.icon}</a>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-1 lg:flex lg:flex-wrap">
                        <a href="#contact" className="shine flex items-center justify-center gap-1 px-4 sm:px-5 py-3 rounded-full whitespace-nowrap bg-[linear-gradient(135deg,#a855f7,#7c3aed)] hover:brightness-110 text-white font-bold text-sm shadow-[0_16px_36px_-10px_rgba(147,51,234,.75),inset_0_2px_3px_rgba(255,255,255,.55)] transition active:scale-95">
                            {t.hero.getInTouch} <ArrowRightIcon />
                        </a>
                        <a href={resumeUrl || undefined} target="_blank" rel="noopener noreferrer"
                           className={`shine flex items-center justify-center gap-1 px-4 sm:px-5 py-3 rounded-full whitespace-nowrap bg-[linear-gradient(135deg,#2dd4bf,#14b8a6)] text-white font-bold text-sm shadow-[0_16px_36px_-10px_rgba(20,184,166,.7),inset_0_2px_3px_rgba(255,255,255,.55)] hover:brightness-110 transition active:scale-95 ${!resumeUrl ? 'opacity-50 pointer-events-none' : ''}`}>
                            <DownloadIcon /> {t.hero.downloadResume}
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
