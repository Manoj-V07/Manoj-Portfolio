'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMode } from '@/context/ModeContext';

/* ─── Animatable winking face ──────────────────────────────────────────────── */
const WinkFace: React.FC<{ size: number }> = ({ size }) => (
  <svg
    id="wink-face"
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0, overflow: 'visible' }}
  >
    <circle cx="50" cy="50" r="48" fill="#FFD400" stroke="#111111" strokeWidth="3" />
    {/* Left eye — always open */}
    <ellipse cx="34" cy="40" rx="6" ry="7" fill="#111111" />
    <ellipse cx="34" cy="38" rx="2.5" ry="2.5" fill="white" />
    {/* Right eye open — hidden during wink */}
    <g id="right-eye-open">
      <ellipse cx="66" cy="40" rx="6" ry="7" fill="#111111" />
      <ellipse cx="66" cy="38" rx="2.5" ry="2.5" fill="white" />
    </g>
    {/* Right eye closed — shown during wink */}
    <line
      id="right-eye-closed"
      x1="60" y1="40" x2="72" y2="40"
      stroke="#111111" strokeWidth="3.5" strokeLinecap="round"
      style={{ display: 'none' }}
    />
    {/* Smile */}
    <path d="M 32 62 Q 50 78 68 62" stroke="#111111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
  </svg>
);

/* ─── Component ────────────────────────────────────────────────────────────── */
export const OpeningSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { hasVisitedBefore, markVisited } = useMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    // Strict-mode guard — run only once
    if (hasRun.current) return;
    hasRun.current = true;

    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ── Reduced motion / returning visitor: show static, fade out ── */
    if (prefersReduced || hasVisitedBefore) {
      // Show everything immediately
      gsap.set('#loader-name span', { y: 0, opacity: 1 });
      gsap.set('#loader-phrase', { x: 0, opacity: 1 });
      gsap.set('#loader-face-wrap', { x: 0, opacity: 1, rotation: 0 });

      gsap.to(container, {
        opacity: 0,
        duration: 0.4,
        delay: prefersReduced ? 1.0 : 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          markVisited();
          onComplete();
        },
      });
      return;
    }

    /* ── Set ALL initial states before first paint ── */
    gsap.set('#loader-name span', { y: '-110vh', opacity: 0 });
    gsap.set('#loader-phrase', { x: '70vw', opacity: 0 });
    gsap.set('#loader-face-wrap', { x: '80vw', opacity: 0, rotation: 360 });
    gsap.set('#right-eye-closed', { display: 'none' });
    gsap.set('#right-eye-open', { display: 'block' });
    gsap.set('#loader-accent', { scaleX: 0, opacity: 0 });

    /* ── Build the master timeline ── */
    const tl = gsap.timeline({
      onComplete: () => {
        markVisited();
        onComplete();
      },
    });

    // 1. Letters drop one by one with bounce
    tl.to('#loader-name span', {
      y: 0,
      opacity: 1,
      duration: 0.48,
      ease: 'back.out(1.6)',
      stagger: 0.12,
    });

    // 2. Phrase slides in from right
    tl.to(
      '#loader-phrase',
      { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
      '+=0.08',
    );

    // 3. Accent line grows
    tl.to(
      '#loader-accent',
      { scaleX: 1, opacity: 1, duration: 0.4, ease: 'power2.out' },
      '<0.1',
    );

    // 4. Face rolls in from right, decelerating
    tl.to(
      '#loader-face-wrap',
      {
        x: 0,
        opacity: 1,
        rotation: 0,
        duration: 0.7,
        ease: 'power3.out',
      },
      '-=0.05',
    );

    // 5. Pause upright
    tl.to({}, { duration: 0.12 });

    // 6. Wink: swap eyes
    tl.call(() => {
      gsap.set('#right-eye-open', { display: 'none' });
      gsap.set('#right-eye-closed', { display: 'block' });
    });

    // 7. Hold wink
    tl.to({}, { duration: 0.26 });

    // 8. Open eye again
    tl.call(() => {
      gsap.set('#right-eye-closed', { display: 'none' });
      gsap.set('#right-eye-open', { display: 'block' });
    });

    // 9. Hold final composition
    tl.to({}, { duration: 0.35 });

    // 10. Exit: slide entire loader upward and fade
    tl.to(container, {
      y: '-100vh',
      opacity: 0,
      duration: 0.42,
      ease: 'power2.inOut',
    });

    return () => { tl.kill(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: '#FAFAF7',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* MANOJ — each letter individually animatable */}
      <div
        id="loader-name"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: '0.02em',
          overflow: 'visible',
          lineHeight: 1,
        }}
      >
        {['M', 'A', 'N', 'O', 'J'].map((l, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-heading, "Space Grotesk", sans-serif)',
              fontWeight: 900,
              color: '#111111',
              fontSize: 'clamp(3.2rem, 13vw, 7.5rem)',
              lineHeight: 1,
              display: 'inline-block',
              willChange: 'transform',
            }}
          >
            {l}
          </span>
        ))}
      </div>

      {/* Subtitle row: phrase + face inline */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '0.4em',
          marginTop: '0.6rem',
          padding: '0 1rem',
          overflow: 'visible',
          maxWidth: '100vw',
        }}
      >
        <div
          id="loader-phrase"
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.4em',
            willChange: 'transform',
          }}
        >
          {['ASPIRING', 'FULL', 'STACK', 'DEVELOPER'].map((word) => (
            <span
              key={word}
              style={{
                fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)',
                fontWeight: 600,
                color: '#5F5F5F',
                fontSize: 'clamp(0.55rem, 2.2vw, 0.85rem)',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {word}
            </span>
          ))}
        </div>

        {/* Face — sits inline after DEVELOPER */}
        <div
          id="loader-face-wrap"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            willChange: 'transform',
            flexShrink: 0,
          }}
        >
          <WinkFace size={42} />
        </div>
      </div>

      {/* Yellow accent line */}
      <div
        id="loader-accent"
        style={{
          marginTop: '1.5rem',
          height: '2px',
          width: 'clamp(3rem, 8vw, 5rem)',
          backgroundColor: '#FFD400',
          transformOrigin: 'left center',
          willChange: 'transform',
        }}
      />
    </div>
  );
};
