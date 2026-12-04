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

function DepthStrip({ text, highlight = null }) {
  return <div role="img" aria-label={`Depth under each character of ${text}`} className="guided-learning__pieces" style={{ fontFamily: 'monospace' }}>
    {depthStrip(text).map(({ ch, depth }, i) => <span key={i} className="guided-learning__piece" data-tone={i === highlight ? 'current' : undefined}
      style={{ outline: i === highlight ? '2px solid var(--text)' : 'none' }}>
      {ch === ' ' ? '·' : ch}<small style={{ display: 'block', color: 'var(--text-dim)' }}>{depth}</small>
    </span>)}
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (id.startsWith('trace-')) {
    if (!run) return null;
    const phase = id.slice('trace-'.length);
    const frames = run.frames.filter(frame => frame.phase === phase);
    const last = frames.at(-1);
    return <>
      <DepthStrip text={run.input} highlight={last?.snapshot?.index ?? null} />
      {last
        ? <p role="status">Depth {last.snapshot.depth} · best {last.snapshot.best}</p>
        : <p>This phase has no frame for the current input.</p>}
    </>;
  }
  if (id === 'input-output') return <>
    <p>Expression text is read as one string. The result is the deepest nesting.</p>
    {run && <p><code>{run.input}</code></p>}
  </>;
  if (id === 'expected-answer') return run
    ? <><DepthStrip text={run.input} /><p>The answer for this input is <strong>{run.result}</strong>.</p></>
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
