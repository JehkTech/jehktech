'use client';

import { Fragment, useEffect, useState } from 'react';
import { AGENCY_BRAND } from '@/data/jehktechData';

const NAV_LINKS = [
  { label: 'Clients', href: '#clients', topic: 'clients' },
  { label: 'Products', href: '#products', topic: 'saas' },
  { label: 'Fintech', href: '#fintech', topic: 'fintech' },
  { label: 'Studio', href: '#studio', topic: 'studio' },
] as const;

interface NavbarProps {
  onSelectTopic?: (topic: string) => void;
}

export default function Navbar({ onSelectTopic }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    topic?: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    if (topic) {
      onSelectTopic?.(topic);
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5 transition-colors duration-200 ${
          scrolled
            ? 'bg-black/75 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        {/* Logo (left) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onSelectTopic?.('reset');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 text-white shrink-0"
        >
          <span
            className="text-[20px] sm:text-[25px] tracking-tight text-white whitespace-nowrap"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {AGENCY_BRAND.name}
          </span>
          <span
            className="text-[24px] sm:text-[28px] text-white select-none leading-none"
            style={{ letterSpacing: '-0.02em' }}
            aria-hidden="true"
          >
            ✳︎
          </span>
        </a>

        {/* Desktop nav links (center, hidden below md) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center text-[20px] text-white"
        >
          {NAV_LINKS.map((item, index) => (
            <Fragment key={item.label}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.topic)}
                className="hover:opacity-60 transition-opacity whitespace-nowrap"
              >
                {item.label}
              </a>
              {index < NAV_LINKS.length - 1 && (
                <span aria-hidden="true">, &nbsp;</span>
              )}
            </Fragment>
          ))}
        </nav>

        {/* Desktop CTA (right, hidden below md) */}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, '#contact')}
          className="hidden md:inline-block text-[20px] text-white underline underline-offset-4 hover:opacity-60 transition-opacity whitespace-nowrap shrink-0"
        >
          Get in touch
        </a>

        {/* Mobile hamburger (visible below md) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={
            menuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 cursor-pointer"
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-[15] bg-black/90 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href, item.topic)}
            className="text-[32px] font-medium text-white hover:opacity-60 transition-opacity"
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, '#contact')}
          className="text-[32px] font-medium text-white underline underline-offset-4 hover:opacity-60 transition-opacity"
        >
          Get in touch
        </a>
      </div>
    </>
  );
}
