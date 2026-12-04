// Scenes for the guided story. Requirement scenes show an authored example; implementation scenes draw from the trace beat.
import { edgeExamples, letterGaps } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// One example: each letter's counts in s and t, its gap, and the resulting answer.
function GapRows({ example }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {letterGaps(example).map(row => <span key={row.letter} style={chip}>{row.letter}: {row.inS} vs {row.inT}, gap {row.gap}</span>)}
    </div>
    <output aria-label="Answer for this example">{`s = ${example.s}, t = ${example.t}: ${result} steps`}</output>
  </div>;
}

// Implementation beat: the letter counts after this operation, and the running total.
function StepState({ step }) {
  const letters = Array.from({ length: 26 }, (_, i) => i).filter(i => step.cs[i] > 0 || step.ct[i] > 0);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Letter counts for s and t" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {letters.map(i => <span key={i} style={chip}>{String.fromCharCode(97 + i)}: {step.cs[i]} in s, {step.ct[i]} in t</span>)}
    </div>
    <small>Running total: {step.steps}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a JSON object such as {'{"s":"abc","t":"cab"}'}. Output: one number.</p>
    {run?.input && <code>{JSON.stringify(run.input)}</code>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `${run.result} steps` : 'Enter an input to see the answer.'}</output>
  </>;
  if (id === 'rule-gap') return <>
    <p>Each letter contributes the absolute difference of its two counts. Example:</p>
    <GapRows example={edgeExamples.subset} />
  </>;
  if (id === 'edge-anagram') return <GapRows example={edgeExamples.anagram} />;
  if (id === 'edge-disjoint') return <GapRows example={edgeExamples.disjoint} />;
  if (id === 'edge-single-letter') return <GapRows example={edgeExamples.single} />;
  if (id === 'edge-subset') return <GapRows example={edgeExamples.subset} />;
  if (id === 'edge-repeat-deficit') return <GapRows example={edgeExamples.repeat} />;
  if (id === 'edge-length-limit') return <GapRows example={edgeExamples.longest} />;
  if (id === 'edge-unused-letters') return <GapRows example={edgeExamples.disjoint} />;
  if (id === 'edge-empty') return <p role="note">An empty string is rejected by the input check, so no count or answer is produced.</p>;
  return <p>{beat?.narration}</p>;
}
