// Scenes for the guided story. Edge cases show their authored example; implementation scenes show the trace beat.
import { edgeExamples, getLearningSteps as getSteps } from './learningSteps';
export { getSteps as getLearningSteps };

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_KEYS = {
  'edge-duplicates': 'duplicates', 'edge-too-long': 'tooLong', 'edge-whole-word': 'wholeWord', 'edge-repeated': 'repeated',
  'edge-subsequence': 'subsequence', 'edge-single-letter': 'singleLetter', 'edge-no-match': 'subsequence',
};

function EdgeExample({ example }) {
  const { patterns, word } = edgeExamples[example];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {patterns.map((p, i) => <span key={i} style={chip}>{p}</span>)}
    </div>
    <small>word: <code>{word}</code></small>
  </div>;
}

function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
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
