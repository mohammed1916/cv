// Scenes for the guided story. Every picture is drawn from the trace frames of the run.
import IndexedSequence from '../../components/shared/IndexedSequence';
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives';

const PHASES = ['base', 'mismatch', 'match', 'done'];
const TITLES = { base: 'Single letters', mismatch: 'Ends differ', match: 'Ends agree', done: 'Whole string' };

// Cells the current formula reads, computed from the frame's own indexes.
function readCells(frame) {
  const { row: i, column: j } = frame;
  const cells = [];
  if (frame.phase === 'mismatch') {
    cells.push({ row: i + 1, column: j }, { row: i, column: j - 1 });
    if (i + 1 <= j - 1) cells.push({ row: i + 1, column: j - 1 });
  } else if (frame.phase === 'match') {
    if (i + 1 <= j - 1) cells.push({ row: i + 1, column: j - 1 });
    if (frame.l != null && frame.r != null && frame.l + 1 <= frame.r - 1) cells.push({ row: frame.l + 1, column: frame.r - 1 });
  }
  return cells;
}

const cellValue = (frame, row, column) => (row <= column ? frame.table[row][column] : 0);

// One beat per trace frame that belongs to the scene. Unknown scene ids show every frame.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return [];
  const frames = PHASES.includes(scene?.id) ? run.frames.filter(frame => frame.phase === scene.id) : run.frames;
  return frames.map(frame => ({ title: scene?.title ?? TITLES[frame.phase] ?? frame.phase, narration: narrate(frame, run), frame }));
}

// Narration written for this project from the frame's own numbers.
function narrate(frame, run) {
  const s = run.input;
  const i = frame.row, j = frame.column;
  if (frame.phase === 'base') return `Each of the ${s.length} letters, read alone, is a palindrome, so every diagonal cell starts at 1. Longer windows are filled from these.`;
  if (frame.phase === 'done') return `Every window length has been filled, so the top-right cell covers all of "${s}". It holds ${frame.result} distinct palindromic subsequences.`;
  const inner = i + 1 <= j - 1 ? cellValue(frame, i + 1, j - 1) : 0;
  const value = frame.table[i][j];
  if (frame.phase === 'mismatch') {
    const a = cellValue(frame, i + 1, j), b = cellValue(frame, i, j - 1);
    return `Window ${i}..${j}: '${s[i]}' and '${s[j]}' cannot both be outer letters of one palindrome. Drop the left end (${a}) or the right end (${b}); the middle (${inner}) was counted by both, so ${a} + ${b} - ${inner} = ${value}.`;
  }
  const base = `Window ${i}..${j} starts and ends with '${s[i]}'. Every palindrome in the middle (${inner}) appears once as-is and once wrapped in '${s[i]}', giving 2 x ${inner}.`;
  if (frame.l == null || frame.r == null || frame.l > frame.r) return `${base} No '${s[i]}' sits inside, so "${s[i]}" and "${s[i]}${s[i]}" are both new: + 2 = ${value}.`;
  if (frame.l === frame.r) return `${base} One '${s[i]}' sits inside at ${frame.l}, so "${s[i]}" was already counted and only "${s[i]}${s[i]}" is new: + 1 = ${value}.`;
  const twice = frame.l + 1 <= frame.r - 1 ? cellValue(frame, frame.l + 1, frame.r - 1) : 0;
  return `${base} Inner '${s[i]}' letters sit at ${frame.l} and ${frame.r}, so anything wrapped by that pair (${twice}) is already counted: 2 x ${inner} - ${twice} = ${value}.`;
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.find(item => item.phase === scene?.id);
  if (!run || !frame) return <p>This step does not run for the current input.</p>;
  const labels = run.input.split('').map((c, k) => `${k}${c}`);
  const role = k => (frame.phase === 'base' ? '' : k === frame.row ? 'i' : k === frame.column ? 'j' : k === frame.l ? 'l' : k === frame.r ? 'r' : '');
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{beat?.narration ?? narrate(frame, run)}</p>
    <IndexedSequence label="String s with window ends and inner matches" length={run.input.length} valueAt={k => run.input[k]} active={-1} roleAt={role} />
    <DPTable title="Distinct palindromes in s[i..j]" values={frame.table} rowLabels={labels} columnLabels={labels}
      activeCell={frame.phase === 'base' ? null : { row: frame.row, column: frame.column }} relatedCells={readCells(frame)} />
    <output aria-label="Count">{frame.phase === 'done' ? `Count: ${frame.result}` : frame.phase === 'base' ? 'Diagonal set to 1' : `dp[${frame.row}][${frame.column}] = ${frame.table[frame.row][frame.column]}`}</output>
  </div>;
}
