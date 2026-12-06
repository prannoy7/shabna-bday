import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BackgroundImage, FloatingHearts, Sparkles, ConfettiBurst } from './Decorations';
import images from '../data/images';
import content from '../data/birthdayContent';
import { RotateCcw } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: [0.4, 0, 0.2, 1] } },
});

export default function FinalCelebration({ onReplay }) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="section-full">
      {/* Background */}
      <BackgroundImage
        src={images.final}
        alt="Birthday celebration finale"
        placeholder="BIRTHDAY_FINAL_IMAGE"
        gradient="linear-gradient(135deg, #1a0a1e 0%, #4a1a3e 30%, #8b3a5e 60%, #c97a8a 100%)"
      />

      {/* Overlay */}
      <div
        className="bg-overlay"
        style={{
          zIndex: 1,
          background:
            'linear-gradient(to bottom, rgba(20,5,15,0.5) 0%, rgba(20,5,15,0.35) 50%, rgba(20,5,15,0.65) 100%)',
        }}
      />

      <FloatingHearts count={14} />
      <Sparkles count={12} />
      <ConfettiBurst active={showConfetti} />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem',
          padding: 'clamp(2rem, 8svh, 4rem) 1.75rem',
          textAlign: 'center',
          maxWidth: '520px',
        }}
      >
        {/* Headline */}
        <motion.div {...fadeUp(0)}>
          <span
            className="text-hand"
            style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.65)', display: 'block', marginBottom: '0.4rem' }}
          >
            with all my love
          </span>
          <h2
            className="heading-display"
            style={{
              fontSize: 'clamp(2.4rem, 9vw, 4.2rem)',
              color: 'white',
              textShadow: '0 2px 24px rgba(0,0,0,0.35)',
              lineHeight: 1.1,
            }}
          >
            Happy Birthday,{' '}
            <span style={{ color: '#f5cba7' }}>Kuttapi</span>
            <span role="img" aria-hidden="true" style={{ fontSize: '0.7em', marginLeft: '0.2em' }}>
              {content.final.headlineEmoji}
            </span>
          </h2>
        </motion.div>

        {/* Subline */}
        <motion.p {...fadeUp(0.35)}>
          <span
            className="heading-display"
            style={{
              fontSize: 'clamp(1.1rem, 4vw, 1.5rem)',
              color: 'rgba(255,255,255,0.85)',
              fontStyle: 'italic',
            }}
          >
            {content.final.subline}
          </span>
        </motion.p>

        {/* Decorative hearts row */}
        <motion.div {...fadeUp(0.5)} style={{ display: 'flex', gap: '0.5rem', fontSize: '1.2rem' }}>
          {['❤️', '🌸', '✨', '🌸', '❤️'].map((e, i) => (
            <span key={i} role="img" aria-hidden="true">{e}</span>
          ))}
        </motion.div>

        {/* Made with love */}
        <motion.p
          {...fadeUp(0.65)}
          className="text-body"
          style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.05em' }}
        >
          {content.final.madeWith}
        </motion.p>

        {/* Replay button */}
        <motion.div {...fadeUp(0.8)}>
          <button
            className="btn-ghost"
            onClick={onReplay}
            aria-label="Replay the birthday surprise from the beginning"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <RotateCcw size={14} />
            {content.final.replayButton}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
