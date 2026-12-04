// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeExpectations } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { width: 28, height: 28, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)' };

// The board as a grid. Highlighted cells belong to the run being tested.
function Board({ board, highlight = [], ok = null }) {
  return <table aria-label="Crossword board" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <tbody>{board.map((row, r) => <tr key={r}>{[...row].map((ch, c) => {
      const hit = highlight.some(([y, x]) => y === r && x === c);
      return <td key={c} style={{ ...cell, background: hit ? (ok ? 'var(--primary-glow)' : 'var(--surface2)') : 'transparent' }}>
        {ch === '#' ? '■' : ch === ' ' ? '' : ch}
      </td>;
    })}</tr>)}</tbody>
  </table>;
}

// One authored example: the board, the word, and the answer the trace produces for it.
function ExampleCase({ example }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Board board={example.board} />
    <small>Word: <code>{example.word}</code></small>
    <output aria-label="Answer for this example">{result ? 'The word fits → true' : 'The word does not fit → false'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the board and the run under test after this operation.
function TraceStep({ step }) {
  const { board, run, ok } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {board && <Board board={board} highlight={run ?? []} ok={ok} />}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with a board and a word. Output: true or false.</p>
    <Board board={run.input.board} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'slot-rule') return <>
    <p>A slot must have exactly the word length. Here the word fits the whole row:</p>
    <ExampleCase example={edgeExamples.fullLine} />
  </>;
  if (edgeExpectations[id]) return <ExampleCase example={edgeExamples[edgeExpectations[id].key]} />;
  if (id === 'edge-one-letter') return <p role="note">{beat?.narration}</p>;
  if (id === 'edge-invalid-input') return <p role="note">{beat?.narration}</p>;
  if (beat?.step) return <TraceStep step={beat.step} />;
  return <p>{beat?.narration ?? ''}</p>;
}
