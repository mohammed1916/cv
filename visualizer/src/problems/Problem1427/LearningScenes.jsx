// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from the fixed edge-case run carried on the beat.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const mod = (value, n) => ((value % n) + n) % n
const signed = ([direction, amount]) => (direction === 1 ? amount : -amount)
const rotate = (s, r) => (r ? s.slice(s.length - r) + s.slice(0, s.length - r) : s)
const netOf = shift => shift.reduce((total, op) => total + signed(op), 0)

// The remainder the solver reduces the net to. Uses the normalise frame when the run has one.
const rOf = run => {
  const frame = run.frames.find(item => item.phase === 'normalise')
  return frame ? frame.snapshot.r : mod(netOf(run.input.shift), run.input.s.length)
}

// Moved letters are shaded in a rotation; a hot cell is the one the scene points at.
function cellStyle(mark) {
  const hot = mark === 'hot'
  const moved = mark === 'moved'
  return {
    minWidth: 34, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
    border: `1px solid ${hot ? 'var(--primary)' : 'var(--border)'}`,
    color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
    background: hot ? 'var(--primary)' : moved ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'transparent',
    fontWeight: hot ? 700 : 400,
  }
}

// Letters with their indices underneath, so a position can be named in the narration.
function Cells({ text, marks = [], label }) {
  return <div role="img" aria-label={label ?? `Letters ${text}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {[...text].map((ch, i) => <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
      <span style={cellStyle(marks[i])}>{ch}</span>
      <small style={{ opacity: 0.6 }}>{i}</small>
    </div>)}
  </div>
}

// The first r letters of a rotated string are the ones that moved to the front.
function Ring({ s, r = 0, label }) {
  const shown = rotate(s, r)
  return <Cells text={shown} marks={[...shown].map((_, i) => (i < r ? 'moved' : undefined))} label={label ?? `String ${shown}`} />
}

// Before and after on two rows, with the moved letters of the after row shaded.
function Compare({ before, after, r = 0, afterLabel = 'After' }) {
  return <div style={{ display: 'grid', gap: 10, margin: '8px 0' }}>
    <div><small>Before</small><Cells text={before} label={`Before ${before}`} /></div>
    <div><small>{afterLabel}</small><Cells text={after} marks={[...after].map((_, i) => (i < r ? 'moved' : undefined))} label={`${afterLabel} ${after}`} /></div>
  </div>
}

// A strip of positions 0 to n minus 1, with one remainder highlighted.
function IndexStrip({ n, hot }) {
  return <div aria-label={`Positions 0 to ${n - 1}, remainder ${hot}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {Array.from({ length: n }, (_, i) => <span key={i} style={{ ...cellStyle(i === hot ? 'hot' : undefined), minWidth: 28, padding: '4px 6px' }}>{i}</span>)}
  </div>
}

// One chip per operation, with the running net shift under it. Operations after `applied` are dimmed.
function NetTrack({ shift, applied = shift.length, highlight = -1 }) {
  if (!shift.length) return <p>No operations.</p>
  let running = 0
  const totals = shift.map(op => { running += signed(op); return running })
  return <ol aria-label="Operations and running net shift" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {shift.map(([direction, amount], i) => <li key={i} style={{
      padding: '6px 8px', border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', textAlign: 'center',
      opacity: i < applied ? 1 : 0.45,
      background: i === highlight ? 'var(--primary)' : 'var(--surface)',
      color: i === highlight ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>
      <div>{direction === 1 ? 'Right' : 'Left'} {amount}</div>
      <small>net {i < applied ? totals[i] : '-'}</small>
    </li>)}
  </ol>
}

export default function LearningScenes({ scene, beat, run }) {
  const current = beat?.run ?? run;
  const step = beat?.step;
  const snapshot = step?.snapshot ?? {};
  const { s, shift } = current.input;
  const n = s.length;
  const opIndex = typeof snapshot.opIndex === 'number' ? snapshot.opIndex : null;
  const netNow = snapshot.net ?? netOf(shift);
  const rNow = snapshot.r ?? rOf(current);

  switch (scene.id) {
    case 'input-output':
      return <>
        <p>Start string, with positions:</p>
        <Ring s={s} />
        <p>Operations, with the running net shift:</p>
        <NetTrack shift={shift} />
        <p>Answer length: {current.result.length}</p>
      </>;
    case 'expected-result':
      return <>
        <p>The answer, compared with the start string:</p>
        <Compare before={s} after={current.result} r={rOf(current)} afterLabel="Answer" />
      </>;
    case 'rotations-add':
      return <>
        <p>Each operation adds its signed amount to one running total.</p>
        <NetTrack shift={shift} applied={opIndex === null ? shift.length : opIndex + 1} highlight={opIndex ?? -1} />
        {step ? <p>Running net shift: <strong>{snapshot.net}</strong></p> : <p>Final net shift: <strong>{netOf(shift)}</strong></p>}
      </>;
    case 'modulo-once':
      return <>
        <p>Net shift {netNow} reduces to a rotation between 0 and {n - 1}. The remainder is highlighted below.</p>
        <IndexStrip n={n} hot={rNow} />
        <Ring s={s} r={rNow} />
      </>;
    case 'one-rotation':
      return <>
        <p>Rotation of {rNow}: the last letters move to the front.</p>
        <Compare before={s} after={rotate(s, rNow)} r={rNow} afterLabel={`After rotating by ${rNow}`} />
      </>;
    case 'character-steps': {
      // Track the letter that starts at position 0 after every operation. It sits at index r after k operations.
      let running = 0
      const rows = [{ label: 'Start', r: 0 }, ...shift.map((op, i) => {
        running += signed(op)
        return { label: `After operation ${i + 1}`, r: mod(running, n) }
      })]
      return <>
        <p>The highlighted letter is the one that starts at position 0. Watch where it lands after each operation.</p>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {rows.map((row, k) => <li key={k} style={{ margin: '6px 0' }}>
            <small>{row.label}</small>
            <Cells text={rotate(s, row.r)} marks={[...s].map((_, i) => (i === row.r ? 'hot' : undefined))} label={`${row.label}: ${rotate(s, row.r)}`} />
          </li>)}
        </ol>
      </>;
    }
    case 'rotate-per-operation': {
      // Each operation rotates the current string by its own amount, one row per operation.
      let current2 = s
      const rows = [{ label: 'Start', text: s, r: 0 }]
      shift.forEach((op, i) => {
        const r = mod(signed(op), n)
        current2 = rotate(current2, r)
        rows.push({ label: `After operation ${i + 1} (${op[0] === 1 ? 'right' : 'left'} ${op[1]})`, text: current2, r })
      })
      return <>
        <p>Rotate once for each operation; the shaded letters moved in that step.</p>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {rows.map((row, k) => <li key={k} style={{ margin: '6px 0' }}>
            <small>{row.label}</small>
            <Cells text={row.text} marks={[...row.text].map((_, i) => (i < row.r ? 'moved' : undefined))} label={`${row.label}: ${row.text}`} />
          </li>)}
        </ol>
      </>;
    }
    case 'follow-positions': {
      const r = rOf(current)
      return <>
        <p>Each answer position takes its letter from the start position shifted back by {r}.</p>
        <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
          <thead><tr><th style={{ padding: '2px 10px' }}>Answer index</th><th style={{ padding: '2px 10px' }}>Came from</th><th style={{ padding: '2px 10px' }}>Letter</th></tr></thead>
          <tbody>{[...s].map((_, i) => {
            const from = mod(i - r, n)
            return <tr key={i}>
              <td style={{ padding: '2px 10px', textAlign: 'center' }}>{i}</td>
              <td style={{ padding: '2px 10px', textAlign: 'center' }}>{from}</td>
              <td style={{ padding: '2px 10px', textAlign: 'center' }}>{s[from]}</td>
            </tr>
          })}</tbody>
        </table>
      </>;
    }
    case 'chosen-net':
      return <>
        <p>Net shift {netOf(shift)} and rotation {rOf(current)} for this input:</p>
        <NetTrack shift={shift} />
        <Compare before={s} after={rotate(s, rOf(current))} r={rOf(current)} afterLabel="Rotated once" />
      </>;
    case 'start-state':
      return <>
        <p>Net shift starts at 0, and no operation is applied yet.</p>
        <NetTrack shift={shift} applied={0} />
        <Ring s={s} />
      </>;
    case 'add-operation':
      return <>
        <p>Net shift so far: <strong>{netNow}</strong></p>
        {opIndex !== null && <p>Operation {opIndex + 1} of {shift.length}</p>}
        <NetTrack shift={shift} applied={opIndex === null ? 0 : opIndex + 1} highlight={opIndex ?? -1} />
        <Ring s={s} />
      </>;
    case 'reduce-net':
      return <>
        <p>Net shift {netNow} is folded into the range 0 to {n - 1}, giving rotation {rNow}.</p>
        <IndexStrip n={n} hot={rNow} />
        <Ring s={s} r={rNow} />
      </>;
    case 'rotate-once':
      return <>
        <p>One rotation by {rNow}:</p>
        <Compare before={s} after={rotate(s, rNow)} r={rNow} afterLabel="After one rotation" />
      </>;
    case 'report-result':
      return <>
        <p>Result, compared with the start string:</p>
        <Compare before={s} after={current.result} r={rNow} afterLabel="Result" />
      </>;
    default:
      // Edge-case scenes: show the input, its operations and the answer.
      if (beat?.run) return <>
        <Ring s={s} />
        <NetTrack shift={shift} />
        <Compare before={s} after={current.result} r={rOf(current)} afterLabel="Answer" />
      </>;
      return <Ring s={s} />;
  }
}
