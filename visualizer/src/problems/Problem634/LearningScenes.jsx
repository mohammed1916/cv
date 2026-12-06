// Scenes for the guided story. Every picture is drawn from the real trace frames in algorithm.js.
import { buildTrace } from './algorithm';

const cell = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)', display: 'inline-grid', justifyItems: 'center', minWidth: 44 };

// Cell looks: focus is the cell being written, related is a cell the rule reads, plain is everything else.
const tone = {
  focus: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, borderColor: 'var(--primary)' },
  related: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed', borderColor: 'var(--primary)' },
  plain: {},
};

// The table D(0) .. D(k) as indexed cells. roles maps a column to focus, related or plain.
function DerangementRow({ row, roles = {}, label = 'D table' }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {row.map((value, k) => <span key={k} style={{ ...cell, ...tone[roles[k] ?? 'plain'] }}>
      <small>D({k})</small>
      <strong>{value}</strong>
    </span>)}
  </div>;
}

// The rule written out for one cell, using the numbers stored in the table.
function RuleLine({ frame }) {
  const i = frame.index;
  const row = frame.row;
  return <output aria-label="Recurrence for this cell">
    {`D(${i}) = (${i} − 1) × (D(${i - 1}) + D(${i - 2})) = (${i - 1}) × (${row[i - 1]} + ${row[i - 2]}) = ${row[i]}`}
  </output>;
}

// Cells that the current frame reads or writes.
function rolesFor(frame) {
  const roles = {};
  if (frame.phase === 'fill') {
    roles[frame.index] = 'focus';
    roles[frame.index - 1] = 'related';
    roles[frame.index - 2] = 'related';
  } else {
    roles[frame.index] = 'focus';
  }
  return roles;
}

// Narration written for each phase of the trace. Each sentence describes the operation shown in the frame.
function narrationFor(frame, n) {
  const i = frame.index;
  if (frame.phase === 'start') return `Begin with the two known values: D(0) = 1 and D(1) = 0. Every later cell is built from the two cells before it, so the table only has to grow to position ${n}.`;
  if (frame.phase === 'fill') return `Fill position ${i}. Take ${i - 1} as the number of positions to pair, add the two stored neighbours D(${i - 1}) and D(${i - 2}), and multiply. The result is ${frame.row[i]}.`;
  return `The scan stops at position ${n}. The table holds every value up to that point, so D(${n}) = ${frame.result} is the answer.`;
}

// Titles for each beat, written for the reader rather than for the code.
function titleFor(frame) {
  if (frame.phase === 'start') return 'Known starting values';
  if (frame.phase === 'fill') return `Cell ${frame.index}`;
  return 'Read the answer';
}

// Beats for the guided story. scene.id selects which part of the trace the scene shows.
// Returns [] for unknown scene ids so the journey falls back to the stage description.
export function getLearningSteps({ scene, run }) {
  if (!scene) return [];
  const phaseOf = { 'known-start': 'start', 'fill-cells': 'fill', 'read-answer': 'done' }[scene.id];
  if (!phaseOf) return [];
  if (!run?.frames) return [];
  return run.frames
    .filter(frame => frame.phase === phaseOf)
    .map(frame => ({ title: titleFor(frame), narration: narrationFor(frame, run.input), frame }));
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene?.id;
  const n = run?.input ?? 4;
  const frames = run?.frames ?? [];

  if (id === 'known-start') {
    const start = frames.find(frame => frame.phase === 'start') ?? buildTrace(1).frames[0];
    return <>
      <p>{narrationFor(start, n)}</p>
      <DerangementRow row={start.row} roles={{ 0: 'focus', 1: 'focus' }} label="Starting values" />
    </>;
  }

  if (id === 'fill-cells') {
    if (beat?.frame) {
      const frame = beat.frame;
      return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
        <p><strong>{beat.title}</strong></p>
        <p>{beat.narration}</p>
        <DerangementRow row={frame.row} roles={rolesFor(frame)} label="Table after this cell" />
        <RuleLine frame={frame} />
      </div>;
    }
    const last = frames.filter(frame => frame.phase === 'fill').at(-1);
    return last
      ? <DerangementRow row={last.row} roles={rolesFor(last)} label="Table after the last fill" />
      : <p>No cell is filled for this input, because the base cases already answer it.</p>;
  }

  if (id === 'read-answer') {
    const done = frames.find(frame => frame.phase === 'done');
    if (!done) return <p>The answer is read directly from the base cases.</p>;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p>{narrationFor(done, n)}</p>
      <DerangementRow row={done.row} roles={{ [done.index]: 'focus' }} label="Table with the answer" />
      <output aria-label="Expected answer">{`D(${done.index}) = ${done.result}`}</output>
    </div>;
  }

  return null;
}
