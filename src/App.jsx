import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import IntroScreen from './components/IntroScreen';
import BirthdayReveal from './components/BirthdayReveal';
import SisterMessage from './components/SisterMessage';
import Memories from './components/Memories';
import Wishes from './components/Wishes';
import BirthdayLetter from './components/BirthdayLetter';
import FinalCelebration from './components/FinalCelebration';
import ProgressIndicator from './components/ProgressIndicator';

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
};

const SECTIONS = [
  'intro',
  'reveal',
  'message',
  'memories',
  'wishes',
  'letter',
  'final',
];

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [direction, setDirection] = useState(1);
  const isAnimating = useRef(false);

  const goTo = useCallback(
    (index) => {
      if (isAnimating.current || index === currentSection) return;
      isAnimating.current = true;
      setDirection(index > currentSection ? 1 : -1);
      setCurrentSection(index);
      setTimeout(() => { isAnimating.current = false; }, 800);
    },
    [currentSection]
  );

  const goNext = useCallback(() => {
    if (currentSection < SECTIONS.length - 1) goTo(currentSection + 1);
  }, [currentSection, goTo]);

  const replay = useCallback(() => {
    window.scrollTo(0, 0);
    goTo(0);
  }, [goTo]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        if (currentSection > 0) goTo(currentSection - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentSection, goNext, goTo]);

  // Wheel navigation (desktop)
  useEffect(() => {
    let wheelTimer = null;
    const handleWheel = (e) => {
      if (currentSection === 3) return; // Let memories scroll freely
      if (wheelTimer) return;
      if (e.deltaY > 40) goNext();
      else if (e.deltaY < -40 && currentSection > 0) goTo(currentSection - 1);
      wheelTimer = setTimeout(() => { wheelTimer = null; }, 900);
    };
    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentSection, goNext, goTo]);

  // Touch swipe navigation
  useEffect(() => {
    let touchStartY = 0;
    const onTouchStart = (e) => { touchStartY = e.touches[0].clientY; };
    const onTouchEnd = (e) => {
      if (currentSection === 3) return; // Let memories scroll freely
      const dy = touchStartY - e.changedTouches[0].clientY;
      if (dy > 50) goNext();
      else if (dy < -50 && currentSection > 0) goTo(currentSection - 1);
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [currentSection, goNext, goTo]);

  const renderSection = () => {
    switch (currentSection) {
      case 0:
        return <IntroScreen key="intro" onComplete={goNext} />;
      case 1:
        return <BirthdayReveal key="reveal" onNext={goNext} />;
      case 2:
        return <SisterMessage key="message" onNext={goNext} />;
      case 3:
        return <Memories key="memories" onNext={goNext} />;
      case 4:
        return <Wishes key="wishes" onNext={goNext} />;
      case 5:
        return <BirthdayLetter key="letter" onNext={goNext} />;
      case 6:
        return <FinalCelebration key="final" onReplay={replay} />;
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSection}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ width: '100%', height: '100%', overflowY: currentSection === 3 ? 'auto' : 'hidden' }}
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>

      {/* Progress dots — hide on intro */}
      {currentSection > 0 && (
        <ProgressIndicator current={currentSection} onGoTo={goTo} />
      )}
    </div>
  );
}
