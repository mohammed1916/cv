// Scenes for the guided story. Pictures come from the same run the walkthrough uses.
import { EDGE_INPUTS, getLearningSteps } from './learningSteps';

export { getLearningSteps };

const cell = (hot, extra = {}) => ({
  minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  ...extra,
});

// The array with its prefix remainders. Positions inside the removed window [from..to] are highlighted.
// `at` marks the current end position, and `from`/`to` mark the removed run when one is being considered.
function ArrayStrip({ run, at = -1, from = -1, to = -1, showPrefix = true }) {
  const { nums, p } = run.input;
  let prefix = 0;
  const prefixes = nums.map(value => (prefix = (prefix + value) % p));
  return <figure aria-label="Array with prefix remainders" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {nums.map((value, i) => {
        const inWindow = from >= 0 && i >= from && i <= to;
        return <span key={i} style={cell(i === at, inWindow ? { outline: '2px dashed var(--primary)' } : {})}>{value}</span>;
      })}
    </div>
    {showPrefix && <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
      {prefixes.map((r, i) => <span key={i} style={{ minWidth: 34, textAlign: 'center', fontSize: '0.8em' }}>{r}</span>)}
    </div>}
    <figcaption>
      Top row: the values. Bottom row: the prefix remainder after each position (mod {p}).
      {from >= 0 ? ` Dashed cells are the removed run, positions ${from} to ${to}.` : ''}
    </figcaption>
  </figure>;
}

// The total remainder shown as a fraction of p, so the target of the removed run is visible.
function TotalGauge({ run }) {
  const { nums, p } = run.input;
  const total = nums.reduce((a, b) => a + b, 0) % p;
  return <p aria-label="Total remainder">
    Sum {nums.reduce((a, b) => a + b, 0)} leaves remainder <strong>{total}</strong> when divided by {p}.
    {total === 0 ? ' Nothing needs removing.' : ` The removed run must leave remainder ${total}.`}
  </p>;
}

// One row per frame of a phase: the scanned position, its prefix, the needed earlier remainder and the window.
function FrameTable({ frames, title }) {
  if (!frames.length) return <p>No frame of this kind appears for the current input.</p>;
  return <table aria-label={title}>
    <thead><tr><th>Position</th><th>Prefix</th><th>Need</th><th>Removed run</th><th>Best</th></tr></thead>
    <tbody>{frames.map((f, k) => {
      const s = f.snapshot ?? {};
      const hasMatch = s.l !== undefined;
      return <tr key={k}>
        <td>{s.r ?? '-'}</td>
        <td>{s.prefix ?? '-'}</td>
        <td>{s.need ?? '-'}</td>
        <td>{hasMatch ? `positions ${s.l} to ${s.r}` : 'none yet'}</td>
        <td>{s.best}</td>
      </tr>;
    })}</tbody>
  </table>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a list <code>nums</code> and an integer <code>p</code>. The answer is the shortest contiguous run to remove, or -1.</p>
    <p>Current input: <code>{JSON.stringify(run.input)}</code></p>
    <ArrayStrip run={run} showPrefix={false} />
  </>;
  if (id === 'expected-answer') return <p role="status">Answer for this input: <strong>{run.result}</strong></p>;
  if (id.startsWith('edge-')) return <>
    <p>Edge example: <code>{EDGE_INPUTS[id]}</code></p>
    <TotalGauge run={run} />
    <ArrayStrip run={run} showPrefix={false} />
  </>;
  if (id === 'req-contiguous') return <>
    <p>One unbroken run is removed. Pick the dashed cells below for the first valid example.</p>
    <ArrayStrip run={run} showPrefix={false} from={run.frames.find(f => f.snapshot?.l !== undefined)?.snapshot.l ?? -1}
      to={run.frames.find(f => f.snapshot?.l !== undefined)?.snapshot.r ?? -1} />
  </>;
  if (id === 'req-remaining-divisible') return <TotalGauge run={run} />;
  if (id === 'req-proper' || id === 'req-shortest' || id === 'req-limits') return <>
    <p>{id === 'req-limits' ? 'This visualization accepts 1 to 20 values from 1 to 1000, and p from 1 to 1000.' : 'Every valid run is compared by its length, and the shortest one is kept.'}</p>
    <ArrayStrip run={run} showPrefix={false} />
  </>;
  if (id === 'intuition-prefix') return <>
    <p>Walk the array with a running prefix remainder. The removed run between two prefixes has remainder equal to their difference.</p>
    <ArrayStrip run={run} />
  </>;
  if (id === 'intuition-need') return <>
    <TotalGauge run={run} />
    <FrameTable frames={run.frames.filter(f => f.phase !== 'done' && f.phase !== 'start')} title="Needed earlier remainder per position" />
  </>;
  if (id === 'intuition-latest') return <>
    <p>The map keeps the latest index for each prefix remainder, so the removed run starts as late as possible.</p>
    <FrameTable frames={run.frames.filter(f => f.phase === 'candidate' || f.phase === 'skip')} title="Matches and their removed runs" />
  </>;
  if (id === 'alt-brute-force' || id === 'alt-sliding-window' || id === 'alt-first-index' || id === 'chosen-prefix-map') return <>
    <p>{scene.title}: the same array, with the prefix remainder row used by the chosen method.</p>
    <ArrayStrip run={run} />
  </>;
  if (id === 'impl-start') return <>
    <TotalGauge run={run} />
    <FrameTable frames={run.frames.filter(f => f.phase === 'start')} title="Start" />
  </>;
  if (id === 'impl-scan') return <>
    <ArrayStrip run={run} />
    <FrameTable frames={run.frames.filter(f => f.phase === 'scan')} title="Scan frames" />
  </>;
  if (id === 'impl-candidate') return <FrameTable frames={run.frames.filter(f => f.phase === 'candidate')} title="Shorter removal frames" />;
  if (id === 'impl-skip') return <FrameTable frames={run.frames.filter(f => f.phase === 'skip')} title="No shorter removal frames" />;
  if (id === 'impl-done') return <p role="status">Answer after all {run.frames.length} frames: <strong>{run.result}</strong></p>;
  return <p>{scene.title}</p>;
}
