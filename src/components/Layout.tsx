import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Menu from 'lucide-react/dist/esm/icons/menu.js';
import X from 'lucide-react/dist/esm/icons/x.js';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/site/ThemeToggle';
import { cn } from '@/lib/utils';
import { contact } from '../data/portfolio';

const GITHUB_URL = 'https://github.com/KT-Devv';

const navItems = [
  { label: 'Projects', path: '/projects' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Education', path: '/education' },
  { label: 'Contact', path: '/contact' },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'py-2 font-medium decoration-[3px] underline-offset-8 transition-colors duration-150 hover:text-accent',
    isActive && 'underline decoration-ink',
  );

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // Close the mobile menu on any navigation (including browser back/forward).
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[70] bg-accent px-4 py-3 font-semibold text-mat focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-rule bg-mat">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-20">
          <Link to="/" aria-label="Ktdevv, home" className="flex items-center">
            <Logo className="h-9 w-auto" />
          </Link>
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="link">
              View CV
            </a>
          </div>
          <div className="ml-auto mr-2 lg:ml-7 lg:mr-0">
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="-mr-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
        {isOpen && (
          <div id="mobile-menu" className="absolute inset-x-0 top-full border-b-2 border-ink bg-mat px-5 pb-6 pt-2 lg:hidden">
            {[{ label: 'Home', path: '/' }, ...navItems].map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setIsOpen(false)}
                className={(state) => cn(navLinkClass(state), 'block border-b border-rule py-3 text-lg')}
              >
                {item.label}
              </NavLink>
            ))}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="link mt-5 inline-block text-lg">
              View CV
            </a>
          </div>
        )}
      </header>
    </>
  );
};

export const Footer: React.FC = () => (
  <footer className="border-t border-rule">
    <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-20">
      <p className="text-muted">© {new Date().getFullYear()} Oheneba Kwaku Tawiah Ntim</p>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
        <a href={`mailto:${contact.email}`} className="link">Email</a>
      </div>
    </div>
  </footer>
);
