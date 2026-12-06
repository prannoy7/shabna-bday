import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ParticlesBackground, Sparkles, ConfettiBurst } from './Decorations';
import content from '../data/birthdayContent';

const containerVariants = {
  initial: { opacity: 1 },
  exit: {
    opacity: 0,
    scale: 1.08,
    transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1] },
  },
};

const textVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1] } },
};

const giftVariants = {
  idle: { y: 0, scale: 1 },
  open: {
    scale: [1, 1.2, 0.9, 1.15, 1],
    rotate: [0, -8, 8, -4, 0],
    transition: { duration: 0.6, ease: 'easeInOut' },
  },
};

function GiftIcon({ isOpening }) {
  return (
    <motion.div
      variants={giftVariants}
      animate={isOpening ? 'open' : 'idle'}
      style={{ position: 'relative', zIndex: 2 }}
    >
      <div style={{ fontSize: '6rem', lineHeight: 1, filter: 'drop-shadow(0 8px 24px rgba(200,100,120,0.4))' }}>
        🎁
      </div>
    </motion.div>
  );
}

export default function IntroScreen({ onComplete }) {
  const [isOpening, setIsOpening] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setShowConfetti(true);
    setTimeout(() => onComplete(), 1400);
  };

  return (
    <AnimatePresence>
      {!isOpening || true ? (
        <motion.section
          className="section-full"
          variants={containerVariants}
          initial="initial"
          exit="exit"
          style={{
            background:
              'radial-gradient(ellipse at 60% 40%, #f7d6e0 0%, #fdf0e8 40%, #f5e6d3 70%, #f0d9b5 100%)',
            isolation: 'isolate',
          }}
        >
          <ParticlesBackground count={18} />
          <Sparkles count={10} />

          {/* Glow rings */}
          <div
            className="glow-ring"
            style={{ width: '260px', height: '260px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
          />
          <div
            className="glow-ring"
            style={{
              width: '340px',
              height: '340px',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animationDelay: '1.5s',
              opacity: 0.15,
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
              padding: '2rem',
              textAlign: 'center',
              maxWidth: '380px',
            }}
          >
            {/* Gift icon with bob animation */}
            <div className="gift-bob">
              <GiftIcon isOpening={isOpening} />
            </div>

            {/* Greeting */}
            <motion.div
              variants={textVariants}
              initial="initial"
              animate="animate"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
            >
              <span
                className="text-hand"
                style={{ fontSize: '1.1rem', color: '#8b5e4a', letterSpacing: '0.03em' }}
              >
                {content.intro.greeting}
              </span>
              <h1
                className="heading-display"
                style={{
                  fontSize: 'clamp(1.65rem, 6vw, 2.4rem)',
                  color: '#5c3d2e',
                  lineHeight: 1.25,
                }}
              >
                {content.intro.teaser}
              </h1>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <button
                className="btn-primary pulse-animate"
                onClick={handleOpen}
                aria-label="Open birthday surprise"
                style={{ fontSize: '1rem', padding: '0.9rem 2.2rem' }}
              >
                {content.intro.ctaButton}
                <span role="img" aria-hidden="true">
                  {content.intro.ctaEmoji}
                </span>
              </button>
            </motion.div>

            {/* Subtle sub-hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              style={{ fontSize: '0.72rem', color: '#b08070', letterSpacing: '0.12em', textTransform: 'uppercase' }}
            >
              Just for you
            </motion.p>
          </div>

          <ConfettiBurst active={showConfetti} />
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
