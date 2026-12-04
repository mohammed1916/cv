// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js';

export { getLearningSteps };

function ArrayStrip({ run, snapshot }) {
  const { left = null, right = null } = snapshot ?? {};
  const inBlock = i => left !== null && right !== null && left <= right && i >= left && i <= right;
  return <div className="guided-learning__pieces" aria-label="Array values">
    {run.input.nums.map((value, i) => <span key={i} className="guided-learning__piece" data-tone={inBlock(i) ? 'g1' : undefined}>
      {value}<small> #{i}</small>
    </span>)}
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
