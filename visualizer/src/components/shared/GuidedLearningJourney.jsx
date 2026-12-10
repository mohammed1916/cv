import { useEffect, useRef, useState } from 'react';
import { ProblemStatementLink } from '../ProblemNotes';
import { createPortal } from 'react-dom';
import { PHONE_QUERY } from './phoneDock';
import { speakScene } from './narrationSpeech';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, getFirestore, runTransaction, serverTimestamp } from 'firebase/firestore';
import { auth, firebaseApp } from '../../access/firebase';
import { entryFor, fromRemoteDoc, lessonPercent, mergeProgress, toRemoteDoc } from './guidedProgress';
import './GuidedLearningJourney.css';

// Line icons drawn in-house (24×24 grid, currentColor stroke), one per stage id.
const STAGE_ICON_PATHS = {
  problem: <><path d="M2 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z" /><path d="M22 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z" /></>,
  requirements: <><path d="M10 6h11M10 12h11M10 18h11" /><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" /></>,
  intuition: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-4 10.5c.7.6 1 1.4 1 2.3V16h6v-.2c0-.9.3-1.7 1-2.3A6 6 0 0 0 12 3z" /></>,
  alternatives: <><circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="8" r="2" /><path d="M6 7v10M18 10c0 5-12 3-12 7" /></>,
  selection: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
  implementation: <><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></>,
  walkthrough: <><circle cx="12" cy="12" r="9" /><path d="M10 8.5l5.5 3.5-5.5 3.5z" /></>,
};
function SpeakerIcon({ on }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H2v6h4l5 4z" />
    {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="M22 9l-6 6M16 9l6 6" />}
  </svg>;
}
function StageIcon({ id }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{STAGE_ICON_PATHS[id]}</svg>;
}

// Stacked accordion: each later item sits above the earlier ones (higher z-index) and casts a shadow upward onto them.
function StackAccordion({ items }) {
  if (!items.length) return null;
  return <div className="guided-stack">{items.map((item, i) => <details key={item.id} ref={item.ref} onToggle={item.onToggle} className="guided-stack__item" style={{ '--stack': i + 1 }} open={item.open}>
    <summary>{item.title}</summary><div className={`guided-stack__body${item.scroll ? ' guided-stack__body--scroll' : ''}`}>{item.content}</div>
  </details>)}</div>;
}

