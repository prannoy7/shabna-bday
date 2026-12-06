import React, { useEffect, useRef } from 'react';

// Generate random particles for background effects
const generateParticles = (count = 20) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 4 + 2}px`,
    delay: `${Math.random() * 6}s`,
    duration: `${Math.random() * 8 + 6}s`,
    color: ['#f4b8c1', '#f9e4e4', '#e8d5a3', '#f5cba7', '#ffffff'][Math.floor(Math.random() * 5)],
  }));

export function ParticlesBackground({ count = 20, className = '' }) {
  const particles = useRef(generateParticles(count)).current;
  return (
    <div className={`particles-container ${className}`}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

// Floating hearts
const generateHearts = (count = 10) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 90 + 5}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${Math.random() * 6 + 7}s`,
    size: `${Math.random() * 0.6 + 0.8}rem`,
  }));

export function FloatingHearts({ count = 10 }) {
  const hearts = useRef(generateHearts(count)).current;
  return (
    <div className="hearts-container">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.duration,
            fontSize: h.size,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}

// Sparkles
const generateSparkles = (count = 8) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 90 + 5}%`,
    top: `${Math.random() * 80 + 10}%`,
    delay: `${Math.random() * 4}s`,
    duration: `${Math.random() * 2 + 2}s`,
  }));

export function Sparkles({ count = 8 }) {
  const sparkles = useRef(generateSparkles(count)).current;
  return (
    <>
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        >
          ✨
        </div>
      ))}
    </>
  );
}

// Confetti burst
export function ConfettiBurst({ active }) {
  const pieces = useRef(
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      color: ['#f4b8c1', '#e8d5a3', '#f5cba7', '#c9a96e', '#ffffff', '#f9e4e4'][
        Math.floor(Math.random() * 6)
      ],
      delay: `${Math.random() * 1.2}s`,
      duration: `${Math.random() * 2 + 2}s`,
    }))
  ).current;

  if (!active) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50 }}>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            top: '-10px',
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

// Background image with fallback gradient
export function BackgroundImage({ src, alt, gradient, placeholder }) {
  return (
    <>
      <div
        className="bg-placeholder"
        style={{ background: gradient || 'linear-gradient(135deg, #3d1a0e 0%, #7a3d2a 50%, #3d1a0e 100%)' }}
      >
        {placeholder && (
          <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.65rem', letterSpacing: '0.2em' }}>
            {placeholder}
          </span>
        )}
      </div>
      {src && (
        <img
          src={src}
          alt={alt || ''}
          className="bg-image"
          loading="lazy"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      )}
    </>
  );
}

// Scroll hint arrow
export function ScrollHint({ label = 'Swipe to continue', dark = false }) {
  return (
    <div className="scroll-hint" style={{ color: dark ? 'rgba(90,50,30,0.55)' : 'rgba(255,255,255,0.65)' }}>
      <span>{label}</span>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
