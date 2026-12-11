import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CARD_SPRING, INSTANT, NAV_LAYOUT_ID } from './guidedMotion';
import './DockedStageCapsule.css';

// The learning journey docked in the page header once the stage bar has scrolled away. It is one compact capsule
// (current stage and count) that expands into a menu of every stage and the approach controls. It shares
// NAV_LAYOUT_ID with GuidedStageBar, so the bar animates into this capsule and back.
// Self-contained: it renders outside the journey, so it does not use the .guided-learning__chain styles.
export default function DockedStageCapsule({ stages, stageIndex, onJump, canJump, approaches = [], approachIndex = 0,
  onStepApproach, onPickApproach }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = stages[stageIndex];
  const approach = approaches[approachIndex];

  // Closes on an outside pointer press or Escape, like the inline bar's Alternatives menu.
  useEffect(() => {
    if (!open) return undefined;
    const onPointer = event => { if (!ref.current?.contains(event.target)) setOpen(false); };
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return <motion.nav ref={ref} layoutId={NAV_LAYOUT_ID} transition={reduce ? INSTANT : CARD_SPRING} className="stage-dock"
    aria-label="Learning stages" data-open={open}>
    <button type="button" className="stage-dock__toggle" aria-expanded={open} aria-controls="stage-dock-menu"
      onClick={() => setOpen(value => !value)}>
      <span className="stage-dock__count">{stageIndex + 1}/{stages.length}</span>
      <span className="stage-dock__title">{current?.label || current?.title || 'Stage'}</span>
      <svg viewBox="0 0 10 6" width="9" height="6" aria-hidden="true" className="stage-dock__chevron"><path d="M0 0h10L5 6z" fill="currentColor" /></svg>
    </button>
    <AnimatePresence>
      {open && <motion.div key="menu" id="stage-dock-menu" className="stage-dock__menu"
        initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
        transition={reduce ? INSTANT : CARD_SPRING}>
        <ol className="stage-dock__stages">
          {stages.map((stage, i) => {
            const state = i === stageIndex ? 'current' : i < stageIndex ? 'done' : 'todo';
            return <li key={stage.id}>
              <button type="button" data-state={state} aria-current={state === 'current' ? 'step' : undefined}
                disabled={!canJump(i)} onClick={() => { onJump(i); setOpen(false); }}>
                <span className="stage-dock__index">{i + 1}</span>{stage.label || stage.title}
              </button>
            </li>;
          })}
        </ol>
        {approaches.length > 0 && <div className="stage-dock__approach">
          <button type="button" aria-label="Previous approach" onClick={() => onStepApproach(-1)}>‹</button>
          <select aria-label="Choose an approach" value={approachIndex}
            onChange={event => onPickApproach(approaches[Number(event.target.value)].id)}>
            {approaches.map((item, k) => <option key={item.id} value={k}>{`${k + 1}. ${item.label}`}</option>)}
          </select>
          <button type="button" aria-label="Next approach" onClick={() => onStepApproach(1)}>›</button>
          {approach?.complexity && <span className="stage-dock__complexity">{approach.complexity}</span>}
        </div>}
      </motion.div>}
    </AnimatePresence>
  </motion.nav>;
}
