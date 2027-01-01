import React, { useState, useEffect, useRef } from 'react';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon, ChevronDownIcon, GithubIcon } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import SearchButton from './SearchButton';

import gsap from 'gsap';
import { motion } from 'framer-motion';

import { Link, useLocation } from 'react-router-dom';

const NavLink: React.FC<{ href: string; children: React.ReactNode; onClick?: () => void; className?: string }> = ({ href, children, onClick, className = '' }) => {
    const [active, setActive] = useState(false);
    const location = useLocation();

    useEffect(() => {
        if (!href.startsWith('/#')) return;
        const check = () => {
            const id = href.replace('/#', '');
            const el = document.getElementById(id);
            if (el) {
                const rect = el.getBoundingClientRect();
                setActive(rect.top <= 120 && rect.bottom >= 120);
            }
        };
        window.addEventListener('scroll', check, { passive: true });
        check();
        return () => window.removeEventListener('scroll', check);
    }, [href]);

    const isHash = href.startsWith('/#');
    const isSamePage = isHash && location.pathname === '/';

    const baseClasses = `relative text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-all duration-300 font-medium text-sm group py-1.5 px-3 rounded-lg ${className}`;

    const content = (
        <>
            <span className="relative z-10">{children}</span>
            {active && (
                <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/5 border-b-2 border-primary rounded-lg -z-0"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
            )}
        </>
    );

    if (isSamePage) {
        return (
            <a href={href} onClick={onClick} className={baseClasses} data-magnetic>
                {content}
            </a>
        );
    }

    return (
        <Link to={href} onClick={onClick} className={baseClasses} data-magnetic>
            {content}
        </Link>
    );
};

