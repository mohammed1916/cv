// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, phases } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_EXAMPLE = {
  'edge-two-letters': edgeExamples.twoLetters,
  'edge-repeat-pair': edgeExamples.repeatPair,
  'edge-all-equal': edgeExamples.allEqual,
  'edge-non-contiguous': edgeExamples.nonContiguous,
  'edge-disjoint': edgeExamples.disjoint,
  'edge-distinct': edgeExamples.distinct,
};

// Longest palindromic subsequence length, computed with the same interval table as the code.
export function longestPalindromeLength(t) {
  const n = t.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      dp[i][j] = t[i] === t[j] ? dp[i + 1][j - 1] + 2 : Math.max(dp[i + 1][j], dp[i][j - 1]);
    }
  }
  return n ? dp[0][n - 1] : 0;
}

// Each input position with its side: A when its bit is set in the mask, B when it is not, and blank before any split.
function PositionRow({ letters, mask }) {
  const sideOf = i => (mask === undefined || mask === null ? '' : (mask & (1 << i) ? 'A' : 'B'));
  return <div aria-label="Positions and their side" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...letters].map((letter, index) => {
      const side = sideOf(index);
      return <span key={index} style={{
        minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)',
        background: side === 'A' ? 'var(--primary-glow)' : side === 'B' ? 'var(--surface2)' : 'var(--surface)',
        color: 'var(--text)',
      }}>{letter}<small style={{ display: 'block', color: 'var(--text-muted)' }}>{side || '-'}</small></span>;
    })}
  </div>;
}

// Shows one side's letters and the palindrome length its interval table gives.
function SideMeasure({ label, text }) {
  return <p>{label} <span style={chip}>{text || 'empty'}</span> has a longest palindromic subsequence of length <output>{longestPalindromeLength(text)}</output></p>;
}

// The split that produced the best product in a run, from its last frame.
function bestSplitOf(s) {
  const frames = buildTrace(s).frames;
  return frames[frames.length - 1]?.snapshot?.bestSplit ?? null;
}

function SplitExample({ input }) {
  const split = bestSplitOf(input);
  const letters = input;
  return <section aria-label="Best split for this example">
    <PositionRow letters={letters} mask={split?.mask} />
    {split && <>
      <p>Side A <span style={chip}>{split.left}</span> · Side B <span style={chip}>{split.right}</span></p>
      <SideMeasure label="Side A" text={split.left} />
      <SideMeasure label="Side B" text={split.right} />
    </>}
  </section>;
}

export default function LearningScenes({ scene, beat }) {
  const step = beat?.step;
  if (step) {
    const { s, split, best } = step.snapshot ?? {};
    const product = split ? longestPalindromeLength(split.left) * longestPalindromeLength(split.right) : null;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p><strong>{step.message}</strong></p>
      <PositionRow letters={s ?? ''} mask={split?.mask ?? null} />
      {split && <>
        <p aria-label="Split sides">Side A <span style={chip}>{split.left}</span> · Side B <span style={chip}>{split.right}</span></p>
        <p>Product of the two side lengths: <output aria-label="Split product">{`${longestPalindromeLength(split.left)} × ${longestPalindromeLength(split.right)} = ${product}`}</output></p>
      </>}
      <output aria-label="Best product so far">{`Best product so far: ${best}`}</output>
    </div>;
  }
  // Split scene: no frame carries this phase, so the letters are shown with the best split of the run.
  if (scene.id === 'split') {
    const input = edgeExamples.nonContiguous;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p>{beat?.narration}</p>
      <PositionRow letters={input} mask={null} />
      <p>Each letter is either on side A, on side B, or on neither. The best split for this input is shown next.</p>
      <SplitExample input={input} />
    </div>;
  }
  const example = EDGE_EXAMPLE[scene.id];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{beat?.narration}</p>
    {example && <>
      <SplitExample input={example} />
      <output aria-label="Example for this edge case">{`"${example}" → ${buildTrace(example).result}`}</output>
    </>}
  </div>;
}
