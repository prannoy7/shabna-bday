import React from 'react';
import { motion } from 'framer-motion';
import { BackgroundImage, FloatingHearts } from './Decorations';
import { ScrollHint } from './Decorations';
import images from '../data/images';
import content from '../data/birthdayContent';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: [0.4, 0, 0.2, 1] } },
});

export default function SisterMessage({ onNext }) {
  return (
    <section className="section-full">
      {/* Background */}
      <BackgroundImage
        src={images.birthday02}
        alt="A warm moment between siblings"
        placeholder="BIRTHDAY_IMAGE_02"
        gradient="linear-gradient(135deg, #2d1a0e 0%, #6b3a20 40%, #9e6040 70%, #4a2010 100%)"
      />

      {/* Gradient overlay — heavier at bottom for text */}
      <div
        className="bg-overlay"
        style={{
          zIndex: 1,
          background:
            'linear-gradient(to bottom, rgba(20,10,5,0.2) 0%, rgba(20,10,5,0.4) 40%, rgba(20,10,5,0.75) 100%)',
        }}
      />

      <FloatingHearts count={8} />

      {/* Content — positioned toward bottom */}
      <div
        style={{
          position: 'relative',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          gap: '1.1rem',
          padding: 'clamp(2rem, 6vw, 3.5rem) clamp(1.5rem, 5vw, 3rem) 5rem',
          maxWidth: '560px',
          margin: '0 auto',
        }}
      >
        {/* Salutation */}
        <motion.div {...fadeUp(0.1)}>
          <span
            className="text-hand"
            style={{ fontSize: 'clamp(1.1rem, 3.5vw, 1.4rem)', color: '#f5cba7', display: 'block' }}
          >
            {content.sisterMessage.salutation}
          </span>
        </motion.div>

        {/* Main message */}
        <motion.p {...fadeUp(0.3)}>
          <span
            className="heading-display"
            style={{
              fontSize: 'clamp(1.4rem, 5vw, 2.1rem)',
              color: 'rgba(255,255,255,0.95)',
              lineHeight: 1.4,
              display: 'block',
            }}
          >
            {content.sisterMessage.body}
          </span>
        </motion.p>

        {/* Closing */}
        <motion.p {...fadeUp(0.55)}>
          <span
            className="text-body"
            style={{ fontSize: 'clamp(1rem, 3.5vw, 1.15rem)', color: 'rgba(255,255,255,0.8)', fontStyle: 'italic' }}
          >
            {content.sisterMessage.closing}{' '}
            <span role="img" aria-label="red heart">
              {content.sisterMessage.closingEmoji}
            </span>
          </span>
        </motion.p>

        {/* Continue */}
        <motion.div {...fadeUp(0.75)}>
          <button
            className="btn-ghost"
            onClick={onNext}
            aria-label="Continue to memories"
            style={{ marginTop: '0.2rem' }}
          >
            See our memories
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
