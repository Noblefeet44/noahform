'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Load dark mode preference
    const saved = localStorage.getItem('apex-dark-mode');
    if (saved !== null) {
      setDarkMode(saved === 'true');
    } else {
      setDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('apex-dark-mode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[var(--bg-primary)] border-b border-[var(--border-color)] shadow-md'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-sm"
            style={{ background: 'linear-gradient(135deg, #1e3b8a, #d4a800)' }}
          >
            AA
          </div>
          <span
            className="font-bold text-lg tracking-tight transition-colors"
            style={{ color: 'var(--text-primary)' }}
          >
            Apex Agency
          </span>
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Dark Mode Toggle */}
          <button
            id="dark-mode-toggle"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setDarkMode(!darkMode)}
            className="relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            style={{
              background: darkMode
                ? 'linear-gradient(135deg, #1e3b8a, #d4a800)'
                : '#cbd5e0',
            }}
          >
            <span
              className="absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 flex items-center justify-center text-xs"
              style={{ transform: darkMode ? 'translateX(28px)' : 'translateX(0)' }}
            >
              {darkMode ? '🌙' : '☀️'}
            </span>
          </button>

          {/* Apply CTA (desktop) */}
          <a
            href="#apply"
            className="hidden sm:inline-flex btn-primary py-2 px-5 text-sm"
          >
            Apply Now
          </a>
        </div>
      </div>
    </header>
  );
}
