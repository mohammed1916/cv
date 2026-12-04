// Scenes for the guided story. Pictures come from the fixed edge inputs or from the same trace frames the walkthrough uses.
import { EDGE_CASES, PHASE_SCENES, runsOf } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Letters of a string, with the given index range highlighted and an optional caption under each letter.
function LetterRow({ text, highlight = () => false, caption = () => null }) {
  return <div className="guided-learning__pieces" aria-label="Letters">
    {[...text].map((letter, i) => <span key={i} className="guided-learning__piece" data-tone={highlight(i) ? 'g0' : undefined}
      style={{ fontFamily: 'monospace', opacity: highlight(i) ? 1 : 0.7 }}>
      {letter}{caption(i) && <small style={{ display: 'block' }}>{caption(i)}</small>}
    </span>)}
  </div>;
}

// One chip per run, showing its letters and length. The longest run is marked.
function RunChips({ text }) {
  const runs = runsOf(text);
  const best = Math.max(...runs.map(run => run.length));
  return <div className="guided-learning__pieces" aria-label="Runs">
    {runs.map(run => <span key={run.start} className="guided-learning__piece" data-tone={run.length === best ? 'g0' : undefined}
      style={{ fontFamily: 'monospace' }}>
      {run.letter.repeat(run.length)} <small>length {run.length}</small>
    </span>)}
  </div>;
}

function EdgeScene({ edgeKey, beat }) {
  const edge = EDGE_CASES[edgeKey];
  return <>
    <p>{beat?.narration}</p>
    <LetterRow text={edge.input} highlight={() => true} />
    <RunChips text={edge.input} />
  </>;
}

// The frame's own snapshot: which letter is being read, and the current and best runs.
function PhaseScene({ beat, run }) {
  const step = beat?.step;
  if (!step) return <p>{beat?.narration}</p>;
  const { s, index, run: runLength, best, bestStart, bestEnd } = step.snapshot;
  const inBest = i => best > 0 && i >= bestStart && i <= bestEnd;
  return <>
    <p>{beat.narration}</p>
    <LetterRow text={s} highlight={i => i === index} caption={i => (i === index ? 'now' : inBest(i) ? 'best' : null)} />
    <p style={{ color: 'var(--text)' }}>Current run: {runLength} · Best run: {best}</p>
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id.startsWith('edge-')) return <EdgeScene edgeKey={id.slice('edge-'.length)} beat={beat} />;
  if (id in PHASE_SCENES) return <PhaseScene beat={beat} run={run} />;
  if (id === 'what-is-run' && run?.input) return <>
    <p>{beat?.narration}</p>
    <RunChips text={run.input} />
  </>;
  if (id === 'input-output' && run?.input) return <>
    <p>{beat?.narration}</p>
    <LetterRow text={run.input} highlight={() => true} />
  </>;
  return <p>{beat?.narration}</p>;
}
