'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ApplicationForm from '@/components/ApplicationForm';
import SuccessScreen from '@/components/SuccessScreen';

export default function HomePage() {
  const [submitted, setSubmitted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll-to-top button visibility
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleReturnHome = () => {
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <Navbar />

      <main>
        {submitted ? (
          <SuccessScreen onReturnHome={handleReturnHome} />
        ) : (
          <>
            {/* ── Hero Section ────────────────────────────────────────── */}
            <section
              aria-label="Hero"
              className="hero-gradient relative overflow-hidden pt-24 sm:pt-32 pb-20 sm:pb-24 px-4 sm:px-6"
            >
              {/* Decorative blobs */}
              <div
                className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
                style={{ background: '#d4a800', transform: 'translate(-50%, -50%)' }}
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl"
                style={{ background: '#d4a800', transform: 'translate(50%, 50%)' }}
                aria-hidden="true"
              />

              <div className="max-w-4xl mx-auto text-center relative z-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 glass text-white/80 animate-fadeIn">
                  <span
                    className="w-2 h-2 rounded-full bg-green-400 animate-pulse"
                    aria-hidden="true"
                  />
                  Now Accepting Applications
                </div>

                {/* Headline */}
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5 sm:mb-6 animate-fadeInUp">
                  Join{' '}
                  <span
                    className="gold-underline"
                    style={{ color: '#f0de70' }}
                  >
                    Noah Fearnley
                  </span>{' '}
                  as a Virtual Assistant
                </h1>

                {/* Description */}
                <p
                  className="text-base sm:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 animate-fadeInUp delay-100"
                  style={{ color: 'rgba(255,255,255,0.75)' }}
                >
                  We&apos;re looking for organized, reliable, and motivated Virtual Assistants to join our growing team. Complete the application form below and we&apos;ll review your submission.
                </p>

                {/* CTA Button */}
                <a
                  href="#apply"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 animate-fadeInUp delay-200"
                  style={{
                    background: 'linear-gradient(135deg, #d4a800 0%, #f0de70 100%)',
                    color: '#06113d',
                    boxShadow: '0 8px 30px rgba(212,168,0,0.4)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 14px 40px rgba(212,168,0,0.5)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = '';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 30px rgba(212,168,0,0.4)';
                  }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Apply Now
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </a>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-14 animate-fadeInUp delay-300">
                  {[
                    { value: '100%', label: 'Remote' },
                    { value: 'Flexible', label: 'Hours' },
                    { value: 'Global', label: 'Team' },
                  ].map((stat) => (
                    <div key={stat.label} className="glass rounded-xl py-4 px-2 text-center">
                      <div className="text-xl font-bold" style={{ color: '#f0de70' }}>{stat.value}</div>
                      <div className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wave divider */}
              <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none" aria-hidden="true">
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ height: '60px', width: '100%' }}>
                  <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="var(--bg-secondary)" />
                </svg>
              </div>
            </section>

            {/* ── Form Intro strip ────────────────────────────────────── */}
            <section
              className="py-12 px-4 sm:px-6 text-center"
              style={{ backgroundColor: 'var(--bg-secondary)' }}
            >
              <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 animate-fadeInUp" style={{ color: 'var(--text-primary)' }}>
                  Start Your Application
                </h2>
                <p className="animate-fadeInUp delay-100" style={{ color: 'var(--text-secondary)' }}>
                  Complete all sections below. Your progress is auto-saved, so you can come back anytime without losing your work.
                </p>
              </div>
            </section>

            {/* ── Application Form ────────────────────────────────────── */}
            <section
              style={{ backgroundColor: 'var(--bg-secondary)', paddingTop: '1rem', paddingBottom: '4rem' }}
            >
              <ApplicationForm onSubmitSuccess={() => setSubmitted(true)} />
            </section>
          </>
        )}
      </main>

      <Footer />

      {/* ── Scroll to Top Button ─────────────────────────────────────── */}
      {showScrollTop && (
        <button
          id="scroll-to-top-btn"
          onClick={scrollToTop}
          className="scroll-top-btn animate-fadeIn"
          aria-label="Scroll to top"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </>
  );
}
