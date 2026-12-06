// Scenes for the guided story. Edge-case scenes show an authored input and its trace answer; implementation scenes show the frame state.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_SCENE_EXAMPLE = {
  'edge-only-ones': 'onlyOnes',
  'edge-squared': 'squared',
  'edge-repeated': 'repeated',
  'edge-ones-double': 'onesDouble',
  'edge-shared-prime': 'sharedPrime',
  'edge-single-value': 'composite',
};

// Shows one authored input and the answer the trace computes for it.
function ExampleAnswer({ name }) {
  const nums = edgeExamples[name];
  const { result } = buildTrace(nums);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Good subsets: ${result}`}</output>
  </div>;
}

// Same prime list as the solver, used only to draw the bit mask of the value in this frame.
const PRIME_LIST = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

// Squarefree mask of a value (the solver's primeMask), or null when a prime repeats.
function maskOf(x) {
  let mask = 0;
  for (let i = 0; i < PRIME_LIST.length; i++) {
    if (x % PRIME_LIST[i] === 0) {
      x /= PRIME_LIST[i];
      if (x % PRIME_LIST[i] === 0) return null;
      mask |= 1 << i;
    }
  }
  return mask;
}

// Ten cells, one per prime. Lit cells are the primes of this frame's value.
function PrimeBits({ mask }) {
  return <div aria-label="Prime bits" style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
    {PRIME_LIST.map((p, i) => {
      const on = (mask & (1 << i)) !== 0;
      return <span key={p} style={{ ...chip, minWidth: 28, textAlign: 'center', fontWeight: on ? 700 : 400, background: on ? 'var(--primary)' : chip.background, color: on ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{p}</span>;
    })}
  </div>;
}

// The trace state after this frame. For a value frame, each reachable set is marked as blocked (it shares a prime with the value) or joinable.
function StepState({ step }) {
  const { states = [], primes = [], value, ones } = step.snapshot ?? {};
  const label = mask => primes.filter((_, i) => mask & (1 << i)).join('·') || '1';
  const mask = value !== null && value !== undefined ? maskOf(value) : null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {value !== null && value !== undefined && <small>value {value}{mask === null ? ' (repeats a prime, so it is skipped)' : ''}</small>}
    {mask !== null && mask !== undefined && <PrimeBits mask={mask} />}
    <div aria-label="Reachable prime sets" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {states.slice(0, 24).map(([state, ways]) => {
        const blocked = mask !== null && mask !== undefined && mask !== 0 && (state & mask) !== 0;
        return <span key={state} style={{ ...chip, opacity: blocked ? 0.45 : 1 }}>{label(state)}: {ways}{blocked ? ' (shares a prime)' : ''}</span>;
      })}
    </div>
    {states.length > 24 && <small>{states.length - 24} more sets are not listed.</small>}
    <small>Ones in the input: {ones}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of 1 to 50 integers from 1 to 30. Output: the count of good subsets, modulo 1000000007.</p>
    {run?.input && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{run.input.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `${run.result}` : ''}</output>
  </>;
  if (EDGE_SCENE_EXAMPLE[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleAnswer name={EDGE_SCENE_EXAMPLE[id]} />
  </>;
  if (id === 'edge-largest-prime' || id === 'edge-input-bounds') return <p role="note">{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat) return <p>{beat.narration}</p>;
  return null;
}
