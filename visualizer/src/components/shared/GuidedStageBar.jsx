import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './GuidedStageBar.css';

// Guided-learning stage bar (expanded state). One markup, two layouts chosen by the bar's own width, not the screen
// width: the bar measures itself and uses the wide row only when every stage fits (data-layout on the nav):
//   wide:   one row: global stages, the Alternatives card, then the approach stages, joined by one line.
//   narrow: title and stage count, global stages as chips, the Alternatives card at full width, then the approach
//           stages as a stepper. Both rows scroll sideways when they do not fit. Tablets use this layout too.
// The compact bar shown while the lesson is scrolled is rendered elsewhere (GuidedLearningJourney).

// Widths the wide row needs, matching GuidedStageBar.css: global step, Alternatives card, approach step, padding.
const WIDE = { global: 112, card: 360, branch: 88, padding: 48 };

const timeLabel = (text = '') => {
  const first = text.split(/[,;]/)[0].trim();
  return first && !/time/i.test(first) ? `${first} time` : first;
};

function Chevron({ up }) {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} /></svg>;
}

export default function GuidedStageBar({ stages, stageIndex, onJump, canJump = () => true, approaches = [], approachIndex = 0,
  onStepApproach, onPickApproach, renderIcon, renderCheck }) {
  const altIndex = approaches.length ? stages.findIndex(item => item.id === 'alternatives') : -1;
  const globalItems = [];
  const branchItems = [];
  stages.forEach((item, i) => {
    if (i === altIndex) return;
    const isGlobal = altIndex >= 0 ? i < altIndex : (item.group || 'global') === 'global';
    (isGlobal ? globalItems : branchItems).push({ item, i });
  });
  const stateOf = i => (i < stageIndex ? 'done' : i === stageIndex ? 'current' : 'todo');

  const barRef = useRef(null);
  const [layout, setLayout] = useState('wide');
  const needed = WIDE.global * globalItems.length + (altIndex >= 0 ? WIDE.card : 0) + WIDE.branch * branchItems.length + WIDE.padding;
  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;
    const update = () => setLayout(bar.clientWidth >= needed ? 'wide' : 'narrow');
    update();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(update);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [needed]);

  // In a row that scrolls sideways, keep the current stage in view (horizontal only, so the page does not move).
  useLayoutEffect(() => {
    const step = barRef.current?.querySelector('.gsb-step[aria-current="step"]');
    const row = step?.closest('.gsb-group');
    if (!row || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = step.offsetLeft - row.offsetLeft - (row.clientWidth - step.offsetWidth) / 2;
  }, [stageIndex, layout]);

  const [menuOpen, setMenuOpen] = useState(false);
  const altRef = useRef(null);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onPointer = event => { if (!altRef.current?.contains(event.target)) setMenuOpen(false); };
    const onKey = event => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const step = ({ item, i }) => {
    const state = stateOf(i);
    return <button key={item.id} type="button" className="gsb-step" data-state={state}
      aria-current={i === stageIndex ? 'step' : undefined} disabled={!canJump(i)} onClick={() => onJump(i)}>
      <span className="gsb-dot" aria-hidden="true">{state === 'done' ? renderCheck() : renderIcon(item, i)}</span>
      <span className="gsb-label">{item.label || item.title}</span>
    </button>;
  };

  const current = approaches[approachIndex];
  const altState = altIndex >= 0 ? stateOf(altIndex) : null;

  return <nav ref={barRef} className="guided-stage-bar" data-layout={layout} aria-label="Learning stages">
    <div className="gsb-head">
      <span className="gsb-title">Guided learning</span>
      <span className="gsb-count">Stage {stageIndex + 1} of {stages.length}</span>
    </div>
    <div className="gsb-track">
      {globalItems.length > 0 && <div className="gsb-group gsb-group--global">{globalItems.map(step)}</div>}
      {altIndex >= 0 && <div ref={altRef} className="gsb-alt" data-state={altState}>
        <button type="button" className="gsb-alt__head" aria-haspopup="listbox" aria-expanded={menuOpen}
          onClick={() => setMenuOpen(open => !open)}>
          Alternatives · {approachIndex + 1} of {approaches.length}
          <svg viewBox="0 0 10 6" width="9" height="6" aria-hidden="true"><path d="M0 0h10L5 6z" fill="currentColor" /></svg>
        </button>
        {menuOpen && <ul className="gsb-alt__menu" role="listbox" aria-label="Approaches">
          {approaches.map((item, k) => <li key={item.id} role="option" aria-selected={k === approachIndex}>
            <button type="button" onClick={() => { onPickApproach(item.id); setMenuOpen(false); }}>
              <span className="gsb-alt__menu-name">{item.label}{item.optimal && <em>Optimal</em>}</span>
              {item.complexity && <small>{timeLabel(item.complexity)}</small>}
            </button>
          </li>)}
        </ul>}
        <div className="gsb-alt__body">
          <button type="button" className="gsb-alt__btn gsb-alt__btn--up" aria-label="Previous approach" onClick={() => onStepApproach(-1)}><Chevron up /></button>
          <button type="button" className="gsb-alt__main" aria-current={altIndex === stageIndex ? 'step' : undefined}
            onClick={() => onJump(altIndex)} title="Open the Alternatives stage">
            <span className="gsb-alt__icon" aria-hidden="true">{renderIcon(stages[altIndex], altIndex)}</span>
            <span className="gsb-alt__text">
              <span className="gsb-alt__name">{current?.label}</span>
              {current?.complexity && <span className="gsb-alt__pill">{timeLabel(current.complexity)}</span>}
            </span>
          </button>
          <button type="button" className="gsb-alt__btn gsb-alt__btn--down" aria-label="Next approach" onClick={() => onStepApproach(1)}><Chevron /></button>
        </div>
      </div>}
      {branchItems.length > 0 && <div className="gsb-group gsb-group--branch">{branchItems.map(step)}</div>}
    </div>
  </nav>;
}
