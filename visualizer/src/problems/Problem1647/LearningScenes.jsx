// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { freqsOf, getLearningSteps } from './learningSteps';

export { getLearningSteps };

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>;

function CountChips({ run, highlight }) {
  const freqs = freqsOf(run);
  return <div className="guided-learning__pieces" aria-label="Letter counts">
    {freqs.map((count, i) => <Chip key={i} label={`letter ${i + 1}: ${count}`} tone={highlight === i ? 'current' : undefined} />)}
  </div>;
}

function KeptValues({ step }) {
  const kept = step?.snapshot?.kept ?? [];
  return <p>Kept values: {kept.length ? kept.join(', ') : 'none yet'}</p>;
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  const step = beat?.step;
  const phaseScene = ['count-sort', 'try-value', 'lower-or-keep', 'total-deletions'].includes(id);

  if (!run) return null;
  if (id === 'input-output') return <>
    <p>Input: s = a string of lowercase letters. Output: the number of deletions.</p>
    <CountChips run={run} />
  </>;
  if (id === 'expected-answer') return <>
    <CountChips run={run} />
    <p role="status">Answer: {run.result} deletion{run.result === 1 ? '' : 's'}.</p>
  </>;
  if (phaseScene) return <>
    <CountChips run={run} highlight={step?.snapshot?.index ?? undefined} />
    {step && <p role="status">{step.message}</p>}
    <KeptValues step={step} />
  </>;
  if (id === 'edge-already-unique' || id === 'edge-all-singletons' || id === 'edge-one-letter') return <>
    <CountChips run={run} />
    <p>Deletions: <strong>{run.result}</strong></p>
  </>;
  return <p>{beat?.narration ?? ''}</p>;
}