const Header: React.FC = () => {
    const { content, t } = usePortfolio();
    const { userName, resumeUrl } = content;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const moreDropdownRef = useRef<HTMLDivElement>(null);
    const location = useLocation();

    const headerRef = useRef<HTMLElement>(null);
    const lastScrollY = useRef(0);



    const hasSectionContent = (id: string): boolean => {
        switch (id) {
            case 'process':
                return Array.isArray(content.processSteps) && content.processSteps.length > 0;
            case 'skills':
                return Array.isArray(content.skillsData) && content.skillsData.length > 0;
            case 'work':
                return Array.isArray(content.projectsData) && content.projectsData.length > 0;
            case 'blog':
                return Array.isArray(content.blogPosts) && content.blogPosts.length > 0;
            case 'testimonials':
                return Array.isArray(content.testimonials) && content.testimonials.length > 0;
            case 'faq':
                return Array.isArray(content.faqs) && content.faqs.length > 0;
            case 'pricing':
                return Array.isArray(content.pricingPlans) && content.pricingPlans.length > 0;
            case 'education':
                return (Array.isArray(content.education) && content.education.length > 0) || 
                       (Array.isArray(content.certifications) && content.certifications.length > 0);
            case 'timeline':
                return Array.isArray(content.timeline) && content.timeline.length > 0;
            case 'resources':
                return Array.isArray(content.resources) && content.resources.length > 0;
            case 'github':
                return !!content.githubConfig?.username && content.githubConfig.username !== '#';
            case 'about':
                return true;
            default:
                return true;
        }
    };

    const ESSENTIAL = ['about','skills','work','german','course','contact'];
    const EXTRA = [
        { id:'resume', label:'Resume' }, { id:'education', label:'Education' },
        { id:'pricing', label:'Pricing' }, { id:'blog', label:'Blog' },
        { id:'faq', label:'FAQ' }, { id:'process', label:'Process' },
        { id:'github', label:'GitHub' }, { id:'resources', label:'Resources' },
        { id:'guestbook', label:'Guestbook' },
    ];
    const sectionLabel = (id:string) => (content.sections||[]).find(sec=>sec.id===id)?.navLabel || id[0].toUpperCase()+id.slice(1);
    const visibleNavLinks = [
        { id:'hero', label:'Home', path:'/#hero' },
        ...ESSENTIAL.map(id=>({ id, label: sectionLabel(id), path:`/#${id}` })),
        ...EXTRA.map(e=>({ id:e.id, label:e.label, path:`/#${e.id}` })),
        ...(content.customPages || []).filter(page => page.visible && page.showInNav)
            .map(page => ({ id: page.id, label: page.navLabel, path: `/p/${page.slug}` }))
    ];
    const mainLinks = visibleNavLinks.slice(1, 7);
    const moreLinks = visibleNavLinks.slice(7);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setIsScrolled(currentScrollY > window.innerHeight * 0.85);
            
            if (currentScrollY > lastScrollY.current && currentScrollY > 85) {
                // Scroll down: hide header
                gsap.to(headerRef.current, { y: '-100%', duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
            } else {
                // Scroll up: show header
                gsap.to(headerRef.current, { y: '0%', duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        const handleClickOutside = (event: MouseEvent) => {
            if (moreDropdownRef.current && !moreDropdownRef.current.contains(event.target as Node)) {
                setIsMoreOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => { const open = () => setIsMenuOpen(true); window.addEventListener('open-portfolio-menu', open); return () => window.removeEventListener('open-portfolio-menu', open); }, []);
    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isMenuOpen]);

    const handleMenuToggle = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const initials = userName.split(' ').map(n => n[0]).join('');

    return (
        <>
            <header 
                ref={headerRef}
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
                    (isScrolled || location.pathname !== '/')
                        ? 'bg-white/75 dark:bg-[#0d1116]/65 backdrop-blur-xl py-3 border-b border-gray-200/30 dark:border-white/10 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.1)] opacity-100 pointer-events-auto'
                        : 'bg-transparent py-5 opacity-0 pointer-events-none -translate-y-4'
                }`}
            >
                <div className="container mx-auto px-6 lg:px-12">
                    <nav className="flex items-center justify-between gap-4">
                        {/* Logo */}
                        <div className="flex-shrink-0 mr-8" data-magnetic>
                            {location.pathname === '/' ? (
                                <a href="/#hero" className="text-2xl font-black tracking-tighter group transition-transform active:scale-95 block font-space">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary group-hover:opacity-80 transition-opacity">
                                        {initials}
                                    </span>
                                </a>
                            ) : (
                                <Link to="/#hero" className="text-2xl font-black tracking-tighter group transition-transform active:scale-95 block font-space">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary group-hover:opacity-80 transition-opacity">
                                        {initials}
                                    </span>
                                </Link>
                            )}
                        </div>

                        {/* Desktop nav */}
                        <div className="hidden lg:flex items-center gap-x-6 xl:gap-x-8 flex-1 justify-center">
                            {mainLinks.map(link => (
                                <NavLink key={link.id} href={link.path}>{link.label}</NavLink>
                            ))}
                            
                            {moreLinks.length > 0 && (
                                <div className="relative" ref={moreDropdownRef}>
                                    <button 
                                        onClick={() => setIsMoreOpen(!isMoreOpen)}
                                        className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${isMoreOpen ? 'text-primary' : 'text-gray-600 dark:text-gray-300 hover:text-primary'}`}
                                        data-magnetic
                                    >
                                        More <ChevronDownIcon className={`transition-transform duration-300 ${isMoreOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    
                                    {isMoreOpen && (
                                        <div className="absolute top-full right-0 mt-4 w-48 bg-white/95 dark:bg-dark-card/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-2xl overflow-hidden animate-fade-in py-2">
                                            {moreLinks.map(link => {
                                                const isHash = link.path.startsWith('/#');
                                                const isSamePage = isHash && location.pathname === '/';
                                                const linkClasses = "block px-5 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-primary/5 hover:text-primary transition-colors";
                                                
                                                if (isSamePage) {
                                                    return (
                                                        <a 
                                                            key={link.id} 
                                                            href={`/#page/${link.id}`}
                                                            onClick={() => setIsMoreOpen(false)}
                                                            className={linkClasses}
                                                            data-magnetic
                                                        >
                                                            {link.label}
                                                        </a>
                                                    );
                                                }
                                                
                                                return (
                                                    <Link 
                                                        key={link.id} 
                                                        to={link.path}
                                                        onClick={() => setIsMoreOpen(false)}
                                                        className={linkClasses}
                                                        data-magnetic
                                                    >
                                                        {link.label}
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-x-2 sm:gap-x-4">
                            <div className="hidden sm:flex items-center gap-2" data-magnetic>
                                <SearchButton />
                            </div>

                            
                            {resumeUrl && (
                                <a
                                    href={resumeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_20px_rgba(0,223,143,0.4)] transition-all active:scale-95 font-space"
                                    data-magnetic
                                >
                                    {t.nav.resume}
                                </a>
                            )}

                            <div className="flex items-center gap-1">
                                <button
                                    onClick={handleMenuToggle}
                                    className="p-2.5 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                                    aria-label="Toggle menu"
                                    data-magnetic
                                >
                                    {isMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                                </button>
                            </div>
                        </div>
                    </nav>
                </div>
            </header>


            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={closeMenu}
            />

            {/* Mobile Menu Drawer */}
            <div className={`fixed top-0 right-0 h-full w-[92vw] max-w-sm z-[201] transform transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="h-full bg-[#fdf3f7]/95 dark:bg-dark-bg backdrop-blur-xl shadow-[-10px_0_30px_rgba(0,0,0,0.1)] flex flex-col rounded-l-[2rem] border-l border-pink-100">
                    <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
                        <span className="font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{initials}</span>
                        <button onClick={closeMenu} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">
                            <CloseIcon className="w-6 h-6" />
                        </button>
                    </div>
                    <div className="p-5 flex-1 overflow-y-auto">
                        <p className="px-1 pb-3 text-[11px] font-black tracking-[0.3em] uppercase text-pink-500">Menu</p>
                        <div className="grid grid-cols-2 gap-3">
                        {visibleNavLinks.map(link => {
                            const glyphs: Record<string,string> = { hero:'⌂', about:'◎', skills:'✦', work:'▣', german:'DE', course:'🎓', contact:'✉', resume:'▤', education:'🎓', pricing:'৳', blog:'✎', faq:'?', process:'↻', resources:'▦', guestbook:'♥' };
                            return (
                            <a key={link.id}
                               href={link.id === 'hero' ? '/#hero' : link.path.startsWith('/#') ? `/#page/${link.id}` : link.path}
                               onClick={closeMenu}
                               className="group rounded-[1.4rem] bg-white/70 dark:bg-white/5 backdrop-blur-md border border-pink-100 dark:border-white/10 shadow-[0_10px_30px_-12px_rgba(236,44,140,0.35)] p-3.5 flex flex-col gap-2.5 hover:border-pink-300 hover:-translate-y-0.5 transition-all active:scale-95">
                                <span className="w-11 h-11 rounded-full grid place-items-center bg-gradient-to-br from-pink-500 to-[#7a103f] text-white text-base font-black shadow-lg shadow-pink-500/30 [&>svg]:w-5 [&>svg]:h-5">
                                    {link.id === 'github' ? <GithubIcon /> : (glyphs[link.id] || '★')}
                                </span>
                                <span className="flex items-center justify-between font-bold text-gray-800 dark:text-gray-100 group-hover:text-pink-600 transition-colors">{link.label}<span className="text-pink-400">→</span></span>
                            </a>
                            );
                        })}
                        </div>
                        <div className="pt-8 flex justify-center">
                            <SearchButton />
                        </div>
                        {resumeUrl && (
                            <a
                                href={resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeMenu}
                                className="mt-8 text-center px-6 py-4 rounded-2xl text-white font-bold bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/20 transition-transform active:scale-95"
                            >
                                {t.nav.resume}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
