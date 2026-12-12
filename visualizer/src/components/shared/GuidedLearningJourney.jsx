import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { ProblemStatementLink } from '../ProblemNotes';
import { createPortal } from 'react-dom';
import { PHONE_QUERY } from './phoneDock';
import { speakScene } from './narrationSpeech';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, getFirestore, runTransaction, serverTimestamp } from 'firebase/firestore';
import { auth, firebaseApp } from '../../access/firebase';
import { entryFor, fromRemoteDoc, lessonPercent, mergeProgress, toRemoteDoc } from './guidedProgress';
import './GuidedLearningJourney.css';
// Imported after its stylesheet so the stage bar's own CSS comes later and wins ties.
import GuidedStageBar from './GuidedStageBar';
import DockedStageCapsule from './DockedStageCapsule';

// Line icons drawn in-house (24×24 grid, currentColor stroke), one per stage id.
const STAGE_ICON_PATHS = {
  problem: <><path d="M2 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z" /><path d="M22 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z" /></>,
  requirements: <><path d="M10 6h11M10 12h11M10 18h11" /><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" /></>,
  intuition: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-4 10.5c.7.6 1 1.4 1 2.3V16h6v-.2c0-.9.3-1.7 1-2.3A6 6 0 0 0 12 3z" /></>,
  alternatives: <><circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="8" r="2" /><path d="M6 7v10M18 10c0 5-12 3-12 7" /></>,
  selection: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
  implementation: <><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></>,
  'edge-cases': '🧪',
  walkthrough: <><circle cx="12" cy="12" r="9" /><path d="M10 8.5l5.5 3.5-5.5 3.5z" /></>,
};
function SpeakerIcon({ on }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H2v6h4l5 4z" />
    {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="M22 9l-6 6M16 9l6 6" />}
  </svg>;
}
// One set of single-stroke controls for this view. Plain shapes, no glyph characters: arrows are chevrons, the stage
// check is a short stroke with a round cap, and every icon uses the same 2px stroke so the controls read as one set.
const GLYPHS = {
  reset: 'M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4',
  back: 'M14.5 6.5 9 12l5.5 5.5',
  forward: 'M9.5 6.5 15 12l-5.5 5.5',
  tutorial: 'M5.5 6.5 10.5 12l-5 5.5M12.5 6.5 17.5 12l-5 5.5',
  play: 'M8 5.5v13l10.5-6.5z',
  pause: 'M8.5 5.5v13M15.5 5.5v13',
  replay: 'M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4',
  check: 'M5 12.6 9.9 17.4 19 7',
  arrow: 'M5 12h13M13 6.5 18.5 12 13 17.5',
  // Stage arrows: a clockwise top semicircle (forward) and its mirror (back).
  stageForward: 'M4 16A8 8 0 0 1 20 16M16.5 13 20 16.5 23.5 13',
  stageBack: 'M20 16A8 8 0 0 0 4 16M7.5 13 4 16.5 0.5 13',
  up: 'M6.5 14.5 12 9l5.5 5.5',
  down: 'M6.5 9.5 12 15l5.5-5.5',
};
function Glyph({ name, size = 16 }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={GLYPHS[name]} /></svg>;
}
function StageIcon({ id }) {
  if (typeof STAGE_ICON_PATHS[id] === 'string') return <span className="guided-learning__emoji" aria-hidden="true">{STAGE_ICON_PATHS[id]}</span>;
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{STAGE_ICON_PATHS[id]}</svg>;
}

// Stacked accordion: each later item sits above the earlier ones (higher z-index) and casts a shadow upward onto them.
function StackAccordion({ items }) {
  if (!items.length) return null;
  return <div className="guided-stack">{items.map((item, i) => <details key={item.id} ref={item.ref} onToggle={item.onToggle} className="guided-stack__item" style={{ '--stack': i + 1 }} open={item.open}>
    <summary>{item.title}</summary><div className={`guided-stack__body${item.scroll ? ' guided-stack__body--scroll' : ''}`}>{item.content}</div>
  </details>)}</div>;
}

// Complexity text such as "O(n) time, O(1) space" becomes one pill per part; a part without a keyword is read as time.
function complexityPills(text = '') {
  return String(text).split(',').map(part => part.trim()).filter(Boolean).map(part => ({
    text: /time|space/i.test(part) ? part : `${part} time`,
    space: /space/i.test(part),
  }));
}

// Complexity split on "·" for the approach menu: "O(n) time · O(1) space" gives one pill per part.
function complexityParts(text = '') {
  return String(text).split('·').map(part => part.trim()).filter(Boolean);
}

