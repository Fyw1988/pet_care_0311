'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const linkClass = 'text-sm font-medium text-[--brown-light] hover:text-[--coral] transition-colors duration-250 relative after:content-[\'\'] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[--coral] after:transition-all after:duration-300 after:rounded-sm hover:after:w-full';

  const mobileMenuOpen = menuOpen ? 'max-md:opacity-100 max-md:pointer-events-auto' : 'max-md:opacity-0 max-md:-translate-y-full';

  return (
    <nav className={'fixed top-0 left-0 right-0 z-50 bg-[--cream]/92 backdrop-blur-md border-b border-[--teal]/15 transition-shadow duration-300' + (scrolled ? ' scrolled' : '')}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[68px]">
        <a href="#" className="flex items-center gap-2.5 font-bold text-xl text-[--coral] whitespace-nowrap">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" fill="#e8845a" opacity=".15"/>
            <path d="M10 20c0-3.5 2-6 6-6s6 2.5 6 6" stroke="#e8845a" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
            <ellipse cx="13" cy="14" rx="1.8" ry="2" fill="#3d2c2a"/>
            <ellipse cx="19" cy="14" rx="1.8" ry="2" fill="#3d2c2a"/>
            <circle cx="13.5" cy="13.5" r=".8" fill="#fff"/>
            <circle cx="19.5" cy="13.5" r=".8" fill="#fff"/>
            <path d="M14 18c.5.7 1.5 1 2 1s1.5-.3 2-1" stroke="#e8845a" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          </svg>
          爪爪乐园
        </a>

        <div className={'nav-links flex items-center gap-8 max-md:fixed max-md:top-[68px] max-md:left-0 max-md:right-0 max-md:bg-[--cream]/98 max-md:backdrop-blur-md max-md:flex-col max-md:p-6 max-md:gap-4 max-md:shadow-[--shadow] max-md:border-b max-md:border-[--teal]/15 max-md:transition-all max-md:duration-350 max-md:pointer-events-none ' + mobileMenuOpen}>
          <a href="#about" onClick={closeMenu} className={linkClass}>关于我们</a>
          <a href="#services" onClick={closeMenu} className={linkClass}>服务项目</a>
          <a href="#pricing" onClick={closeMenu} className={linkClass}>价格方案</a>
          <a href="#contact" onClick={closeMenu} className="bg-[--coral] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[--coral-dark] transition-colors">立即预约</a>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="hidden max-md:block bg-transparent border-none cursor-pointer p-1" aria-label="菜单">
          <span className={'block w-6 h-0.5 bg-[--brown] my-1.5 transition-all duration-300 rounded-sm' + (menuOpen ? ' rotate-45 translate-y-[7px]' : '')}></span>
          <span className={'block w-6 h-0.5 bg-[--brown] my-1.5 transition-all duration-300 rounded-sm' + (menuOpen ? ' opacity-0' : '')}></span>
          <span className={'block w-6 h-0.5 bg-[--brown] my-1.5 transition-all duration-300 rounded-sm' + (menuOpen ? ' -rotate-45 -translate-y-[7px]' : '')}></span>
        </button>
      </div>
    </nav>
  );
}