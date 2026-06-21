
import React, { useState, useEffect } from 'react';
import { Page, AppTheme } from '../types';

interface NavbarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  currentTheme: AppTheme;
  setTheme: (theme: AppTheme) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage, currentTheme, setTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const leftItems: { label: string; value: Page }[] = [
    { label: 'ACCUEIL', value: 'HOME' },
    { label: 'PROJETS', value: 'WORK' }
  ];
  const rightItems: { label: string; value: Page }[] = [
    { label: 'À PROPOS', value: 'ABOUT' },
    { label: 'CONTACT', value: 'CONTACT' }
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-[1200ms] px-12 md:px-20 ${
      scrolled ? 'py-6 bg-[var(--bg-primary)]/90 backdrop-blur-md' : 'py-12 bg-transparent'
    }`}>
      <div className="max-w-[2400px] mx-auto flex justify-between items-center relative">
        
        {/* Navigation Gauche */}
        <ul className="hidden md:flex gap-x-12 flex-1">
          {leftItems.map((item) => (
            <li key={item.value}>
              <button
                onClick={() => setActivePage(item.value)}
                className={`text-[9px] architectural-font transition-opacity duration-700 ${
                  activePage === item.value ? 'opacity-100 font-bold' : 'opacity-30 hover:opacity-100'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Logo Central */}
        <div className="flex-shrink-0 text-center">
          <h1 
            className="serif-heading text-lg md:text-2xl cursor-pointer logo-tracking transition-all duration-1000"
            onClick={() => setActivePage('HOME')}
          >
            ALI LAHLOU
          </h1>
        </div>

        {/* Navigation Droite */}
        <div className="flex-1 flex justify-end items-center gap-12">
          <ul className="hidden md:flex gap-x-12">
            {rightItems.map((item) => (
              <li key={item.value}>
                <button
                  onClick={() => setActivePage(item.value)}
                  className={`text-[9px] architectural-font transition-opacity duration-700 ${
                    activePage === item.value ? 'opacity-100 font-bold' : 'opacity-30 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          
          <div className="hidden lg:flex items-center gap-4 border-l border-[var(--ui-border)] pl-10">
            <button onClick={() => setTheme('classic')} className={`w-2 h-2 rounded-full bg-[#6B5E4F] ${currentTheme === 'classic' ? 'scale-150 ring-1 ring-[var(--text-primary)] ring-offset-4 ring-offset-[var(--bg-primary)]' : 'opacity-20'}`} />
            <button onClick={() => setTheme('stone')} className={`w-2 h-2 rounded-full bg-[#5E6158] ${currentTheme === 'stone' ? 'scale-150 ring-1 ring-[var(--text-primary)] ring-offset-4 ring-offset-[var(--bg-primary)]' : 'opacity-20'}`} />
            <button onClick={() => setTheme('midnight')} className={`w-2 h-2 rounded-full bg-[#A89B8C] ${currentTheme === 'midnight' ? 'scale-150 ring-1 ring-[var(--text-primary)] ring-offset-4 ring-offset-[var(--bg-primary)]' : 'opacity-20'}`} />
          </div>

          <button className="md:hidden architectural-font text-[9px] opacity-40">MENU</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
