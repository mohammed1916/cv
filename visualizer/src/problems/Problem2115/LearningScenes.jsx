// Scenes for the guided story. Requirement scenes show authored inputs; implementation scenes show the trace frame.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// An authored input with the answer the trace produces for it.
function ExampleAnswer({ input }) {
  const { result } = buildTrace(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {input.recipes.map((recipe, i) => <span key={recipe} style={chip}>{recipe} ← {input.ingredients[i].join(' + ')}</span>)}
    </div>
    <small>supplies: {input.supplies.join(', ')}</small>
    <output aria-label="Answer for this example">{result.length ? `Made: ${result.join(', ')}` : 'Made: nothing'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the prerequisite map after this operation.
function StepState({ step }) {
  const rows = step.rows ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.item !== null && step.item !== undefined && <small>item in stock: {step.item}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Prerequisite map">
      {rows.map(row => <span key={row.recipe} style={chip}>{row.recipe} · left {row.left} · {row.status}</span>)}
    </div>
    <small>made so far: {step.made.join(', ') || 'none'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output' && run) return <>
    <p>Input: recipes, one ingredient list per recipe, and supplies. Output: every recipe that can be made.</p>
    <ExampleAnswer input={run.input} />
  </>;
  if (id === 'expected-answer' && run) return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result.length ? run.result.join(', ') : 'no recipe'}</output>
  </>;
  if (id === 'rule-ingredients') return <ExampleAnswer input={edgeExamples.single} />;
  if (edgeScenes[id]) return <ExampleAnswer input={edgeExamples[edgeScenes[id]]} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
