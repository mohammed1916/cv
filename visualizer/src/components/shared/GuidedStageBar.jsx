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

// Approach shutter: a masked column with the previous approach faded above, the current one sliding, and the next
// one faded below. Direction is +1 for forward (next) and -1 for backward; the slide comes from that side.
function ApproachShutter({ approaches, index, direction, reduce }) {
  const total = approaches.length;
  const at = offset => approaches[(((index + offset) % total) + total) % total];
  const current = approaches[index];
  const transition = reduce ? INSTANT : SHUTTER_TRANSITION;
  const name = item => <span className="gsb-alt__name">{item.label}</span>;
  return <div className="gsb-shutter" aria-live="polite">
    {total > 1 && <span className="gsb-shutter__peek gsb-shutter__peek--prev" aria-hidden="true">{name(at(-1))}</span>}
    <div className="gsb-shutter__window">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div key={current.id} className="gsb-shutter__slide" custom={direction} variants={shutterVariants}
          initial="enter" animate="center" exit="exit" transition={transition}>
          {name(current)}
          {current.complexity && <span className="gsb-alt__pill">{timeLabel(current.complexity)}</span>}
        </motion.div>
      </AnimatePresence>
    </div>
    {total > 1 && <span className="gsb-shutter__peek gsb-shutter__peek--next" aria-hidden="true">{name(at(1))}</span>}
  </div>;
}

export default function GuidedStageBar({ stages, stageIndex, onJump, canJump = () => true, approaches = [], approachIndex = 0,
  onStepApproach, onPickApproach, renderIcon, renderCheck }) {
  const reduce = useReducedMotion();
  const altIndex = approaches.length ? stages.findIndex(item => item.id === 'alternatives') : -1;
  const stateOf = i => (i < stageIndex ? 'done' : i === stageIndex ? 'current' : 'todo');
  const trackRef = useRef(null);
  // Minimize folds the stage cards away and keeps a compact header (active stage, slim progress, Expand).
  const [minimized, setMinimized] = useState(false);
  const activeStage = stages[stageIndex];

  // Direction of the last approach change, read by the shutter: stepping sets it, and so does picking from the list.
  const [direction, setDirection] = useState(1);
  const stepBy = count => { setDirection(count); onStepApproach(count); };
  const pickBy = id => {
    const next = approaches.findIndex(item => item.id === id);
    setDirection(next > approachIndex ? 1 : -1);
    onPickApproach(id);
  };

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
    if (i === altIndex) {
      return <motion.div key={item.id} layout="position" className="gsb-card gsb-card--approaches" data-state={state}
        transition={reduce ? INSTANT : CARD_SPRING}>
        <button type="button" className="gsb-card__head" aria-current={current ? 'step' : undefined}
          onClick={() => onJump(i)} disabled={!canJump(i)}>
          <span className="gsb-dot" aria-hidden="true">{state === 'done' ? renderCheck() : renderIcon(item, i)}</span>
          <span className="gsb-label">Alternatives</span>
          <span className="gsb-card__count">{approachIndex + 1} of {approaches.length}</span>
        </button>
        <div className="gsb-approach">
          <button type="button" className="gsb-alt__btn" aria-label="Previous approach" onClick={() => stepBy(-1)}><Chevron up /></button>
          <ApproachShutter approaches={approaches} index={approachIndex} direction={direction} reduce={reduce} />
          <button type="button" className="gsb-alt__btn" aria-label="Next approach" onClick={() => stepBy(1)}><Chevron /></button>
        </div>
        <label className="gsb-approach__select">
          <span className="gsb-sr">Choose an approach</span>
          <select value={approachIndex} onChange={event => pickBy(approaches[Number(event.target.value)].id)}>
            {approaches.map((alt, k) => <option key={alt.id} value={k}>
              {`${k + 1}. ${alt.label}${alt.complexity ? ` · ${timeLabel(alt.complexity)}` : ''}${alt.optimal ? ' (optimal)' : ''}`}
            </option>)}
          </select>
        </label>
      </motion.div>;
    }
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
      <button type="button" className="gsb-toggle" aria-expanded={!minimized} onClick={() => setMinimized(value => !value)}>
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
