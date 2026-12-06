// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes draw from the trace beat.
import { edgeExamples, ratioKey, pairCount } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_FOR = {
  'input-output': edgeExamples.sameRatio,
  'expected-answer': edgeExamples.sameRatio,
  'ratio-meaning': edgeExamples.sameRatio,
  'reduce-key': edgeExamples.sameRatio,
  'count-as-you-go': edgeExamples.identical,
  'pairwise-cross': edgeExamples.sameRatio,
  'sorted-runs': edgeExamples.reciprocal,
  'float-ratio': edgeExamples.sameRatio,
  'chosen-strategy': edgeExamples.reciprocal,
  'edge-single': edgeExamples.single,
  'edge-identical': edgeExamples.identical,
  'edge-reciprocal': edgeExamples.reciprocal,
  'edge-same-ratio': edgeExamples.sameRatio,
  'edge-squares': edgeExamples.squares,
  'edge-large-gcd': edgeExamples.largeGcd,
  'edge-order': edgeExamples.identical,
  'edge-no-match': edgeExamples.reciprocal,
};

// Each rectangle with its reduced ratio key, and the pair count for this input.
function RatioRows({ rects }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {rects.map(([w, h], i) => <span key={i} style={chip}>[{w}, {h}] → {ratioKey(w, h)}</span>)}
    </div>
    <output aria-label="Pairs for this example">{`${pairCount(rects)} pair(s)`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the rectangles seen so far, the current one, and the earlier partners it pairs with.
function StepState({ step }) {
  const { rects = [], index = -1, groups = [], pairs = 0, key = null } = step.snapshot ?? {};
  const isPair = step.phase === 'pair';
  const cell = i => {
    const current = i === index;
    const partner = isPair && i < index && key !== null && ratioKey(...rects[i]) === key;
    return {
      minWidth: 84, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px', borderRadius: 8,
      border: current ? '2px solid var(--primary)' : partner ? '2px dashed var(--primary)' : '1px solid var(--border)',
      background: current ? 'var(--primary)' : partner ? 'var(--primary-glow)' : 'var(--surface)',
      color: current ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: current ? 700 : 400,
    };
  };
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Rectangles seen so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {rects.slice(0, Math.max(index + 1, 0)).map(([w, h], i) => <div key={i} style={cell(i)}>
        <div>[{w}, {h}]</div>
        <small>{ratioKey(w, h)}</small>
      </div>)}
    </div>
    {isPair && <small>Dashed rectangles are earlier partners with ratio {key}.</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Map of ratio counts">
      {groups.length ? groups.map(([k, c]) => <span key={k} style={chip}>{k} → {c}</span>) : <em>empty map</em>}
    </div>
    <output aria-label="Running total">{`Pairs so far: ${pairs}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of [width, height] rectangles. Output: how many pairs have equal width-to-height ratios.</p>
    <RatioRows rects={EXAMPLE_FOR[id]} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the example below, the answer is the number of matching pairs.</p>
    <RatioRows rects={EXAMPLE_FOR[id]} />
  </>;
  if (id.startsWith('edge-')) return <>
    <p>Example for this case:</p>
    <RatioRows rects={EXAMPLE_FOR[id]} />
  </>;
  if (EXAMPLE_FOR[id]) return <RatioRows rects={EXAMPLE_FOR[id]} />;
  return null;
}
