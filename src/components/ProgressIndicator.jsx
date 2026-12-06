import React from 'react';

const SECTIONS = 7;

export default function ProgressIndicator({ current, onGoTo }) {
  return (
    <div className="progress-dots" role="navigation" aria-label="Page progress">
      {Array.from({ length: SECTIONS }, (_, i) => (
        <button
          key={i}
          className={`progress-dot${current === i ? ' active' : ''}`}
          onClick={() => onGoTo(i)}
          aria-label={`Go to section ${i + 1}`}
          aria-current={current === i ? 'true' : undefined}
        />
      ))}
    </div>
  );
}
