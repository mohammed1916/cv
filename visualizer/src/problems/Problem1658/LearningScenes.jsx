// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js';

export { getLearningSteps };

// Cells left of the block are removed from the left end, cells right of it from the right end.
// The kept block is the middle; its sum is compared with the target total minus x.
function ArrayStrip({ run, snapshot }) {
  const { left = null, right = null, window = 0, target = 0 } = snapshot ?? {};
  const hasBlock = left !== null && right !== null && left <= right;
  const inBlock = i => hasBlock && i >= left && i <= right;
  const removedLeft = i => hasBlock ? i < left : false;
  const removedRight = i => hasBlock ? i > right : false;
  const maxSum = Math.max(target, window, 1);
  return <div style={{ display: 'grid', gap: 6 }}>
    <div className="guided-learning__pieces" aria-label="Array values">
      {run.input.nums.map((value, i) => {
        const tone = inBlock(i) ? 'g1' : undefined;
        const faded = removedLeft(i) || removedRight(i);
        return <span key={i} className="guided-learning__piece" data-tone={tone} style={{ opacity: faded ? 0.35 : 1, textDecoration: faded ? 'line-through' : 'none' }}>
          {value}<small> #{i}</small>
          {hasBlock && i === left && <small> L</small>}
          {hasBlock && i === right && <small> R</small>}
        </span>;
      })}
    </div>
    <div aria-label="Block sum against target" style={{ display: 'grid', gap: 4, fontSize: 13 }}>
      <div>Kept block sum {window} of target {target}</div>
      <div style={{ height: 8, background: 'var(--surface-2, #eee)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ width: `${Math.min(100, (window / maxSum) * 100)}%`, height: '100%', background: window === target ? '#2e7d32' : window > target ? '#c62828' : '#1565c0' }} />
      </div>
    </div>
  </div>;
}

function FrameTable({ beats }) {
  return <table className="guided-table">
    <thead><tr><th>Phase</th><th>Left</th><th>Right</th><th>Block sum</th><th>Target</th><th>Best</th></tr></thead>
    <tbody>{beats.map((beat, k) => {
      const s = beat.step.snapshot;
      return <tr key={k}>
        <td>{beat.step.phase}</td><td>{s.left ?? '—'}</td><td>{s.right ?? '—'}</td><td>{s.window}</td><td>{s.target}</td><td>{s.best}</td>
      </tr>;
    })}</tbody>
  </table>;
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null;
  const beats = getLearningSteps({ scene, run });
  const frameBeats = beats.filter(beat => beat.step);
  const current = frameBeats.at(-1)?.step.snapshot;
  return <section style={{ display: 'grid', gap: 10 }}>
    {(scene.id.startsWith('input') || scene.id.startsWith('req') || scene.id.startsWith('edge') || scene.id.startsWith('impl') || scene.id === 'walkthrough') && <ArrayStrip run={run} snapshot={current} />}
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
    {frameBeats.length > 0 && <FrameTable beats={frameBeats} />}
    {scene.id === 'expected-order' && <output aria-label="Answer">{run.result === -1 ? 'Answer: -1' : `Answer: ${run.result}`}</output>}
  </section>;
}
