// Scenes for the guided story. Every picture is drawn from the same board the walkthrough uses.
import { edgeInput, edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps };

const cell = { width: 26, height: 26, textAlign: 'center', border: '1px solid var(--border)', fontWeight: 700, background: 'var(--surface2)', color: 'var(--text)' };

// A small board with the move cell highlighted and optional ray cells shaded.
function MiniBoard({ board, move, ray = [], closes = false }) {
  const rayKeys = new Set(ray.map(([r, c]) => `${r},${c}`));
  return <table aria-label="Board" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <tbody>{board.map((row, r) => <tr key={r}>{[...row].map((ch, c) => {
      const isMove = move && r === move.rMove && c === move.cMove;
      const onRay = rayKeys.has(`${r},${c}`);
      const background = isMove ? 'color-mix(in srgb, var(--primary) 30%, var(--surface2))'
        : onRay ? (closes ? 'color-mix(in srgb, var(--success) 25%, var(--surface2))' : 'color-mix(in srgb, var(--primary) 12%, var(--surface2))')
        : cell.background;
      return <td key={c} style={{ ...cell, background }}>{ch === '.' ? '' : ch}</td>;
    })}</tr>)}</tbody>
  </table>;
}

const sampleBoard = edgeExamples.singleFlank;

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The move cell and your colour are the only inputs that decide the answer. The board is shown for the current run.</p>
    {run && <MiniBoard board={run.input.board} move={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current run, the answer is:</p>
    <output aria-label="Expected answer">{run?.result ? 'Legal' : 'Not legal'}</output>
  </>;
  if (id === 'flank-rule') return <MiniBoard board={sampleBoard.board} move={sampleBoard} />;
  if (edgeInput(id)) {
    const input = edgeInput(id);
    return <MiniBoard board={input.board} move={input} />;
  }
  if (id === 'rays' || id === 'done') {
    if (!run || !beat?.step) return null;
    const { step } = beat;
    return <>
      <MiniBoard board={run.input.board} move={run.input} ray={step.ray} closes={step.closes} />
      {step.result !== null && <output aria-label="Legal">Legal: {step.result ? 'yes' : 'no'}</output>}
    </>;
  }
  return null;
}
