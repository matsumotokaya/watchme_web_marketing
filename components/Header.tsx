'use client';

import { ui } from '@/lib/ui';
import { Locale, pathFor } from '@/lib/site';
import { Languages } from './Preferences';
import Link from 'next/link';
import AppDownload from './AppDownload';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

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
          <Link href={pathFor(lang, '#features')} className="nav-link">{ui.works[lang]}</Link>
          <Link href={pathFor(lang, 'resources')} className="nav-link">{ui.resources[lang]}</Link>
          <Link href={pathFor(lang, '#faq')} className="nav-link">{ui.faq[lang]}</Link>
          <Link href={pathFor(lang, '#pricing')} className="nav-link">{ui.pricing[lang]}</Link>
          <Link href={pathFor(lang, '#business')} className="nav-link">{ui.business[lang]}</Link>
          <Link href={pathFor(lang, 'company')} className="nav-link">{ui.approach[lang]}</Link>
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
          <div className="mobile-menu-content">
            <Link href={pathFor(lang, '')} className="mobile-nav-link" onClick={closeMobileMenu}>
              {ui.top[lang]}
            </Link>
            <Link href={pathFor(lang, '#features')} className="mobile-nav-link" onClick={closeMobileMenu}>
              {ui.works[lang]}
            </Link>
            <Link href={pathFor(lang, 'resources')} className="mobile-nav-link" onClick={closeMobileMenu}>
              {ui.resources[lang]}
            </Link>
            <Link href={pathFor(lang, '#faq')} className="mobile-nav-link" onClick={closeMobileMenu}>
              {ui.faq[lang]}
            </Link>
            <Link href={pathFor(lang, '#pricing')} className="mobile-nav-link" onClick={closeMobileMenu}>
              {ui.pricing[lang]}
            </Link>
            <Link href={pathFor(lang, '#business')} className="mobile-nav-link" onClick={closeMobileMenu}>
              {ui.business[lang]}
            </Link>
            <Link href={pathFor(lang, 'company')} className="mobile-nav-link" onClick={closeMobileMenu}>
              {ui.approach[lang]}
            </Link>
            <div className="mobile-menu-download" onClick={closeMobileMenu}>
              <AppDownload lang={lang} qr={false} />
            </div>
          </div>
        </div>,
        document.body
      )}
    </nav>
  );
}
