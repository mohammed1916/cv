// Scenes for the guided story. Every picture is drawn from the same board the walkthrough uses.
import { edgeInput, edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps };

const cell = { width: 26, height: 26, textAlign: 'center', border: '1px solid var(--border)', fontWeight: 700, background: 'var(--surface2)', color: 'var(--text)' };

// A small board with the move cell highlighted and optional ray cells shaded.
function MiniBoard({ board, move, ray = [], closes = false, stop = null }) {
  const rayKeys = new Set(ray.map(([r, c]) => `${r},${c}`));
  const stopKey = stop ? `${stop[0]},${stop[1]}` : null;
  return <table aria-label="Board" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <tbody>{board.map((row, r) => <tr key={r}>{[...row].map((ch, c) => {
      const isMove = move && r === move.rMove && c === move.cMove;
      const onRay = rayKeys.has(`${r},${c}`);
      const isStop = stopKey === `${r},${c}`;
      const background = isMove ? 'color-mix(in srgb, var(--primary) 30%, var(--surface2))'
        : onRay ? (closes ? 'color-mix(in srgb, var(--success) 25%, var(--surface2))' : 'color-mix(in srgb, var(--primary) 12%, var(--surface2))')
        : cell.background;
      const outline = isStop ? { outline: closes ? '2px solid var(--success)' : '2px dashed var(--danger, var(--text))', outlineOffset: -2 } : {};
      return <td key={c} style={{ ...cell, background, ...outline }}>{ch === '.' ? '' : ch}</td>;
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
    // The ray's stopping cell is the cell after the last opposite cell walked (or the first neighbour when none).
    const [dr, dc] = step.dir ?? [0, 0];
    const last = step.ray.length ? step.ray[step.ray.length - 1] : [run.input.rMove, run.input.cMove];
    const stop = step.dir ? [last[0] + dr, last[1] + dc] : null;
    return <>
      <MiniBoard board={run.input.board} move={run.input} ray={step.ray} closes={step.closes} stop={stop} />
      {step.dir && <p>Direction ({dr}, {dc}): walked {step.ray.length} opposite cell(s); the outlined cell {step.closes ? 'closes the line' : 'does not close the line'}.</p>}
      {step.result !== null && <output aria-label="Legal">Legal: {step.result ? 'yes' : 'no'}</output>}
    </>;
  }
  return null;
}
