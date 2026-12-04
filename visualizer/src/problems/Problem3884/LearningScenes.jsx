import IndexedSequence from '../../components/shared/IndexedSequence';

// Scenes for the guided story. Each picture is drawn from the same run the walkthrough uses.

const TEXT = {
  'input-output': 'A lowercase string goes in. The answer is the smallest index i whose character equals the character at its mirror position n - 1 - i, or -1 when no such index exists.',
  'mirror-view': 'Each index has a mirror: index i pairs with index n - 1 - i. The first pair is 0 with the last index, the next is 1 with the second-to-last, and so on. The pairs meet in the middle.',
  'first-match': 'Walk the pairs from the outside in. The first pair whose characters are equal gives the answer, so later matches never replace it.',
  'no-match': 'Every pair differs, so no index works and the answer is -1.',
  'scan-from-left': 'Start at index 0 and move right. Each step asks one question: does this character equal its mirror?',
  'mirror-pairs': 'Each comparison checks one mirror pair. Checking the pairs in order finds the smallest matching index first.',
  'all-pairs': 'Comparing every pair of indexes also works, but it checks many pairs that the left-to-right scan never needs.',
  'mirror-scan': 'One left-to-right pass with mirror positions checks each index once, and stops at the first match.',
  'chosen-strategy': 'Use the single mirror scan. It is O(n) time and O(1) extra space.',
  'length-setup': 'Measure the string once, so every mirror position n - 1 - i can be computed directly.',
  'scan-pairs': 'Each step compares s[i] with its mirror. A match returns i immediately.',
  'return-answer': 'When the loop finishes without a match, return -1.',
  'similar-problems': 'Problem 680 (Valid Palindrome II) uses the same idea: two pointers move inward from both ends, and the cells already checked are shaded. Here the mirror index n - 1 - i plays the role of the right pointer.',
};

// Similar problems in this repo and the picture each one uses.
const SIMILAR = [
  { number: 680, title: 'Valid Palindrome II', ui: 'Indexed cells with l and r pointers; checked outer cells are shaded.' },
];

// One row per mirror pair: left index, right index, both characters, and whether they match.
// `answer` marks the pair that gives the result.
function MirrorPairs({ s, answer = null, upTo = null }) {
  const n = s.length;
  const pairs = [];
  for (let i = 0; i < n - 1 - i; i++) {
    if (upTo !== null && i > upTo) break;
    pairs.push([i, n - 1 - i]);
  }
  return <div className="transform">
    {pairs.map(([a, b]) => {
      const match = s[a] === s[b];
      return <div className="transform__row" key={a} data-answer={a === answer}>
        <div className="transform__pair">
          <span>index {a}</span>
          <div className="transform__line"><b className={a === answer ? 'is-changed' : undefined}>{s[a]}</b></div>
          <span>↔</span>
          <div className="transform__line"><b className={a === answer ? 'is-changed' : undefined}>{s[b]}</b></div>
          <span>index {b}</span>
          <small>{match ? 'match' : 'differs'}</small>
        </div>
      </div>;
    })}
  </div>;
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  const { s } = run.input;
  const step = beat?.step ?? run.frames.at(-1);
  const answer = run.result >= 0 ? run.result : null;
  if (id === 'mirror-view') {
    return <>
      <p>{TEXT[id]}</p>
      <MirrorPairs s={s} />
    </>;
  }
  if (id === 'first-match') {
    return <>
      <p>{TEXT[id]}</p>
      <MirrorPairs s={s} answer={answer} upTo={answer ?? null} />
      <output aria-label="Answer">Answer: {run.result}</output>
    </>;
  }
  if (id === 'no-match') {
    return <>
      <p>{TEXT[id]}</p>
      <MirrorPairs s={s} />
      <output aria-label="Answer">Answer: {run.result}</output>
    </>;
  }
  if (id === 'similar-problems') {
    return <>
      <p>{TEXT[id]}</p>
      <ul>{SIMILAR.map(item => <li key={item.number}><strong>{item.number}. {item.title}</strong> · {item.ui}</li>)}</ul>
    </>;
  }
  if (id === 'mirror-pairs' || id === 'scan-pairs') {
    // Left pointer at i, right pointer at its mirror n - 1 - i; cells already passed on either side are shaded.
    return <>
      <IndexedSequence label="Characters" length={s.length} valueAt={i => s[i]} active={step.index}
        roleAt={i => (i === step.index ? 'l' : i === step.mirror ? 'r' : (step.index >= 0 && (i < step.index || i > step.mirror)) ? 'settled' : '')} />
      <p>{TEXT[id]}</p>
      <output aria-label="Comparison">{step.index < 0 ? 'Ready' : `Index ${step.index} vs mirror ${step.mirror ?? '-'}`}</output>
    </>;
  }
  if (id === 'input-output' || id === 'return-answer') {
    return <>
      <IndexedSequence label="Characters" length={s.length} valueAt={i => s[i]} active={answer ?? -1} />
      <p>{TEXT[id]}</p>
      <output aria-label="Answer">Answer: {run.result}</output>
    </>;
  }
  return <p>{TEXT[id] ?? scene.title}</p>;
}

// Narration comes from the same trace frames that drive the walkthrough.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const kind = { 'scan-pairs': ['check', 'found'], 'length-setup': ['start'], 'return-answer': ['done'] }[scene.id];
  if (kind) {
    const steps = run.frames.filter(f => kind.includes(f.phase));
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${TEXT[scene.id]} ${step.message}`, step }));
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
