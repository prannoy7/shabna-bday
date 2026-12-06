import React from 'react';
import { motion } from 'framer-motion';
import { ParticlesBackground, Sparkles } from './Decorations';
import content from '../data/birthdayContent';

const containerVariants = {
  animate: {
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const itemVariants = {
  initial: { opacity: 0, x: -24 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
};

export default function Wishes({ onNext }) {
  return (
    <section
      className="section-full"
      style={{
        background: 'linear-gradient(160deg, #3d1a2e 0%, #6b2d45 30%, #9e4d65 60%, #c97a8a 100%)',
      }}
    >
      <ParticlesBackground count={16} />
      <Sparkles count={8} />

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          width: '100%',
          maxWidth: '480px',
          padding: 'clamp(2rem, 8svh, 4rem) 1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.75rem',
          alignItems: 'center',
        }}
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center' }}
        >
          <span
            className="text-hand"
            style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '0.4rem' }}
          >
            my birthday wishes
          </span>
          <h2
            className="heading-display"
            style={{
              fontSize: 'clamp(2rem, 7vw, 3rem)',
              color: 'white',
              textShadow: '0 2px 16px rgba(0,0,0,0.2)',
            }}
          >
            {content.wishes.heading}
          </h2>
        </motion.div>

        {/* Wish items */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-40px' }}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
        >
          {content.wishes.items.map((wish, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="wish-item"
            >
              <span style={{ fontSize: '1.4rem', flexShrink: 0 }} role="img" aria-hidden="true">
                {wish.emoji}
              </span>
              <span
                className="heading-display"
                style={{
                  fontSize: 'clamp(1.05rem, 3.5vw, 1.25rem)',
                  color: 'white',
                  lineHeight: 1.3,
                }}
              >
                {wish.text}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Closing line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 1 }}
          style={{ textAlign: 'center' }}
        >
          <p
            className="heading-display"
            style={{
              fontSize: 'clamp(1rem, 3.5vw, 1.25rem)',
              color: 'rgba(255,255,255,0.8)',
              fontStyle: 'italic',
              lineHeight: 1.5,
              maxWidth: '340px',
            }}
          >
            {content.wishes.closing}
          </p>
        </motion.div>

        {/* Continue */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          <button
            className="btn-ghost"
            onClick={onNext}
            aria-label="Continue to personal letter"
          >
            One last thing
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
