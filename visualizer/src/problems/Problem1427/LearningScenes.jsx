// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from the fixed edge-case run carried on the beat.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// The string after a rotation by r: the last r letters move to the front. Moved letters are shaded.
function Ring({ s, r = 0, label }) {
  const n = s.length
  const shown = r ? s.slice(n - r) + s.slice(0, n - r) : s
  return <div role="img" aria-label={label ?? `String ${shown}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {[...shown].map((ch, i) => <span key={i} style={{
      minWidth: 34, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
      border: '1px solid var(--border)', color: 'var(--text)',
      background: i < r ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'transparent',
    }}>{ch}</span>)}
  </div>
}

function Operations({ shift }) {
  return shift.length
    ? <ol style={{ margin: 0, paddingInlineStart: 20 }}>{shift.map(([direction, amount], i) => <li key={i}>{direction === 1 ? 'Right' : 'Left'} by {amount}</li>)}</ol>
    : <p>No operations.</p>;
}

export default function LearningScenes({ scene, beat, run }) {
  const current = beat?.run ?? run;
  const step = beat?.step;
  const snapshot = step?.snapshot ?? {};
  const { s, shift } = current.input;

  switch (scene.id) {
    case 'input-output':
      return <><p>Start string:</p><Ring s={s} /><p>Operations:</p><Operations shift={shift} /><p>Answer length: {current.result.length}</p></>;
    case 'expected-result':
      return <><p>Answer after every operation:</p><Ring s={current.result} label={`Answer ${current.result}`} /></>;
    case 'rotations-add':
      return <>
        <Operations shift={shift} />
        {step ? <p>Running net shift: <strong>{snapshot.net}</strong></p> : <p>Each operation adds its signed amount.</p>}
      </>;
    case 'modulo-once':
      return <>
        <p>Net shift {step ? snapshot.net : ''} reduces to a rotation between 0 and {s.length - 1}.</p>
        <Ring s={s} r={step ? snapshot.r : 0} />
      </>;
    case 'one-rotation':
      return <>
        <p>Rotation of {step ? snapshot.r : 0}: the last letters move to the front.</p>
        <Ring s={s} r={step ? snapshot.r : 0} />
      </>;
    case 'character-steps':
    case 'rotate-per-operation':
    case 'follow-positions':
      return <><Ring s={s} /><Operations shift={shift} /></>;
    case 'chosen-net':
      return <><p>Net shift and rotation for this input:</p><Ring s={s} r={current.frames.find(f => f.phase === 'normalise')?.snapshot.r ?? 0} /></>;
    case 'start-state':
      return <Ring s={s} />;
    case 'add-operation':
      return <><p>Net shift so far: <strong>{snapshot.net}</strong></p>{snapshot.opIndex !== null && snapshot.opIndex !== undefined && <p>Operation {snapshot.opIndex + 1} of {shift.length}</p>}<Ring s={s} /></>;
    case 'reduce-net':
      return <><p>Net shift {snapshot.net} becomes rotation {snapshot.r}.</p><Ring s={s} r={snapshot.r} /></>;
    case 'rotate-once':
      return <><p>One rotation by {snapshot.r}:</p><Ring s={s} r={snapshot.r ?? 0} /></>;
    case 'report-result':
      return <><p>Result:</p><Ring s={current.result} label={`Result ${current.result}`} /></>;
    default:
      // Edge-case scenes: show the input, its operations and the answer.
      if (beat?.run) return <><Ring s={s} /><Operations shift={shift} /><p>Answer:</p><Ring s={current.result} /></>;
      return <Ring s={s} />;
  }
}