// Approach menu: a popover under the approach header, portalled to body so the clipping stage bar cannot cut it off.
// Outside pointerdown and Escape close it; picking a row closes it too. The listbox handles arrows, Home/End and Enter.
function ApproachMenu({ approaches, index, onPick, label, note }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(index);
  const [pos, setPos] = useState(null);
  const headRef = useRef(null);
  const panelRef = useRef(null);
  const listRef = useRef(null);
  const place = () => {
    const rect = headRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.max(rect.width, 340);
    setPos({ top: rect.bottom + 6, left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)), width });
  };
  const show = () => { place(); setActive(index); setOpen(true); };
  const pick = id => { onPick(id); setOpen(false); headRef.current?.focus(); };
  useEffect(() => {
    if (!open) return undefined;
    const onDown = event => {
      if (panelRef.current?.contains(event.target) || headRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    const onKey = event => {
      if (event.key === 'Escape') { setOpen(false); headRef.current?.focus(); }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    listRef.current?.focus();
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
    // place reads only refs, so it does not need to re-subscribe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const onListKey = event => {
    const total = approaches.length;
    if (!total) return;
    if (event.key === 'ArrowDown') { event.preventDefault(); setActive(value => (value + 1) % total); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(value => (value - 1 + total) % total); }
    else if (event.key === 'Home') { event.preventDefault(); setActive(0); }
    else if (event.key === 'End') { event.preventDefault(); setActive(total - 1); }
    else if (event.key === 'Enter') { event.preventDefault(); pick(approaches[active].id); }
    else if (event.key === 'Tab') setOpen(false);
  };
  const activeItem = approaches[active];
  return <>
    <button type="button" ref={headRef} className="guided-learning__chain-group-title guided-approach-menu__head" aria-haspopup="listbox" aria-expanded={open} title={note || undefined}
      onClick={() => (open ? setOpen(false) : show())}>
      <span>{label}</span>{note && <span className="guided-learning__chain-group-note">{note}</span>}<span className="guided-approach-menu__caret" aria-hidden="true"><Glyph name="down" size={12} /></span>
    </button>
    {open && pos && createPortal(<div ref={panelRef} className="guided-approach-menu" style={{ top: pos.top, left: pos.left, width: pos.width }}>
      <div className="guided-approach-menu__title">Select an approach ({approaches.length} total)</div>
      <div ref={listRef} className="guided-approach-menu__list" role="listbox" tabIndex={0} aria-label="Solution approaches"
        aria-activedescendant={activeItem ? `guided-approach-opt-${activeItem.id}` : undefined} onKeyDown={onListKey}>
        {approaches.map((item, k) => {
          const selected = k === index;
          return <div key={item.id} id={`guided-approach-opt-${item.id}`} role="option" aria-selected={selected}
            className={`guided-approach-menu__row${selected ? ' is-selected' : ''}${k === active ? ' is-active' : ''}`}
            onMouseEnter={() => setActive(k)} onClick={() => pick(item.id)}>
            <span className="guided-approach-menu__index">{k + 1}.</span>
            <span className="guided-approach-menu__body">
              <span className="guided-approach-menu__name">{item.label}{item.optimal && <span className="guided-approach-menu__badge">Optimal</span>}</span>
              <span className="guided-approach-menu__pills">{complexityParts(item.complexity).map(part => <span key={part} className="guided-approach-menu__pill">{part}</span>)}</span>
            </span>
            <span className="guided-approach-menu__check" aria-hidden="true">{selected && <Glyph name="check" size={14} />}</span>
          </div>;
        })}
      </div>
    </div>, document.body)}
  </>;
}

// Approach drum: a camera-roll shutter wheel. The current approach sits in the lens; the neighbours are muted above and
// below. Wheel (throttled), vertical drag (one step per 18px), clicking a neighbour, the bracket buttons and ArrowUp/Down
// all step through onStep, which wraps around and saves the choice.
function ApproachDrum({ approaches, index, onStep, onOpen, state }) {
  const count = approaches.length;
  const drumRef = useRef(null);
  const stepRef = useRef(onStep);
  const wheelAt = useRef(0);
  const drag = useRef(null);
  useEffect(() => { stepRef.current = onStep; });
  // React attaches wheel listeners as passive, so the non-passive listener is added by hand to stop the page scrolling.
  useEffect(() => {
    const node = drumRef.current;
    if (!node) return undefined;
    const onWheel = event => {
      event.preventDefault();
      if (!event.deltaY) return;
      const now = Date.now();
      if (now - wheelAt.current < 140) return;
      wheelAt.current = now;
      stepRef.current(event.deltaY > 0 ? 1 : -1);
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, []);
  const current = approaches[index];
  const onKeyDown = event => {
    if (event.key === 'ArrowUp') { event.preventDefault(); onStep(-1); }
    else if (event.key === 'ArrowDown') { event.preventDefault(); onStep(1); }
  };
  // Dragging up moves to the next approach. Capture starts only after 4px of movement, so a plain click still reaches its label.
  const onPointerDown = event => { if (event.button === 0) drag.current = { y: event.clientY, captured: false }; };
  const onPointerMove = event => {
    const state = drag.current;
    if (!state) return;
    if (!state.captured) {
      if (Math.abs(event.clientY - state.y) < 4) return;
      state.captured = true;
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    const steps = Math.trunc((state.y - event.clientY) / 18);
    if (steps) { onStep(steps); state.y -= steps * 18; }
  };
  const endDrag = () => { drag.current = null; };
  return <div className="guided-drum-wrap" data-state={state} onClick={() => { if (state !== 'current') onOpen?.(); }}>
    <button type="button" className="guided-drum__bracket" aria-label="Previous approach" onClick={() => onStep(-1)}><Glyph name="up" size={14} /></button>
    <div ref={drumRef} className="guided-drum" role="listbox" tabIndex={0} aria-label="Select solution approach"
      aria-activedescendant={current ? `guided-approach-${current.id}` : undefined}
      onKeyDown={onKeyDown} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}>
      <span className="guided-drum__pips" aria-hidden="true">{approaches.map((item, k) => <span key={item.id} className={k === index ? 'is-active' : ''} />)}</span>
      {current && <span id={`guided-approach-${current.id}`} role="option" aria-selected="true" aria-live="polite" className="guided-drum__item guided-drum__item--current">
        <StageIcon id="alternatives" /><span className="guided-drum__name">{current.label}</span>
        {complexityPills(current.complexity).filter(part => !part.space).slice(0, 1).map(part => <span key={part.text} className="guided-approach-pill guided-approach-pill--time">{part.text}</span>)}
      </span>}
    </div>
    <button type="button" className="guided-drum__bracket" aria-label="Next approach" onClick={() => onStep(1)}><Glyph name="down" size={14} /></button>
  </div>;
}

// A story owns its scenes; the application owns navigation, progress and playback.
// Split layout: set when Run input is submitted. A successful run remounts this view with the new run (its key changes),
// so the flag outlives the old instance and the new one shows a confirmation. A failed run does not remount, so the
// dialog stays open with its error message.
let inputSubmitted = false;

// Static stage information (for example a template section's summary): an ℹ button that opens its text in a popover.
function InfoButton({ title, text }) {
  const [open, setOpen] = useState(false);
  return <span className="guided-info">
    <button type="button" className="guided-info__btn" aria-expanded={open} aria-label={`About: ${title}`} title="About this stage" onClick={() => setOpen(value => !value)}>ℹ</button>
    {open && <div className="guided-info__pop ui-popover" role="dialog" aria-label={title}>
      <div className="guided-info__head"><strong>{title}</strong><button type="button" className="ui-close" aria-label="Close" onClick={() => setOpen(false)}>×</button></div>
      <p>{text}</p>
    </div>}
  </span>;
}

// Similar, Template and State flow show their own content directly: no stage heading and no scene nav above it.
const BARE_HEADING_STAGES = new Set(['template-similar', 'template-code', 'template-state-flow']);

export default function GuidedLearningJourney({ number, guide, renderScene, walkthrough, playback, timeline, onNarrationToggle, onLeaveStage, onExit, getSteps, run, inputPanel, narrationOn, onNarrationChange }) {
  const toggleNarration = on => (onNarrationToggle ? onNarrationToggle(on) : onNarrationChange(on));
  const key = `guided-learning:v1:${number}`;
  const [progress, setProgress] = useState(() => {
    try { return guide.navigation?.rememberProgress ? JSON.parse(localStorage.getItem(key)) || {} : {}; } catch { return {}; }
  });
  // Signed-in learners also keep progress in users/{uid}/progress/guided, one entry per problem; local storage stays the cache.
  const [uid, setUid] = useState(() => auth.currentUser?.uid || null);
  const remember = Boolean(guide.navigation?.rememberProgress);
  const [playing, setPlaying] = useState(false);
  // Scene notes (the small helper lines under a visual) are hidden on desktop by default; the button shows them.
  // Phones always show them, since the toggle is desktop-only.
  const [notesOn] = useState(false); // the Scene notes toggle was removed from the controls row
  // Auto next: when a stage finishes during playback, start the next stage and keep playing.
  const [autoNext, setAutoNext] = useState(false);
  // Info toggle: shows what each icon in the playback row does, as tooltips over every button.
  const [labelsOn, setLabelsOn] = useState(false);
  // On phones the stage bar lives in the app's bottom bar (its slot), full width, with the prerequisite map in the middle.
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE_QUERY).matches);
  const [dockSlot, setDockSlot] = useState(null);
  // Split layout: the Learning input dialog is portalled to document.body so no page header can clip it.
  const [inputOpen, setInputOpen] = useState(false);
  // Split layout: the stage stepper turns compact once the guided section (the scroll box) is scrolled.
  // Two thresholds (on above 24px, off below 8px) stop it flickering as its own height changes.
  const [scrolled, setScrolled] = useState(false);
  // Compacting shrinks the stepper, which shortens the page. On a short stage (Patterns) that left almost no scroll
  // room, so the browser clamped the scroll to the top, the stepper expanded again and the page jumped back up.
  // The stepper compacts only when the page keeps real scroll room after it shrinks; short stages keep the full bar.
  // The floating playback panel wraps onto two rows on some stages (108px or 154px tall). Its measured height is
  // passed to the CSS as --guided-controls-h, so the page's bottom room always lets the stage footer scroll clear.
  const controlsObserver = useRef(null);
  const controlsRef = useCallback(node => {
    controlsObserver.current?.disconnect();
    controlsObserver.current = null;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const host = node.closest('.guided-learning');
    const observer = new ResizeObserver(() => host?.style.setProperty('--guided-controls-h', `${Math.ceil(node.getBoundingClientRect().height)}px`));
    observer.observe(node);
    controlsObserver.current = observer;
  }, []);
  const COMPACT_CHAIN_HEIGHT = 64;
  // Measured on Patterns: 170px of room, a 140px shrink left 30px and the scroll fell from 170 to 29 in one frame.
  const MIN_ROOM_AFTER_COMPACT = 160;
  // The header slot exists only on desktop widths (it is hidden below 769px); phones keep the inline compact bar.
  const dockTarget = scrolled && guide.layout === 'split' && typeof window !== 'undefined' && window.matchMedia('(min-width: 769px)').matches
    ? document.getElementById('problem-dock-slot') : null;
  // The full stage bar's bottom edge, in scroll-content coordinates. Measured while the bar is mounted and kept after
  // it unmounts, so the dock can tell when the bar has really left the view.
  const barBottom = useRef(0);
  const onSplitScroll = event => {
    const box = event.currentTarget;
    const top = box.scrollTop;
    const chain = box.querySelector('.guided-stage-bar');
    if (chain) {
      const bar = chain.getBoundingClientRect();
      barBottom.current = bar.bottom - box.getBoundingClientRect().top + top;
    }
    setScrolled(current => {
      // Dock only once the whole bar is out of view. A bar still on screen stays full, so nothing is compacted
      // while there is room to show it. Off again once the bar is back in view (hysteresis of 40px).
      if (current) return top > barBottom.current - 40 && top > 8;
      if (top <= barBottom.current) return false;
      // Compacting shortens the page; keep real scroll room after it, or the browser clamps the scroll (the Patterns jump).
      const shrink = Math.max(0, barBottom.current - COMPACT_CHAIN_HEIGHT);
      return box.scrollHeight - box.clientHeight - shrink > MIN_ROOM_AFTER_COMPACT;
    });
  };
  const inputDetails = useRef(null);
  const [notice, setNotice] = useState(() => {
    const show = guide.layout === 'split' && inputSubmitted;
    inputSubmitted = false;
    return show;
  });
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(false), 6000);
    return () => clearTimeout(timer);
  }, [notice]);
  const [dialogRoot] = useState(() => (typeof document !== 'undefined' ? document.createElement('div') : null));
  useEffect(() => {
    if (!dialogRoot) return undefined;
    dialogRoot.className = 'guided-dialog-root';
    document.body.appendChild(dialogRoot);
    return () => dialogRoot.remove();
  }, [dialogRoot]);
  const closeInput = () => { inputDetails.current?.removeAttribute('open'); setInputOpen(false); };
  useEffect(() => {
    const query = window.matchMedia(PHONE_QUERY);
    const update = () => setPhone(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => { setDockSlot(phone ? document.getElementById('phone-bottom-slot') : null); }, [phone]);
  const [playbackOpen, setPlaybackOpen] = useState(true);
  const stages = guide.stages;
  const stageIndex = Math.max(0, stages.findIndex(stage => stage.id === progress.stage));
  const stage = stages[stageIndex];
  // Approaches (guide.approaches) let the learner pick one strategy; the choice is kept in progress and names the
  // Selection stage, e.g. "Selection · One-pass greedy". The approach drum in the Alternatives stage changes it.
  const approaches = guide.approaches || [];
  const chosenApproach = approaches.find(item => item.id === progress.approach) || null;
  const approachIndex = Math.max(0, approaches.findIndex(item => item.id === progress.approach));
  // Stage labels are plain text: the approach name appears once, in the drum and the Alternatives header. The
  // header note says that Edge cases and Implement follow the chosen approach.
  const stageLabel = item => item.label || item.title;
  const pickApproach = id => setProgress(previous => ({ ...previous, approach: id }));
  // Steps the approach by a signed count, wrapping around both ends.
  const stepApproach = count => {
    const total = approaches.length;
    if (!total) return;
    pickApproach(approaches[(((approachIndex + count) % total) + total) % total].id);
  };
  // Stages grouped for the stage bar: Global setup (problem, requirements) and Approach workflow (the rest).
  // Global setup has no heading; the approach group reads "Approach workflow · n of m".
  // The branch header names the Alternatives drum and its approach count (the drum's current approach of the total).
  const GROUP_TITLES = { global: '', branch: approaches.length ? `Alternatives · ${approachIndex + 1} of ${approaches.length}` : 'Alternatives' };
  const groupsOf = stages.reduce((acc, item, i) => {
    const key = item.group || 'global';
    const last = acc.at(-1);
    if (last && last.key === key) last.items.push({ item, i }); else acc.push({ key, items: [{ item, i }] });
    return acc;
  }, []);
  // One stage button. The Alternatives stage also gets the approach drum, as a sibling placed just before it.
  const renderStep = (item, i) => {
      const state = i < stageIndex ? 'done' : i === stageIndex ? 'current' : 'todo';
      const isApproachStep = item.id === 'alternatives' && approaches.length > 0;
      if (isApproachStep) {
        // The drum is this stage's control, so there is no separate Alternatives node. A line joins it to Edge cases.
        return <Fragment key={item.id}>
          <ApproachDrum approaches={approaches} index={approachIndex} onStep={stepApproach} onOpen={() => jump(i)} state={state} />
          <span className={`guided-drum-link${state === 'done' ? ' is-done' : ''}`} aria-hidden="true" />
        </Fragment>;
      }
      return <button key={item.id} className="guided-learning__step" data-state={state} aria-current={i === stageIndex ? 'step' : undefined}
        onClick={() => jump(i)}
        disabled={guide.navigation?.allowStageJump === false && i > stageIndex + 1}>
        <span className="guided-learning__dot" aria-hidden="true">{state === 'done' ? <Glyph name="check" size={16} /> : STAGE_ICON_PATHS[item.id] ? <StageIcon id={item.id} /> : i + 1}</span>
        <span className="guided-learning__label">{stageLabel(item)}</span>
      </button>;
  };
  const execution = stage.source === 'algorithm-trace';
  // Learning input appears only in stages where a new input changes what is shown: guide.inputStages when given,
  // otherwise every stage, except in the split layout, where only the first stage (the problem) uses it.
  const showInput = guide.inputStages ? guide.inputStages.includes(stage.id) : guide.layout !== 'split' || stageIndex === 0;
  const steps = execution ? [] : stage.scenes.flatMap(scene => {
    const authored = getSteps?.({ scene, run, approach: chosenApproach });
    const beats = authored?.length ? authored : [{ title: scene.title, narration: scene.description || 'This operation is not needed for the current input.' }];
    return beats.map(beat => ({ ...beat, scene, chapter: scene.title }));
  });
  const count = steps.length || 1;
  const index = Math.min(count - 1, Math.max(0, Number(progress[stage.id]) || 0));
  const current = steps[index];
  const spoken = current?.narration || '';
  function seek(value) {
    setPlaying(false);
    setProgress(previous => ({ ...previous, [stage.id]: Math.max(0, Math.min(count - 1, value)) }));
  }
  function jump(next) {
    setPlaying(false);
    onLeaveStage();
    setProgress(previous => ({ ...previous, stage: stages[next].id }));
  }
  useEffect(() => {
    if (guide.navigation?.rememberProgress) {
      try { localStorage.setItem(key, JSON.stringify(progress)); } catch { /* Storage is optional. */ }
    }
  }, [key, progress, guide]);
  useEffect(() => onAuthStateChanged(auth, next => setUid(next?.uid || null)), []);
  // Load the account's saved progress and merge it in, so neither device moves backwards.
  const stageIds = stages.map(item => item.id);
  useEffect(() => {
    if (!uid || !remember) return undefined;
    let live = true;
    getDoc(doc(getFirestore(firebaseApp), 'users', uid, 'progress', 'guided'))
      .then(snap => {
        const entry = snap.exists() ? entryFor(snap.data(), number) : null;
        if (live && entry) setProgress(previous => mergeProgress(previous, fromRemoteDoc(entry), stageIds));
      })
      .catch(() => { /* Local progress still applies. */ });
    return () => { live = false; };
    // stageIds is derived from guide.stages, which is stable for a given guide.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid, remember, number]);
  // Writes are merged inside a transaction with what the server already holds, so a stale device cannot regress it.
  useEffect(() => {
    if (!uid || !remember) return undefined;
    const timer = setTimeout(() => {
      const db = getFirestore(firebaseApp);
      const ref = doc(db, 'users', uid, 'progress', 'guided');
      runTransaction(db, async transaction => {
        const snap = await transaction.get(ref);
        const existing = entryFor(snap.exists() ? snap.data() : null, number);
        const merged = mergeProgress(existing ? fromRemoteDoc(existing) : {}, progress, stageIds);
        // Done never reverts, even if this device is behind the server.
        const reached = lessonPercent({ stageIndex, stepIndex: index, stepCount: count, stageCount: stages.length }) >= 100;
        // Merging the nested field only rewrites this problem's entry; other problems in the document are untouched.
        transaction.set(ref, {
          problems: { [String(number)]: { ...toRemoteDoc(merged, Boolean(existing?.done) || reached), updatedAt: serverTimestamp() } },
        }, { merge: true });
      }).catch(() => { /* Retried on the next change; local progress is kept. */ });
    }, 800);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid, remember, number, progress]);
  useEffect(() => {
    if (!playing) return;
    if (execution) { setPlaying(false); return; }
    let timer;
    const advance = () => {
      if (index < count - 1) {
        setProgress(previous => ({ ...previous, [stage.id]: index + 1 }));
      } else if (autoNext && stageIndex < stages.length - 1) {
        // Auto next: the stage is finished, so move on to the next one and keep playing.
        const next = stages[stageIndex + 1];
        onLeaveStage();
        setProgress(previous => ({ ...previous, stage: next.id, [next.id]: 0 }));
      } else {
        setPlaying(false);
      }
    };
    const timed = () => { timer = setTimeout(advance, Math.max(2200, spoken.split(/\s+/).length * 340)); };
    const stop = narrationOn && 'speechSynthesis' in window
      ? speakScene(spoken, { onEnd: () => { timer = setTimeout(advance, 650); }, onError: timed })
      : (timed(), null);
    return () => { clearTimeout(timer); stop?.(); };
  }, [playing, execution, index, count, stage.id, spoken, narrationOn, autoNext, stageIndex]);
  return <section className={`guided-learning${guide.layout === 'split' ? ' guided-learning--split' : ''}${current?.scene.id === 'edge-cases' ? ' guided-learning--wide' : ''}${notesOn ? '' : ' guided-learning--notes-off'}`} aria-label="Guided learning"
    onClickCapture={guide.layout === 'split' ? event => {
      // Dialog content bubbles here through the portal. Run input and built-in presets close it; other dialog controls keep it open.
      const target = event.target;
      if (target.closest?.('.guided-dialog')) {
        const button = target.closest('button');
        // Presets run on click. Run input is a form submit, so it closes in onSubmitCapture: closing on its click
        // would unmount the form before the browser submits it, and the new input would never run.
        if (button?.closest('.algorithm-workspace__examples')) closeInput();
        return;
      }
      // Backdrop: any click outside the open dialog, other than its trigger, closes it.
      if (inputOpen && !target.closest?.('summary')) closeInput();
    } : undefined}
    onSubmitCapture={guide.layout === 'split' ? () => { inputSubmitted = true; } : undefined}
    onScroll={guide.layout === 'split' ? onSplitScroll : undefined}
    onKeyDown={guide.layout === 'split' ? event => {
      if (event.key === 'Escape' && inputOpen) closeInput();
    } : undefined}>
    {notice && <div className="guided-notice" role="status">
      <span>Learning input updated{run?.input?.s !== undefined ? <>: <code>{JSON.stringify(run.input.s)}</code></> : ''}{run?.result !== undefined ? <> <Glyph name="arrow" size={13} /> answer <strong>{JSON.stringify(run.result)}</strong></> : ''}. Scenes that use your input now show it.</span>
      <button type="button" aria-label="Dismiss" onClick={() => setNotice(false)}>×</button>
    </div>}
    {guide.layout === 'split' && !scrolled
      ? <div className="guided-learning__chain-slot"><GuidedStageBar stages={stages} stageIndex={stageIndex} onJump={jump}
        canJump={i => !(guide.navigation?.allowStageJump === false && i > stageIndex + 1)}
        approaches={approaches} approachIndex={approachIndex} onStepApproach={stepApproach} onPickApproach={pickApproach}
        renderCheck={() => <Glyph name="check" size={16} />}
        renderIcon={(item, i) => STAGE_ICON_PATHS[item.id] ? <StageIcon id={item.id} /> : i + 1} /></div>
      : dockTarget
        // Docked: the capsule lives in the page header, and this spacer keeps the scroll height the compact bar had.
        ? <><div className="guided-learning__dock-spacer" aria-hidden="true" />{createPortal(<DockedStageCapsule stages={stages} stageIndex={stageIndex} onJump={jump}
          canJump={i => !(guide.navigation?.allowStageJump === false && i > stageIndex + 1)}
          approaches={approaches} approachIndex={approachIndex} onStepApproach={stepApproach} onPickApproach={pickApproach} />, dockTarget)}</>
      : <nav className={`guided-learning__chain${guide.layout === 'split' && scrolled ? ' is-scrolled' : ''}`} aria-label="Learning stages"><span className="guided-learning__chain-title"><strong>Guided learning</strong> · Stage {stageIndex + 1} of {stages.length}</span><div className="guided-learning__chain-steps">{groupsOf.map((group, gi) => [
        gi > 0 && <span key={`sep-${group.key}`} className="guided-learning__chain-sep" aria-hidden="true"><Glyph name="forward" size={14} /></span>,
        <section key={group.key} className="guided-learning__chain-group" data-group={group.key} aria-label={GROUP_TITLES[group.key] || 'Global setup'}>
          {GROUP_TITLES[group.key] && (group.key === 'branch' && approaches.length
            ? <ApproachMenu approaches={approaches} index={approachIndex} onPick={pickApproach} label={GROUP_TITLES.branch} note={approaches.length ? 'Edge cases and Implement apply to the chosen approach' : null} />
            : <span className="guided-learning__chain-group-title">{GROUP_TITLES[group.key]}</span>)}
          <div className="guided-learning__chain-row">{group.items.map(({ item, i }) => renderStep(item, i))}</div>
        </section>,
      ])}</div></nav>}
    {stage.id === 'problem' && <ProblemStatementLink />}
    {!BARE_HEADING_STAGES.has(stage.id) && <h2>{stage.title}{current?.info && <InfoButton title={current.title} text={current.narration} />}</h2>}

    <StackAccordion items={[
...(showInput ? [{ id: 'input', title: `Learning input · ${run?.input?.s ?? 'Current example'}`, ref: inputDetails, onToggle: event => setInputOpen(event.currentTarget.open), content: guide.layout === 'split'
        ? (inputOpen && dialogRoot ? createPortal(<div className="guided-dialog ui-popover" role="dialog" aria-label="Learning input">
            <div className="guided-dialog__head"><strong>Learning input</strong><button type="button" className="guided-dialog__close ui-close" aria-label="Close Learning input" onClick={closeInput}>×</button></div>
            {inputPanel}
          </div>, dialogRoot) : null)
        : inputPanel }] : []),
      ...(stage.timeline && !execution ? [{ id: 'timeline', title: 'Timeline', open: true, content: <div className="guided-timeline-scroll">{timeline}</div> }] : []),
      ...(execution ? [{ id: 'timeline', title: 'Timeline', open: true, content: <div className="guided-timeline-scroll">{timeline}</div> },
        { id: 'execution', title: 'Complete execution', open: true, content: walkthrough }] : []),
    ]} />
    {/* Step controls: see where you are, then play or step before reading. */}
    {!execution && <div ref={controlsRef} className="guided-learning__controls">{<><button onClick={() => seek(0)}><Glyph name="reset" />Reset stage</button><button type="button" className="guided-stage-arrow" aria-label="Previous stage" title="Previous stage" disabled={stageIndex === 0} onClick={() => jump(stageIndex - 1)}><Glyph name="stageBack" /></button><div className={`guided-transport${labelsOn ? " guided-transport--labels" : ""}`} role="group" aria-label="Learning playback"><button disabled={!index} aria-label="Back" title="Back" onClick={() => seek(index - 1)}><Glyph name="back" /><span className="guided-transport__label guided-transport__label--text">Back</span></button><button aria-pressed={playing} title={playing ? "Pause this stage" : index === count - 1 ? "Replay this stage from the beginning" : "Play this stage step by step. It stops at the end of the stage."} onClick={() => { if (!playing && index === count - 1) seek(0); window.speechSynthesis?.resume(); setPlaying(!playing); }}>{playing ? <><Glyph name="pause" /><span className="guided-transport__label">Pause</span></> : index === count - 1 ? <><Glyph name="replay" /><span className="guided-transport__label">Replay</span></> : <><Glyph name="play" /><span className="guided-transport__label">Play</span></>}</button><button type="button" role="switch" aria-checked={autoNext} className="guided-autonext" onClick={() => setAutoNext(on => !on)} title="Auto next: when a stage ends during playback, start the next stage and keep playing.">
          <span className="guided-autonext__label">Auto next</span><span className="guided-autonext__track" aria-hidden="true"><span /></span>
        </button>{index === count - 1 && stageIndex === stages.length - 1
  ? <button type="button" className="guided-transport__next-stage" onClick={onExit}>Open Interactive Lab<Glyph name="arrow" /></button>
  : index === count - 1
    ? <button type="button" className="guided-transport__next-stage" onClick={() => jump(stageIndex + 1)}>Next: {stages[stageIndex + 1].label || stages[stageIndex + 1].title}<Glyph name="arrow" /></button>
    : <button disabled={index === count - 1} aria-label="Next" title="Next" onClick={() => seek(index + 1)}><Glyph name="forward" /><span className="guided-transport__label guided-transport__label--text">Next</span></button>}</div>{index !== count - 1 && <button type="button" className="guided-stage-arrow guided-transport__next-stage" aria-label="Next stage" title="Next stage" disabled={stageIndex === stages.length - 1} onClick={() => jump(stageIndex + 1)}><Glyph name="stageForward" /></button>}<button type="button" className="guided-narration" aria-pressed={narrationOn} onClick={() => toggleNarration(!narrationOn)}><SpeakerIcon on={narrationOn} />Narration: {narrationOn ? 'On' : 'Off'}</button><span className="guided-step-count"><span className="guided-step-count__word">Learning step </span>{index + 1} / {count}</span><button type="button" className="guided-transport__info" aria-pressed={labelsOn} aria-label="Show what each button does" title="Show what each button does" onClick={() => setLabelsOn(on => !on)}>ⓘ</button></>}</div>}
    {!execution && !BARE_HEADING_STAGES.has(stage.id) && <nav className="guided-learning__scenes" aria-label="Stage concepts">{stage.scenes.map((scene, i) => <button key={scene.id || scene} aria-current={scene.id === current?.scene.id ? 'step' : undefined} onClick={() => seek(steps.findIndex(step => step.scene.id === scene.id))}>{scene.title || scene}</button>)}</nav>}
    <div key={execution ? stage.id : current?.scene.id} className="guided-learning__scene" data-execution={execution}>{execution ? null : <>{renderScene({ stage, scene: current.scene, index, beat: current, run, onExit, approach: chosenApproach, seekBeat: match => { const i = steps.findIndex(match); if (i >= 0) seek(i); } })}{guide.layout === 'split' && current?.step?.decision && <div role="status" className="guided-decision" data-status={current.step.decision.status}>{current.step.decision.text}</div>}</>}</div>
    {!execution && !current?.info && <div className="guided-learning__caption" role="status"><strong>{current?.title}</strong><p>{spoken}</p></div>}
    {execution && !playbackOpen ? <footer className="local-dock-restore"><button type="button" className="local-dock-shelf" aria-expanded={false} onClick={() => setPlaybackOpen(true)}><Glyph name="up" />Playback</button></footer>
      : execution ? <div className="guided-float" data-open={playbackOpen} aria-label="Walkthrough playback">
        <div className="guided-float__head"><strong>Playback</strong><button type="button" onClick={() => setPlaybackOpen(false)} aria-expanded={true}>Collapse to dock</button></div>
        {playbackOpen && <div className="guided-float__body">{playback}<button type="button" className="guided-narration" aria-pressed={narrationOn} onClick={() => toggleNarration(!narrationOn)}><SpeakerIcon on={narrationOn} />Narration: {narrationOn ? 'On' : 'Off'}</button></div>}
      </div> : null}
{(() => {
      // The stage ends on its last step: the bar becomes a completion banner with a clear next action.
      const next = stages[stageIndex + 1];
      const finished = !execution && index === count - 1;
      const nextLabel = next ? next.label || next.title : '';
      const stageNav = <footer className="guided-learning__stage-nav">
        {finished && next ? <div className="guided-stage-complete" role="status">
          <span className="guided-stage-complete__mark"><Glyph name="check" size={14} /></span>
          <span className="guided-stage-complete__text"><strong>{stage.label || stage.title} complete</strong><small>Next up: {nextLabel}</small></span>
          <button type="button" className="guided-stage-complete__cta" onClick={() => jump(stageIndex + 1)}>Start {nextLabel}<Glyph name="arrow" /></button>
        </div>
        : finished ? <div className="guided-stage-complete" role="status">
          <span className="guided-stage-complete__mark"><Glyph name="check" size={14} /></span>
          <span className="guided-stage-complete__text"><strong>All stages complete</strong><small>Carry on with the full visualizer</small></span>
          <button type="button" className="guided-stage-complete__cta" onClick={onExit}>Open Interactive Lab<Glyph name="arrow" /></button>
        </div>
        : null}
      </footer>;
      return dockSlot ? createPortal(stageNav, dockSlot) : stageNav;
    })()}
  </section>;
}
