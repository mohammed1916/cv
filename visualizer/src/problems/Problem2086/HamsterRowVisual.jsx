import { useState } from 'react';
import './HamsterRowVisual.css';
import IndexedSequence from '../../components/shared/IndexedSequence';
import { changedIndices } from '../../components/shared/narrationFocus.js';

// The interactive view's array (IndexedSequence) shows the hamsters row and a bucket track under it, so learning
// scenes and the interactive view draw the same thing.
// focus: narration keys in this beat (hamsters, buckets, house, empty). Focused cells get a focus role (CSS outline).
// previous: the state before this one (step i) when this is step i+1; cells changed since then get a 'new' role.
export function HamsterTracks({ step, label, focus = [], previous = null }) {
  const cells = [...step.cells];
  const placed = new Set(step.placed);
  const newly = new Set(previous ? changedIndices(previous.placed, step.placed) : []);
  const on = key => focus.includes(key);
  const hamsterRole = i => {
    const cell = cells[i];
    if (i === step.house) return on('house') ? 'house · focus' : 'house';
    if (cell === 'H') return on('hamsters') ? 'hamster · focus' : 'hamster';
    return on('empty') ? 'empty · focus' : 'empty';
  };
  const bucketRole = i => {
    if (!placed.has(i)) return '';
    if (newly.has(i)) return 'bucket · new';
    return on('buckets') ? 'bucket · focus' : 'bucket';
  };
  return <div aria-label={label ?? 'Hamsters and bucket state'} className="hv-tracks">
    <IndexedSequence label="Hamsters" length={cells.length} valueAt={i => cells[i]} active={step.house}
      roleAt={hamsterRole} itemKey={i => `h${i}`} />
    <IndexedSequence label="Buckets" length={cells.length} valueAt={i => (placed.has(i) ? 'B' : '')}
      roleAt={bucketRole} itemKey={i => `b${i}`} />
    <small className="hv-summary">house = {step.house} · buckets = {step.buckets}{step.result !== undefined ? ` · returns ${step.result}` : ''}</small>
  </div>;
}

// Plays a run one frame at a time with the same array, so an example shows what the code does.
export function HamsterRunStepper({ run, label }) {
  const [index, setIndex] = useState(0);
  const last = run.frames.length - 1;
  const at = Math.min(index, last);
  const frame = run.frames[at];
  const previous = at > 0 ? run.frames[at - 1] : null;
  return <div className="hv-stepper">
    <HamsterTracks step={frame} previous={previous} label={label ?? 'Example run'} />
    <div className="hv-controls">
      <button type="button" onClick={() => setIndex(Math.max(0, at - 1))} disabled={at === 0}>← Back</button>
      <span>Step {at + 1} / {last + 1}</span>
      <button type="button" onClick={() => setIndex(Math.min(last, at + 1))} disabled={at === last}>Next →</button>
    </div>
  </div>;
}

export default function HamsterRowVisual(props) {
  return <HamsterTracks {...props} />;
}
