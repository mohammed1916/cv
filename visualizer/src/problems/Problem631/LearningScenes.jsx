// Scenes for the guided story. Every picture is drawn from the trace frames of the run.
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives';

const PHASES = ['start', 'set', 'sum', 'get', 'done'];
const TITLES = { start: 'Blank sheet', set: 'Set value', sum: 'Sum formula', get: 'Read cell', done: 'Complete' };

// Trace frames carry [row, column] pairs; the table component expects objects.
const toCell = pair => (pair ? { row: pair[0], column: pair[1] } : null);
const toCells = pairs => (pairs ?? []).map(toCell);

// Spreadsheet name for a [row, column] pair in this run, such as A1 or B2.
function nameOf(run, pair) {
  return `${run?.columnLabels?.[pair[1]] ?? pair[1]}${run?.rowLabels?.[pair[0]] ?? pair[0] + 1}`;
}

// One beat per trace frame that belongs to the scene. Unknown scene ids show every frame.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return [];
  const frames = PHASES.includes(scene?.id) ? run.frames.filter(frame => frame.phase === scene.id) : run.frames;
  return frames.map(frame => ({ title: scene?.title ?? TITLES[frame.phase] ?? frame.phase, narration: narrate(frame, run), frame }));
}

// Narration written for this project from the frame's own numbers.
function narrate(frame, run) {
  const op = frame.op ? `Operation ${frame.op} of ${run.input?.ops?.length ?? '?'}. ` : '';
  if (frame.phase === 'start') return `${op}The sheet has ${run.rowLabels.length} rows and ${run.columnLabels.length} columns, and every cell reads 0.`;
  if (frame.phase === 'set') return `${op}${nameOf(run, frame.cell)} now holds ${frame.grid[frame.cell[0]][frame.cell[1]]} as a plain number, and any formula that was there is gone.`;
  if (frame.phase === 'sum') return `${op}${nameOf(run, frame.cell)} keeps links to ${frame.refs.map(pair => nameOf(run, pair)).join(', ')}. Its value right now is ${frame.value}.`;
  if (frame.phase === 'get') return `${op}Reading ${nameOf(run, frame.cell)} follows its links, so the answer is ${frame.value}.`;
  return `All ${run.result.length} results are collected in the order the operations asked for: ${run.result.map(v => v ?? '-').join(', ')}.`;
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.find(item => item.phase === scene?.id);
  if (!run || !frame) return <p>This step does not run for the current input.</p>;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{beat?.narration ?? narrate(frame, run)}</p>
    <DPTable title="Sheet values" values={frame.grid} activeCell={toCell(frame.cell)} relatedCells={toCells(frame.refs)} rowLabels={run.rowLabels} columnLabels={run.columnLabels} />
    <output aria-label="Value">{frame.value === null ? 'No value returned by this operation' : `Value: ${frame.value}`}</output>
  </div>;
}
