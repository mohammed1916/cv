// Scenes for the guided story. Pictures use the same depth rule as the walkthrough.
import { EDGE_EXAMPLES } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>;

// Depth under every character, computed with the same rule as the solver.
function depthStrip(text) {
  let depth = 0;
  return [...text].map(ch => {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth -= 1;
    return { ch, depth };
  });
}

// Column chart: each character is a column whose height is the depth after reading it.
// The dashed line marks the best depth so far, so the peak is visible as the scan moves.
function DepthBars({ text, index = null, best = null }) {
  const cells = depthStrip(text);
  const top = Math.max(1, ...cells.map(c => c.depth), best ?? 0);
  const unit = 18;
  return <figure aria-label={`Depth chart for ${text}`} style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 4, height: top * unit + 36, fontFamily: 'monospace' }}>
      {best !== null && <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: best * unit + 18, borderTop: '1px dashed var(--primary)' }} />}
      {cells.map(({ ch, depth }, i) => {
        const current = i === index;
        const isOpen = ch === '(';
        return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 22 }}>
          <small style={{ color: 'var(--text-dim)' }}>{depth}</small>
          <div style={{
            width: 16, height: Math.max(depth, 0) * unit, minHeight: 2, borderRadius: 3,
            background: current ? 'var(--primary)' : isOpen ? 'var(--surface)' : 'var(--border)',
            border: current ? '2px solid var(--text)' : '1px solid var(--border)',
          }} />
          <span style={{ fontWeight: current ? 700 : 400 }}>{ch === ' ' ? '·' : ch}</span>
        </div>;
      })}
    </div>
  </figure>;
}

// The groups currently open, drawn as nested boxes: the innermost is on top.
function OpenGroups({ depth }) {
  if (depth <= 0) return <small>No group is open.</small>;
  return <div aria-label={`${depth} groups open`} style={{ display: 'flex', flexDirection: 'column-reverse', gap: 3, width: 'fit-content' }}>
    {Array.from({ length: depth }, (_, level) => <span key={level} className="guided-learning__piece" style={{ paddingLeft: 6 + level * 4, fontFamily: 'monospace' }}>group {level + 1}</span>)}
  </div>;
}

function DepthStrip({ text, highlight = null, best = null }) {
  return <DepthBars text={text} index={highlight} best={best} />;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (id.startsWith('trace-')) {
    if (!run) return null;
    const phase = id.slice('trace-'.length);
    const frames = run.frames.filter(frame => frame.phase === phase);
    const last = frames.at(-1);
    return <>
      <DepthStrip text={run.input} highlight={last?.snapshot?.index ?? null} best={last?.snapshot?.best ?? null} />
      {last
        ? <>
          <OpenGroups depth={last.snapshot.depth} />
          <p role="status">Depth {last.snapshot.depth} · best {last.snapshot.best}</p>
        </>
        : <p>This phase has no frame for the current input.</p>}
    </>;
  }
  if (id === 'input-output') return <>
    <p>Expression text is read as one string. The result is the deepest nesting.</p>
    {run && <p><code>{run.input}</code></p>}
  </>;
  if (id === 'expected-answer') return run
    ? <><DepthStrip text={run.input} best={run.result} /><p>The answer for this input is <strong>{run.result}</strong>.</p></>
    : null;
  if (id === 'req-characters') return <div className="guided-learning__pieces">
    {[...'(1+2)*3'].map((ch, i) => <Chip key={i} label={ch} tone={/[()]/.test(ch) ? 'depth' : 'ignored'} />)}
  </div>;
  if (id === 'req-balanced') return run
    ? <><p>Final depth: <strong>{run.frames.at(-1).snapshot.depth}</strong></p></>
    : null;
  if (id === 'req-peak-not-final') return run
    ? <p role="status">Final depth {run.frames.at(-1).snapshot.depth}, peak {run.frames.at(-1).snapshot.best}.</p>
    : null;
  if (EDGE_EXAMPLES[id]) return <DepthStrip text={EDGE_EXAMPLES[id]} />;
  if (id === 'chosen-depth-counter') return <p>One scan, two integers, no stored markers.</p>;
  return null;
}
