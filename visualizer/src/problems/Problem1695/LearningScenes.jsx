// Scene pictures for the guided story. Each picture uses the same run and frames as the narration.
import { sceneRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const STAGE_NOTES = {
  problem: 'The score is the sum of one contiguous block with no repeated value.',
  requirements: 'Each rule below narrows which blocks may be counted.',
  intuition: 'A window of distinct values moves across the array.',
  alternatives: 'Several approaches reach the same answer at different costs.',
  selection: 'The set window is the approach used on the page.',
  implementation: 'Each frame of the trace is one step of the code.',
};

const CELL = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 44,
  fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)',
};

// Array cells with the window [l, r] shaded, the pointer labels under the ends, and an optional dropped cell.
function ArrayCells({ values, frame, dropped = -1, incoming = -1 }) {
  return <div aria-label="Array cells" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, i) => {
      const inWindow = frame && frame.l >= 0 && frame.r >= 0 && i >= frame.l && i <= frame.r;
      const hot = i === incoming || i === dropped;
      return <span key={i} data-index={i} data-tone={frame ? (inWindow ? 'window' : 'outside') : 'plain'}
        data-role={frame && frame.r === i ? 'r' : frame && frame.l === i ? 'l' : undefined}
        style={{
          ...CELL,
          fontWeight: inWindow ? 700 : 400,
          background: hot ? 'var(--warning, #f5d36b)' : inWindow ? 'var(--primary)' : 'var(--surface)',
          color: inWindow && !hot ? 'var(--on-primary, #fff)' : 'var(--text)',
          opacity: frame && !inWindow && !hot ? 0.6 : 1,
        }}>
        <span>{value}</span>
        <small>{i === incoming ? 'incoming' : i === dropped ? 'dropped' : frame && frame.l === i && frame.r === i ? 'l, r' : frame && frame.l === i ? 'l' : frame && frame.r === i ? 'r' : `${i}`}</small>
      </span>;
    })}
  </div>
}

// The set of values currently in the window, shown as chips.
function SetChips({ values }) {
  if (!values.length) return <small>set is empty</small>
  return <div aria-label="Set of window values" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Set:</span>
    {values.map((value, i) => <span key={i} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{value}</span>)}
  </div>
}

function Counters({ frame }) {
  return <p aria-label="Running values">
    <output>sum {frame.snapshot.sum}</output> · <output>best {frame.snapshot.best}</output>
  </p>
}

export default function LearningScenes({ stage, scene, run, beat }) {
  const shown = sceneRun(scene, run);
  const nums = shown?.input ?? [];
  const frame = beat?.step;
  const windowValues = frame && frame.l >= 0 && frame.r >= 0 ? nums.slice(frame.l, frame.r + 1) : [];
  const isShrink = frame?.phase === 'shrink';
  const dropped = isShrink && frame.l > 0 ? frame.l - 1 : -1;
  const incoming = isShrink || frame?.phase === 'extend' ? frame.r : -1;
  return <div className="guided-learning__pieces" aria-label={`${scene.title} array`}>
    <small style={{ width: '100%' }}>{STAGE_NOTES[stage?.id] ?? ''}</small>
    <ArrayCells values={nums} frame={frame} dropped={dropped} incoming={incoming} />
    {frame && <>
      <SetChips values={windowValues} />
      <Counters frame={frame} />
      <small style={{ width: '100%' }}>{frame.message}</small>
    </>}
  </div>;
}
