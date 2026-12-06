import React from 'react';
import { motion } from 'framer-motion';
import content from '../data/birthdayContent';

export default function BirthdayLetter({ onNext }) {
  return (
    <section
      className="section-full"
      style={{
        background: 'linear-gradient(160deg, #fdf6f0 0%, #fef3e8 50%, #fdf8f2 100%)',
      }}
    >
      {/* Soft decorative background circles */}
      <div
        style={{
          position: 'absolute',
          top: '-80px',
          right: '-80px',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(244,184,193,0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-60px',
          left: '-60px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,110,0.2) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          width: '100%',
          maxWidth: '520px',
          padding: 'clamp(2rem, 8svh, 4rem) 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          alignItems: 'center',
        }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center' }}
        >
          <span
            className="text-hand"
            style={{ fontSize: '0.9rem', color: '#c9a96e' }}
          >
            a note from me
          </span>
          <h2
            className="heading-serif"
            style={{
              fontSize: 'clamp(1.6rem, 5.5vw, 2.4rem)',
              color: '#5c3d2e',
              marginTop: '0.25rem',
            }}
          >
            {content.letter.heading}
          </h2>
        </motion.div>

        {/* Letter card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          className="letter-card"
          style={{ width: '100%' }}
        >
          {/* Envelope icon top */}
          <div style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '1.5rem' }}>
            💌
          </div>

          {/* Salutation */}
          <p
            className="heading-display"
            style={{
              fontSize: 'clamp(1.15rem, 4vw, 1.4rem)',
              color: '#5c3d2e',
              marginBottom: '1.25rem',
            }}
          >
            {content.letter.salutation}
          </p>

          {/* Letter body */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {content.letter.body.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i + 0.3, duration: 0.7 }}
                className="text-body"
                style={{
                  fontSize: 'clamp(0.92rem, 3vw, 1.05rem)',
                  color: '#7a4a38',
                  lineHeight: 1.8,
                }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Closing */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.8 }}
            style={{ marginTop: '1.5rem', borderTop: '1px solid rgba(200,160,100,0.2)', paddingTop: '1.25rem' }}
          >
            <p
              className="heading-display"
              style={{
                fontSize: 'clamp(1.05rem, 3.5vw, 1.2rem)',
                color: '#5c3d2e',
                marginBottom: '0.5rem',
              }}
            >
              {content.letter.closing}
            </p>
            <p
              className="text-hand"
              style={{ fontSize: '1.1rem', color: '#c9a96e' }}
            >
              {content.letter.signature}
            </p>
          </motion.div>
        </motion.div>

        {/* Continue */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <button
            className="btn-primary"
            onClick={onNext}
            aria-label="Continue to final celebration"
          >
            <span role="img" aria-hidden="true">🎉</span>
            One more thing...
          </button>
        </motion.div>
      </div>
    </section>
  );
}