// A story owns its scenes; the application owns navigation, progress and playback.
// Split layout: set when Run input is submitted. A successful run remounts this view with the new run (its key changes),
// so the flag outlives the old instance and the new one shows a confirmation. A failed run does not remount, so the
// dialog stays open with its error message.
let inputSubmitted = false;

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
  // Tutorial: play every stage in order from the start, with narration on. Stops at a stage that runs its own trace.
  const [touring, setTouring] = useState(false);
  // On phones the stage bar lives in the app's bottom bar (its slot), full width, with the prerequisite map in the middle.
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE_QUERY).matches);
  const [dockSlot, setDockSlot] = useState(null);
  // Split layout: the Learning input dialog is portalled to document.body so no page header can clip it.
  const [inputOpen, setInputOpen] = useState(false);
  // Split layout: the stage stepper turns compact once the guided section (the scroll box) is scrolled.
  // Two thresholds (on above 24px, off below 8px) stop it flickering as its own height changes.
  const [scrolled, setScrolled] = useState(false);
  const onSplitScroll = event => {
    const top = event.currentTarget.scrollTop;
    setScrolled(current => (current ? top > 8 : top > 24));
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
  const execution = stage.source === 'algorithm-trace';
  // Learning input appears only in stages where a new input changes what is shown: guide.inputStages when given,
  // otherwise every stage, except in the split layout, where only the first stage (the problem) uses it.
  const showInput = guide.inputStages ? guide.inputStages.includes(stage.id) : guide.layout !== 'split' || stageIndex === 0;
  const steps = execution ? [] : stage.scenes.flatMap(scene => {
    const authored = getSteps?.({ scene, run });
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
  function startTutorial() {
    const first = stages[0];
    onLeaveStage();
    setProgress(previous => ({ ...previous, stage: first.id, [first.id]: 0 }));
    toggleNarration(true);
    setTouring(true);
    setPlaying(true);
  }
  function jump(next) {
    setPlaying(false);
    setTouring(false);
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
    if (execution) { setPlaying(false); setTouring(false); return; }
    let timer;
    const advance = () => {
      if (index < count - 1) {
        setProgress(previous => ({ ...previous, [stage.id]: index + 1 }));
      } else if (touring && stageIndex < stages.length - 1) {
        // Tutorial: the stage is finished, so move on to the next one and keep playing.
        const next = stages[stageIndex + 1];
        onLeaveStage();
        setProgress(previous => ({ ...previous, stage: next.id, [next.id]: 0 }));
      } else {
        setPlaying(false);
        setTouring(false);
      }
    };
    const timed = () => { timer = setTimeout(advance, Math.max(2200, spoken.split(/\s+/).length * 340)); };
    const stop = narrationOn && 'speechSynthesis' in window
      ? speakScene(spoken, { onEnd: () => { timer = setTimeout(advance, 650); }, onError: timed })
      : (timed(), null);
    return () => { clearTimeout(timer); stop?.(); };
  }, [playing, execution, index, count, stage.id, spoken, narrationOn, touring, stageIndex]);
  return <section className={`guided-learning${guide.layout === 'split' ? ' guided-learning--split' : ''}`} aria-label="Guided learning"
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
      <span>Learning input updated{run?.input?.s !== undefined ? <>: <code>{JSON.stringify(run.input.s)}</code></> : ''}{run?.result !== undefined ? <> → answer <strong>{JSON.stringify(run.result)}</strong></> : ''}. Scenes that use your input now show it.</span>
      <button type="button" aria-label="Dismiss" onClick={() => setNotice(false)}>×</button>
    </div>}
    <nav className={`guided-learning__chain${guide.layout === 'split' && scrolled ? ' is-scrolled' : ''}`} aria-label="Learning stages"><span className="guided-learning__chain-title"><strong>Guided learning</strong> · Stage {stageIndex + 1} of {stages.length}</span><div className="guided-learning__chain-steps">{stages.map((item, i) => {
      const state = i < stageIndex ? 'done' : i === stageIndex ? 'current' : 'todo';
      return <button key={item.id} className="guided-learning__step" data-state={state} aria-current={i === stageIndex ? 'step' : undefined} onClick={() => jump(i)} disabled={guide.navigation?.allowStageJump === false && i > stageIndex + 1}>
        <span className="guided-learning__dot" aria-hidden="true">{STAGE_ICON_PATHS[item.id] ? <StageIcon id={item.id} /> : i + 1}</span>
        <span className="guided-learning__label">{item.label || item.title}</span>
      </button>;
    })}</div></nav>
    {stage.id === 'problem' && <ProblemStatementLink />}
    <h2>{stage.title}</h2>
    <StackAccordion items={[
...(showInput ? [{ id: 'input', title: `Learning input · ${run?.input?.s ?? 'Current example'}`, ref: inputDetails, onToggle: event => setInputOpen(event.currentTarget.open), content: guide.layout === 'split'
        ? (inputOpen && dialogRoot ? createPortal(<div className="guided-dialog ui-popover" role="dialog" aria-label="Learning input">
            <div className="guided-dialog__head"><strong>Learning input</strong><button type="button" className="guided-dialog__close ui-close" aria-label="Close Learning input" onClick={closeInput}>×</button></div>
            {inputPanel}
          </div>, dialogRoot) : null)
        : inputPanel }] : []),
      ...(execution ? [{ id: 'timeline', title: 'Timeline', open: true, content: <div className="guided-timeline-scroll">{timeline}</div> },
        { id: 'execution', title: 'Complete execution', open: true, content: walkthrough }] : []),
    ]} />
    {/* Step controls: see where you are, then play or step before reading. */}
    {!execution && <div className="guided-learning__controls">{<><button onClick={() => seek(0)}>↻ Reset stage</button><div className="guided-transport" role="group" aria-label="Learning playback"><button disabled={!index} onClick={() => seek(index - 1)}>‹ Back</button><button type="button" className="guided-tutorial" onClick={startTutorial} disabled={playing && touring}>▶▶ Tutorial</button><button aria-pressed={playing} onClick={() => { if (!playing && index === count - 1) seek(0); window.speechSynthesis?.resume(); setTouring(false); setPlaying(!playing); }}>{playing ? 'Ⅱ Pause' : index === count - 1 ? '↻ Replay' : '▶ Play'}</button><button disabled={index === count - 1} onClick={() => seek(index + 1)}>Next ›</button></div><span>Learning step {index + 1} / {count}</span><button type="button" className="guided-narration" aria-pressed={narrationOn} onClick={() => toggleNarration(!narrationOn)}><SpeakerIcon on={narrationOn} />Narration: {narrationOn ? 'On' : 'Off'}</button></>}</div>}
    {!execution && <nav className="guided-learning__scenes" aria-label="Stage concepts">{stage.scenes.map((scene, i) => <button key={scene.id || scene} aria-current={scene.id === current?.scene.id ? 'step' : undefined} onClick={() => seek(steps.findIndex(step => step.scene.id === scene.id))}>{scene.title || scene}</button>)}</nav>}
    <div key={execution ? stage.id : current?.scene.id} className="guided-learning__scene" data-execution={execution}>{execution ? null : <>{renderScene({ stage, scene: current.scene, index, beat: current, run, onExit, seekBeat: match => { const i = steps.findIndex(match); if (i >= 0) seek(i); } })}{guide.layout === 'split' && current?.step?.decision && <div role="status" className="guided-decision" data-status={current.step.decision.status}>{current.step.decision.text}</div>}</>}</div>
    {!execution && <div className="guided-learning__caption" role="status"><strong>{current?.title}</strong><p>{spoken}</p></div>}
    {execution && !playbackOpen ? <footer className="local-dock-restore"><button type="button" className="local-dock-shelf" aria-expanded={false} onClick={() => setPlaybackOpen(true)}>▴ Playback</button></footer>
      : execution ? <div className="guided-float" data-open={playbackOpen} aria-label="Walkthrough playback">
        <div className="guided-float__head"><strong>Playback</strong><button type="button" onClick={() => setPlaybackOpen(false)} aria-expanded={true}>Collapse to dock</button></div>
        {playbackOpen && <div className="guided-float__body">{playback}<button type="button" className="guided-narration" aria-pressed={narrationOn} onClick={() => toggleNarration(!narrationOn)}><SpeakerIcon on={narrationOn} />Narration: {narrationOn ? 'On' : 'Off'}</button></div>}
      </div> : null}
{(() => {
      const stageNav = <footer className="guided-learning__stage-nav"><button disabled={stageIndex === 0} onClick={() => jump(stageIndex - 1)}>← Previous stage</button><button disabled={stageIndex === stages.length - 1} onClick={() => jump(stageIndex + 1)}>Next stage →</button></footer>;
      return dockSlot ? createPortal(stageNav, dockSlot) : stageNav;
    })()}
  </section>;
}
