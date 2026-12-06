// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { freqsOf, getLearningSteps } from './learningSteps';

export { getLearningSteps };

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>;

// Bars: one per letter, height equals its frequency. The current letter is highlighted,
// and a marker shows the value the loop is trying (target) when a step has one.
function FrequencyBars({ run, step }) {
  const freqs = freqsOf(run);
  const index = step?.snapshot?.index ?? null;
  const target = step?.snapshot?.target ?? null;
  const max = Math.max(1, ...freqs);
  return <div className="guided-learning__pieces" aria-label="Letter counts as bars" style={{ alignItems: 'flex-end', gap: 6 }}>
    {freqs.map((count, i) => {
      const current = index === i;
      return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontSize: 12 }}>
        {current && target !== null && <span>target {target}</span>}
        <div title={`letter ${i + 1}: ${count}`} style={{
          width: 22, height: 10 + (count / max) * 90, borderRadius: 4,
          background: current ? 'currentColor' : 'rgba(127,127,127,0.35)',
        }} />
        <span>{count}</span>
      </div>;
    })}
  </div>;
}

// Kept values as a number line of taken positive frequencies.
function KeptValues({ step }) {
  const kept = step?.snapshot?.kept ?? [];
  const target = step?.snapshot?.target ?? null;
  if (!kept.length) return <p>Kept values: none yet</p>;
  return <p>Kept values: {[...kept].sort((a, b) => a - b).map(v => (
    <span key={v} className="guided-learning__piece" data-tone={v === target ? 'current' : undefined}>{v}</span>
  ))}</p>;
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  const step = beat?.step;
  const phaseScene = ['count-sort', 'try-value', 'lower-or-keep', 'total-deletions'].includes(id);

  if (!run) return null;
  if (id === 'input-output') return <>
    <p>Input: s = a string of lowercase letters. Output: the number of deletions.</p>
    <FrequencyBars run={run} />
  </>;
  if (id === 'expected-answer') return <>
    <FrequencyBars run={run} />
    <p role="status">Answer: {run.result} deletion{run.result === 1 ? '' : 's'}.</p>
  </>;
  if (phaseScene) return <>
    <FrequencyBars run={run} step={step} />
    {step && <p role="status">{step.message}</p>}
    <KeptValues step={step} />
    {step?.snapshot && <p>Deletions so far: <strong>{step.snapshot.deletions}</strong></p>}
  </>;
  if (id === 'edge-already-unique' || id === 'edge-all-singletons' || id === 'edge-one-letter') return <>
    <FrequencyBars run={run} />
    <p>Deletions: <strong>{run.result}</strong></p>
  </>;
  return <p>{beat?.narration ?? ''}</p>;
}
