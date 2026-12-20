import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CARD_SPRING, INSTANT, NAV_LAYOUT_ID, SHUTTER_TRANSITION, shutterVariants } from './guidedMotion';
import './GuidedStageBar.css';

// Guided-learning stage bar (expanded state, inline in the lesson). Each stage is a learning card; the current card
// expands to show its summary. The Alternatives stage is a card holding the approach shutter: previous and next
// approaches peek in faded above and below, and the chosen one slides in from the side the learner moved toward.
// The same element (NAV_LAYOUT_ID) is docked into the page header by DockedStageCapsule once the bar scrolls away.
// Cards scroll sideways inside the bar when they do not fit, so the bar never widens its grid cell.

const timeLabel = (text = '') => {
  const first = text.split(/[,;]/)[0].trim();
  return first && !/time/i.test(first) ? `${first} time` : first;
};

function Chevron({ up }) {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} /></svg>;
}

export default function GuidedStageBar({ stages, stageIndex, onJump, canJump = () => true, approaches = [], approachIndex = 0,
  onStepApproach, onPickApproach, renderIcon, renderCheck, attention = false }) {
  const reduce = useReducedMotion();
  const stateOf = i => (i < stageIndex ? 'done' : i === stageIndex ? 'current' : 'todo');
  const trackRef = useRef(null);
  // Minimize folds the stage cards away and keeps a compact header (active stage, slim progress, Expand).
  const [minimized, setMinimized] = useState(false);
  const activeStage = stages[stageIndex];

  // Keep the current card in view when the row scrolls sideways (horizontal only, so the page does not move).
  useLayoutEffect(() => {
    const row = trackRef.current;
    const card = row?.querySelector('[aria-current="step"]');
    if (!row || !card || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, [stageIndex, reduce]);

  const card = ({ item, i }) => {
    const state = stateOf(i);
    const current = i === stageIndex;
    return <motion.button key={item.id} layout="position" type="button" className="gsb-card" data-state={state}
      aria-current={current ? 'step' : undefined} disabled={!canJump(i)} onClick={() => onJump(i)}
      transition={reduce ? INSTANT : CARD_SPRING}>
      <span className="gsb-dot" aria-hidden="true">{state === 'done' ? renderCheck() : renderIcon(item, i)}</span>
      <span className="gsb-card__text">
        <span className="gsb-label">{item.label || item.title}</span>
        <AnimatePresence initial={false}>
          {current && item.summary && <motion.span key="summary" className="gsb-card__summary"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            transition={reduce ? INSTANT : CARD_SPRING}>{item.summary}</motion.span>}
        </AnimatePresence>
      </span>
    </motion.button>;
  };

  return <motion.nav layoutId={NAV_LAYOUT_ID} transition={reduce ? INSTANT : CARD_SPRING} className="guided-stage-bar"
    aria-label="Learning stages">
    <div className="gsb-head">
      <span className="gsb-title">Guided learning</span>
      {minimized && activeStage && <span className="gsb-active">{activeStage.label || activeStage.title}</span>}
      {minimized && <span className="gsb-progress" aria-hidden="true"><span style={{ width: `${((stageIndex + 1) / stages.length) * 100}%` }} /></span>}
      <span className="gsb-count">Stage {stageIndex + 1} of {stages.length}</span>
      {/* attention: the bar has scrolled out of view, so the toggle is highlighted as a way back to the stages. */}
      <button type="button" className={`gsb-toggle${attention ? ' is-attention' : ''}`} aria-expanded={!minimized}
        data-attention={attention || undefined} onClick={() => setMinimized(value => !value)}>
        {minimized ? 'Expand' : 'Minimize'}
      </button>
    </div>
    <div className={`gsb-collapse${minimized ? ' is-minimized' : ''}`}>
      <div className="gsb-collapse__inner">
        <div ref={trackRef} className="gsb-track">
          {stages.map((item, i) => card({ item, i }))}
        </div>
      </div>
    </div>
  </motion.nav>;
}
