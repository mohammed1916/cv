// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from trace frames.
import { buildTrace } from './algorithm.js';
import { exampleFor, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The current word letter by letter. The letter that hits the broken set is marked, and the scan stops there.
function LetterScan({ letters, hitAt, broken }) {
  if (!letters?.length) return null;
  return <div aria-label="Letters scanned" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'flex', gap: 4 }}>
      {letters.map((ch, i) => {
        const hit = i === hitAt;
        const skipped = hitAt >= 0 && i > hitAt;
        return <span key={i} style={{ ...chip, fontWeight: hit ? 700 : 400, opacity: skipped ? 0.4 : 1, background: hit ? 'var(--primary)' : 'var(--surface2)', color: hit ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{ch}</span>;
      })}
    </div>
    <small>{hitAt >= 0 ? `${letters[hitAt]} is in the broken set, so the scan stops` : 'no letter is in the broken set, so every letter is checked'}</small>
    {broken && <small>broken set: {broken.length ? broken.join(' ') : 'none'}</small>}
  </div>;
}

function WordRow({ verdicts }) {
  return <ul aria-label="Words checked" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {verdicts.map((v, i) => <li key={i} style={chip}>{v.word}: {v.ok ? 'typable' : `blocked by ${v.bad}`}</li>)}
  </ul>;
}

// A fixed example with its verdicts and answer, used by the edge-case and problem scenes.
function ExampleView({ example }) {
  const trace = buildTrace(example);
  const verdicts = trace.frames.at(-2).verdicts;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>text "{example.text}" · broken {example.broken || 'none'}</small>
    <WordRow verdicts={verdicts} />
    <output aria-label="Answer for this example">{`Typable words: ${trace.result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the verdict and counter after this word or the final return.
function StepState({ step }) {
  const verdicts = step.verdicts ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <LetterScan letters={step.letters} hitAt={step.hitAt} broken={step.broken} />
    <WordRow verdicts={verdicts} />
    <output aria-label="Typable so far">{`Typable so far: ${step.typable}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: JSON with text (words separated by single spaces) and broken (distinct lowercase letters). Output: how many words can be typed.</p>
    {run && <ExampleView example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `${run.result}` : ''}</output>
  </>;
  const example = exampleFor(id);
  if (example) return <>
    <p>{beat?.narration}</p>
    <ExampleView example={example} />
  </>;
  return <p>{beat?.narration ?? scene.title}</p>;
}
