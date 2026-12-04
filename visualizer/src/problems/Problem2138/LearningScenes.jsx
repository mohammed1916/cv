// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Shows the groups of an input as chips, with the answer line underneath.
function GroupRow({ input }) {
  const groups = buildTrace(input).result;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Groups for this example">
      {groups.map((group, index) => <span key={index} style={chip}>{group}</span>)}
    </div>
    <output aria-label="Groups for this example result">{`${groups.length} group${groups.length === 1 ? '' : 's'} of length ${input.k}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the groups after this operation.
function StepState({ step }) {
  const groups = step.groups ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>{step.l >= 0 ? `characters ${step.l} to ${step.r} of the string` : 'all groups are built'}</small>
    <div style={row} aria-label="Groups so far">
      {groups.length ? groups.map((group, index) => <span key={index} style={chip}>{group}</span>) : <em>no groups yet</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a string s of 1 to 40 lowercase letters, a group size k from 1 to 40, and a lowercase fill letter. Output: the list of k-length groups in order.</p>
    {run && <GroupRow input={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{JSON.stringify(run.result)}</output>}
  </>;
  if (id === 'group-rule') return <>
    <p>Groups are consecutive blocks of k characters. Each group starts where the previous one ends.</p>
    {run && <GroupRow input={run.input} />}
  </>;
  if (id.startsWith('edge-')) {
    const example = {
      'edge-exact-division': 'exact', 'edge-group-size-one': 'groupOne', 'edge-group-wider-than-string': 'wider',
      'edge-last-group-padded': 'lastShort', 'edge-single-letter': 'wider', 'edge-repeated-letters': 'repeated',
      'edge-fill-letter-in-input': 'lastShort', 'edge-whole-string-one-group': 'whole',
    }[id];
    return <>
      <p>Example: the same rule applied to one authored input.</p>
      {example && <GroupRow input={edgeExamples[example]} />}
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'pad-group') return <p role="status">{beat?.narration ?? 'This step does not run for this input.'}</p>;
  if (id === 'chosen-strategy') return <>
    <p>The chosen strategy reads the string once, in blocks of k.</p>
    {run && <GroupRow input={run.input} />}
  </>;
  return <p>{beat?.narration ?? scene.title}</p>;
}
