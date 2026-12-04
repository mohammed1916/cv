// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps';

export { getLearningSteps };

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>;

function ArrayStrip({ run, highlight = () => null }) {
  return <div className="guided-learning__pieces" aria-label="Array">
    {run.input.arr.map((value, i) => <Chip key={i} label={`${i}: ${value}`} tone={highlight(i) ?? undefined} />)}
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const beats = getLearningSteps({ scene, run });
  const { m, k } = run.input;
  const blockNote = <p>Pattern length m = {m}, repeated k = {k} times.</p>;

  if (id === 'input-output') return <><p>The array, with m and k as given.</p><ArrayStrip run={run} />{blockNote}<p role="status">{run.result ? 'Answer: true.' : 'Answer: false.'}</p></>;
  if (id === 'expected-answer') return <><p>{beats[0].narration}</p><p role="status">{run.result ? 'Yes, a block repeats.' : 'No block repeats k times.'}</p></>;
  if (id === 'chosen-approach' || id === 'shift-by-m' || id === 'run-of-matches' || id === 'overlap-counts' || id === 'try-every-start' || id === 'compare-blocks-directly' || id === 'count-block-copies') return <>
    <p>{beats[0].narration}</p>
  </>;
  if (['start', 'compare', 'found', 'done'].includes(id)) return <>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {run.frames.length > 0 && <ArrayStrip run={run} />}
  </>;
  // Requirement scenes: show the line-up the scene is about, then its narration.
  return <>
    <p>{beats[0].narration}</p>
    <ArrayStrip run={run} />
    {blockNote}
  </>;
}
