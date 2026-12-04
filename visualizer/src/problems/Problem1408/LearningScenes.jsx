// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, containedWords } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function WordRow({ words, highlight = [] }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {words.map((word, k) => <span key={`${word}-${k}`} style={{ ...chip, fontWeight: highlight.includes(word) ? 700 : 400 }}>{word}</span>)}
  </div>;
}

function Answer({ words }) {
  return <output aria-label="Answer for this example">{words.length ? `Answer: ${words.map(w => `"${w}"`).join(', ')}` : 'Answer: empty list'}</output>;
}

// Edge-case scene body: the example list and the answer the solver gives for it.
function Edge({ example, highlight }) {
  const answer = containedWords(example.words);
  return <>
    <WordRow words={example.words} highlight={highlight} />
    <Answer words={answer} />
  </>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { answer = [], i, j } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {i !== null && i !== undefined && j !== null && j !== undefined && <small>word index {i} checked against word index {j}</small>}
    <output aria-label="Answer so far">{answer.length ? `Answer so far: ${answer.map(w => `"${w}"`).join(', ')}` : 'Answer so far: empty'}</output>
  </div>;
}

const COST = [
  ['Pairwise built-in check', 'O(n² · L)', 'Short code, one loop per pair'],
  ['Letter-by-letter scan', 'O(n² · L²)', 'Simple idea, but more steps per pair'],
  ['Set of substrings', 'O(n · L²) build', 'Faster to query, but extra memory and more code'],
];

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 10 distinct lowercase words. Output: the words that sit inside a different word of the array.</p>
    <WordRow words={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <Answer words={run.result} />
  </>;
  if (id === 'substring-rule') return <>
    <p>A word qualifies when it appears anywhere inside a different word.</p>
    <WordRow words={['ash', 'flash']} highlight={['ash']} />
  </>;
  if (id === 'distinct-rule') return <>
    <p>A word is never compared with itself. Only different entries are checked against each other.</p>
    <WordRow words={['tea', 'steam']} highlight={['tea']} />
  </>;
  if (id === 'edge-no-match') return <Edge example={edgeExamples.noMatch} />;
  if (id === 'edge-lone-word') return <Edge example={edgeExamples.lone} />;
  if (id === 'edge-several-lengths') return <Edge example={edgeExamples.lengths} />;
  if (id === 'edge-equal-length') return <Edge example={edgeExamples.equalLength} />;
  if (id === 'edge-one-container') return <Edge example={edgeExamples.oneContainer} highlight={['an']} />;
  if (id === 'edge-positions') return <Edge example={edgeExamples.positions} />;
  if (id === 'edge-max-length') return <Edge example={edgeExamples.maxLength} />;
  if (id === 'pair-check' || id === 'stop-early' || id === 'why-direction') {
    const first = run.frames.find(f => f.phase === 'compare');
    return <>
      <WordRow words={run.input} />
      <p role="status">{first ? first.message : 'No pair is tested for a single word.'}</p>
    </>;
  }
  if (id === 'pairwise' || id === 'manual-scan' || id === 'substring-set' || id === 'chosen-strategy') return <table aria-label="Approach costs" style={{ borderCollapse: 'collapse', color: 'var(--text)' }}>
    <thead><tr><th style={chip}>Approach</th><th style={chip}>Cost</th><th style={chip}>Trade-off</th></tr></thead>
    <tbody>{COST.map(([name, cost, note]) => <tr key={name}><td style={chip}>{name}</td><td style={chip}>{cost}</td><td style={chip}>{note}</td></tr>)}</tbody>
  </table>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p role="status">{beat.narration}</p>;
  return null;
}
