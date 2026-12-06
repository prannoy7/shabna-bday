import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import images from '../data/images';
import content from '../data/birthdayContent';

const memoryImages = [
  { src: images.memory01, id: 'memory01', label: 'MEMORY_IMAGE_01' },
  { src: images.memory02, id: 'memory02', label: 'MEMORY_IMAGE_02' },
  { src: images.memory03, id: 'memory03', label: 'MEMORY_IMAGE_03' },
  { src: images.memory04, id: 'memory04', label: 'MEMORY_IMAGE_04' },
  { src: images.memory05, id: 'memory05', label: 'MEMORY_IMAGE_05' },
  { src: images.memory06, id: 'memory06', label: 'MEMORY_IMAGE_06' },
];

const placeholderGradients = [
  'linear-gradient(135deg, #f7d6e0, #f5cba7)',
  'linear-gradient(135deg, #f9e4e4, #e8d5a3)',
  'linear-gradient(135deg, #f5cba7, #f7d6e0)',
  'linear-gradient(135deg, #e8d5a3, #f4b8c1)',
  'linear-gradient(135deg, #f4b8c1, #f5cba7)',
  'linear-gradient(135deg, #f4e2b8ff, #f5a7a7ff)',
];

function MemoryCard({ image, index, caption }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      className="photo-card"
      style={{ flexShrink: 0 }}
    >
      {/* Image */}
      <div
        className="photo-placeholder"
        style={{
          background: placeholderGradients[index % placeholderGradients.length],
          minHeight: '280px',
        }}
      >
        {!loaded && (
          <span style={{ position: 'absolute', color: 'rgba(90,50,30,0.3)', fontSize: '0.6rem', letterSpacing: '0.15em' }}>
            {image.label}
          </span>
        )}
        <img
          src={image.src}
          alt={caption}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '12px',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        />
      </div>

      {/* Caption */}
      <div
        style={{
          padding: '0.75rem 1rem',
          background: 'linear-gradient(to bottom, rgba(253,248,242,0.95), #fdf8f2)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-hand)',
            fontSize: '0.85rem',
            color: '#8b5e4a',
            textAlign: 'center',
          }}
        >
          {caption}
        </p>
      </div>
    </motion.div>
  );
}

export default function Memories({ onNext }) {
  const scrollRef = useRef(null);

  return (
    <section
      className="section-full"
      style={{
        background: 'linear-gradient(160deg, #fdf6f0 0%, #fef0e8 50%, #fdf6f0 100%)',
        justifyContent: 'flex-start',
        paddingTop: '0',
      }}
    >
      {/* Decorative top fade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '180px',
          background: 'linear-gradient(to bottom, rgba(244,184,193,0.2), transparent)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: '100%',
          padding: 'clamp(3rem, 8svh, 4.5rem) 0 1rem',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', padding: '0 1.5rem 2rem' }}
        >
          <span
            className="text-hand"
            style={{ fontSize: '0.9rem', color: '#c9a96e', display: 'block', marginBottom: '0.5rem' }}
          >
            A walk down memory lane
          </span>
          <h2
            className="heading-serif"
            style={{ fontSize: 'clamp(1.8rem, 6vw, 2.8rem)', color: '#5c3d2e' }}
          >
            {content.memories.heading}
          </h2>
          <div
            style={{
              width: '48px',
              height: '2px',
              background: 'linear-gradient(to right, transparent, #c9a96e, transparent)',
              margin: '1rem auto 0',
            }}
          />
        </motion.div>

        {/* ── Mobile: Horizontal swipeable carousel ────────── */}
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            gap: '1rem',
            overflowX: 'auto',
            padding: '0.5rem 1.5rem 1.5rem',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
          className="memories-scroll"
        >
          <style>{`
            .memories-scroll::-webkit-scrollbar { display: none; }
            .memory-card-wrap { scroll-snap-align: center; }
            @media (min-width: 768px) {
              .memories-scroll {
                display: grid !important;
                grid-template-columns: repeat(3, 1fr) !important;
                overflow-x: visible !important;
                padding: 0.5rem 2rem 1.5rem !important;
                gap: 1.25rem !important;
              }
              .memory-card-last-row {
                grid-column: span 1;
              }
            }
            @media (min-width: 1024px) {
              .memories-scroll {
                grid-template-columns: repeat(5, 1fr) !important;
              }
            }
          `}</style>

          {memoryImages.map((img, i) => (
            <div
              key={img.id}
              className="memory-card-wrap"
              style={{ minWidth: 'min(72vw, 240px)', width: 'min(72vw, 240px)' }}
            >
              <MemoryCard
                image={img}
                index={i}
                caption={content.memories.captions[i]}
              />
            </div>
          ))}
        </div>

        {/* Scroll indicator — mobile only */}
        <div
          style={{
            textAlign: 'center',
            padding: '0.25rem 0 0',
            color: '#b08070',
            fontSize: '0.65rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
          className="mobile-only-hint"
        >
          <style>{`.mobile-only-hint { display: block; } @media(min-width:768px) { .mobile-only-hint { display: none !important; }}`}</style>
          ← Swipe to browse →
        </div>

        {/* Continue */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ display: 'flex', justifyContent: 'center', padding: '2rem 1.5rem 1rem' }}
        >
          <button
            className="btn-primary"
            onClick={onNext}
            aria-label="Continue to birthday wishes"
          >
            See what I wish for you
            <span role="img" aria-hidden="true">🌸</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
