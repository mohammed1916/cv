// Scenes for the guided story. Edge cases show their authored example; implementation scenes show the trace beat.
import { edgeExamples, getLearningSteps as getSteps } from './learningSteps';
export { getSteps as getLearningSteps };

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_KEYS = {
  'edge-duplicates': 'duplicates', 'edge-too-long': 'tooLong', 'edge-whole-word': 'wholeWord', 'edge-repeated': 'repeated',
  'edge-subsequence': 'subsequence', 'edge-single-letter': 'singleLetter', 'edge-no-match': 'subsequence',
};

// The word as cells. Cells from `from` for `length` letters are highlighted: that is the matched window.
function WordCells({ word, from = -1, length = 0 }) {
  return <div aria-label="Word cells" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center', margin: '4px 0' }}>
    {[...word].map((letter, i) => {
      const inside = from >= 0 && i >= from && i < from + length;
      return <span key={i} style={{
        minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: inside ? 700 : 400,
        background: inside ? 'var(--primary)' : 'var(--surface)', color: inside ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{letter}</span>;
    })}
  </div>;
}

// One row per pattern: the pattern cells, and where its window sits in the word (or that it has none).
function PatternWindows({ patterns, word }) {
  return <ul aria-label="Pattern windows" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8, width: '100%' }}>
    {patterns.map((pattern, i) => {
      const at = word.indexOf(pattern);
      const hit = at >= 0;
      return <li key={i} style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
        <small>pattern <code>{pattern}</code>: {hit ? `window at position ${at}` : 'no window in the word'}</small>
        <WordCells word={word} from={at} length={hit ? pattern.length : 0} />
      </li>;
    })}
  </ul>;
}

function EdgeExample({ example }) {
  const { patterns, word } = edgeExamples[example];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {patterns.map((p, i) => <span key={i} style={chip}>{p}</span>)}
    </div>
    <PatternWindows patterns={patterns} word={word} />
  </div>;
}

function StepState({ step }) {
  const current = step.checks[step.checks.length - 1];
  const hasWindow = step.phase === 'check' && current?.hit;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'check' && current && <small>checking <code>{current.pattern}</code> against the word</small>}
    <WordCells word={step.word} from={hasWindow ? step.at : -1} length={hasWindow ? step.length : 0} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Checks so far">
      {step.checks.map((check, i) => <span key={i} style={chip}>{check.pattern}: {check.hit ? 'found' : 'not found'}</span>)}
    </div>
    <output aria-label="Found count">{`Found: ${step.found}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a list of patterns and one word, given as JSON. Output: a count.</p>
    {run && <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
        {run.input.patterns.map((p, i) => <span key={i} style={chip}>{p}</span>)}
      </div>
      <small>word: <code>{run.input.word}</code></small>
    </div>}
  </>;
  if (EDGE_KEYS[id]) return <EdgeExample example={EDGE_KEYS[id]} />;
  if (id === 'edge-input-limits') return <p role="note">Limits: 1 to 8 patterns, each 1 to 10 lowercase letters; word 1 to 30 lowercase letters.</p>;
  return null;
}
