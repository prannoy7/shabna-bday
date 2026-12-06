import React from 'react';
import { motion } from 'framer-motion';
import { BackgroundImage, Sparkles } from './Decorations';
import { ScrollHint } from './Decorations';
import images from '../data/images';
import content from '../data/birthdayContent';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: [0.4, 0, 0.2, 1] } },
});

export default function BirthdayReveal({ onNext }) {
  return (
    <section className="section-full">
      {/* Background */}
      <BackgroundImage
        src={images.birthday01}
        alt="Birthday celebration"
        placeholder="BIRTHDAY_IMAGE_01"
        gradient="linear-gradient(135deg, #4a1a2e 0%, #8b3a52 40%, #c96a80 70%, #7a2a3e 100%)"
      />

      {/* Overlay */}
      <div className="bg-overlay overlay-dark" style={{ zIndex: 1 }} />

      <Sparkles count={6} />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          padding: '2rem 1.5rem',
          textAlign: 'center',
          maxWidth: '500px',
        }}
      >
        {/* Small decorative line */}
        <motion.div {...fadeUp(0.1)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ height: '1px', width: '40px', background: 'rgba(255,255,255,0.35)' }} />
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              6th December
            </span>
            <div style={{ height: '1px', width: '40px', background: 'rgba(255,255,255,0.35)' }} />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h2 {...fadeUp(0.25)}>
          <span
            className="heading-display"
            style={{
              fontSize: 'clamp(2.2rem, 8vw, 3.8rem)',
              color: 'white',
              display: 'block',
              textShadow: '0 2px 20px rgba(0,0,0,0.3)',
            }}
          >
            Happy Birthday,
          </span>
          <span
            className="heading-display"
            style={{
              fontSize: 'clamp(2.8rem, 10vw, 4.8rem)',
              color: '#f5cba7',
              display: 'block',
              lineHeight: 1,
              textShadow: '0 2px 24px rgba(0,0,0,0.3)',
            }}
          >
            Shabu Kuttapi{' '}
            <span role="img" aria-hidden="true" style={{ fontSize: '0.8em' }}>
              {content.reveal.headlineEmoji}
            </span>
          </span>
        </motion.h2>

        {/* Sub-line */}
        <motion.p {...fadeUp(0.5)}>
          <span
            className="text-body"
            style={{ fontSize: 'clamp(1rem, 3.5vw, 1.2rem)', color: 'rgba(255,255,255,0.85)', fontStyle: 'italic' }}
          >
            {content.reveal.subline}
          </span>
        </motion.p>

        {/* Continue button (desktop/tap) */}
        <motion.div {...fadeUp(0.75)} style={{ marginTop: '0.5rem' }}>
          <button
            className="btn-ghost"
            onClick={onNext}
            aria-label="Continue to next section"
          >
            Continue
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>

      <ScrollHint label="Swipe to continue" />
    </section>
  );
}
