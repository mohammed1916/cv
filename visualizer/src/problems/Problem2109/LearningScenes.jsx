// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const gapChip = { ...chip, background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' };

// The letters of s, with a marker wherever a space is inserted before an index.
function Strip({ s, spaces, from = -1, to = -1 }) {
  const cells = [];
  for (let i = 0; i < s.length; i++) {
    if (spaces.includes(i)) cells.push(<span key={`gap${i}`} aria-label={`space before index ${i}`} style={gapChip}>␣</span>);
    cells.push(<span key={i} style={from >= 0 && i >= from && i <= to ? { ...chip, background: 'var(--primary)' } : chip}>{s[i]}</span>);
  }
  return <div style={row} aria-label="String with inserted spaces">{cells}</div>;
}

function Example({ example }) {
  const { s, spaces } = example;
  const { result } = buildTrace({ s, spaces });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Strip s={s} spaces={spaces} />
    <small>indices {spaces.join(', ')}</small>
    <output aria-label="Answer for this example">{`"${result}"`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the parts built so far after this operation.
function StepState({ step, run }) {
  const { l, r, built, message } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Strip s={run.input.s} spaces={run.input.spaces} from={l} to={r} />
    <p><strong>{message}</strong></p>
    <output aria-label="Built so far">{`"${built}"`}</output>
  </div>;
}

const EXAMPLE_IDS = ['edge-single-letter', 'edge-leading-space', 'edge-last-letter', 'edge-adjacent-spaces', 'edge-every-position', 'edge-one-gap'];
const EXAMPLE_KEYS = { 'edge-single-letter': 'single', 'edge-leading-space': 'leading', 'edge-last-letter': 'lastLetter', 'edge-adjacent-spaces': 'adjacent', 'edge-every-position': 'everyPosition', 'edge-one-gap': 'oneGap' };

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output' && run) return <>
    <p>Input: the string and the indices. Output: the string with one space before each index.</p>
    <Example example={run.input} />
  </>;
  if (id === 'expected-answer' && run) return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`"${run.result}"`}</output>
  </>;
  if (id === 'space-rule') return <>
    <p>Each listed index places one space before the letter at that index.</p>
    <Example example={edgeExamples.oneGap} />
  </>;
  if (EXAMPLE_IDS.includes(id)) return <>
    <p>{beat?.narration}</p>
    <Example example={edgeExamples[EXAMPLE_KEYS[id]]} />
  </>;
  if (beat?.step && run) return <StepState step={beat.step} run={run} />;
  return <p role="note">{beat?.narration}</p>;
}
