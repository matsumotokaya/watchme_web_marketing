'use client';

import { ui } from '@/lib/ui';
import { Locale, pathFor } from '@/lib/site';
import { Languages } from './Preferences';
import Link from 'next/link';
import AppDownload from './AppDownload';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const menu = [
  { path: '#features', label: ui.overview },
  { path: 'use-cases', label: ui.cases },
  { path: '#pricing', label: ui.pricing },
  { path: 'resources', label: ui.resources },
  { path: 'business', label: ui.business },
];

function DashboardLink({ lang, onClick }: { lang: Locale; onClick?: () => void }) {
  return (
    <a className="dashboard-link" href="https://app.hey-watch.me/" onClick={onClick}>
      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <circle cx="12" cy="7" r="4" />
        <path d="M4 21v-1a7 6 0 0 1 7-6h2a7 6 0 0 1 7 6v1" />
      </svg>
      {ui.dashboard[lang]}
    </a>
  );
}

export default function Header({ lang }: { lang: Locale }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 20, right: 20 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      // Calculate button position when menu opens
      const button = document.querySelector('.mobile-menu-button:not(.overlay-button)') as HTMLElement;
      if (button) {
        const rect = button.getBoundingClientRect();
        setButtonPosition({
          top: rect.top,
          right: window.innerWidth - rect.right + 3, // Adjust 3px to the left
        });
      }
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      setIsScrolled(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    // Prevent body scroll when menu is open
    if (!isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <Link href={pathFor(lang, '')}>
            <Image
              src="/images/logo_watchme_001.svg"
              alt="WatchMe Logo"
              className="logo-image"
              width={150}
              height={40}
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="nav-menu">
          {menu.map(({ path, label }) => (
            <Link key={path} href={pathFor(lang, path)} className="nav-link">{label[lang]}</Link>
          ))}
          <DashboardLink lang={lang} />
        </div>

        <Languages lang={lang} />
        <button
          className={`mobile-menu-button ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? (ui.close[lang]) : (ui.menu[lang])}
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <line
              className="line line-top"
              x1="6" y1="13" x2="30" y2="13"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              className="line line-bottom"
              x1="6" y1="23" x2="30" y2="23"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay - Rendered via Portal */}
      {mounted && isMobileMenuOpen && createPortal(
        <div className="mobile-menu-overlay">
          {/* Close button inside overlay */}
          <button
            className="mobile-menu-button overlay-button open"
            onClick={closeMobileMenu}
            aria-label={ui.close[lang]}
            style={{
              top: `${buttonPosition.top}px`,
              right: `${buttonPosition.right}px`,
            }}
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <line
                className="line line-top"
                x1="6" y1="13" x2="30" y2="13"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                className="line line-bottom"
                x1="6" y1="23" x2="30" y2="23"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <Languages lang={lang} />
          <div className="mobile-menu-content">
            {menu.map(({ path, label }) => (
              <Link key={path} href={pathFor(lang, path)} className="mobile-nav-link" onClick={closeMobileMenu}>
                {label[lang]}
              </Link>
            ))}
            <DashboardLink lang={lang} onClick={closeMobileMenu} />
            <div className="mobile-menu-download" onClick={closeMobileMenu}>
              <AppDownload placement="menu" lang={lang} qr={false} />
            </div>
          </div>
        </div>,
        document.body
      )}
    </nav>
  );
}
