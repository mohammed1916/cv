// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeExamples, totalsOf } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { padding: '3px 8px', border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontFamily: 'monospace' };

// A small table of entry rows, with the resulting totals beneath it.
function RowsAndTotals({ rows, label = 'Entries' }) {
  const totals = totalsOf(rows);
  return <div style={{ display: 'grid', gap: 10 }}>
    <table aria-label={label} style={{ borderCollapse: 'collapse', justifySelf: 'center' }}>
      <thead><tr>{['emp_id', 'event_day', 'in_time', 'out_time'].map(h => <th key={h} style={cell}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>
        <td style={cell}>{r.emp_id}</td><td style={cell}>{r.event_day}</td><td style={cell}>{r.in_time}</td><td style={cell}>{r.out_time}</td>
      </tr>)}</tbody>
    </table>
    {rows.length > 0 && <table aria-label="Totals" style={{ borderCollapse: 'collapse', justifySelf: 'center' }}>
      <thead><tr>{['event_day', 'emp_id', 'total_time'].map(h => <th key={h} style={cell}>{h}</th>)}</tr></thead>
      <tbody>{totals.map(t => <tr key={`${t.day}|${t.emp_id}`}>
        <td style={cell}>{t.day}</td><td style={cell}>{t.emp_id}</td><td style={cell}>{t.total_time}</td>
      </tr>)}</tbody>
    </table>}
  </div>;
}

// The trace beat: the input table with the entry being read highlighted, and one running total per employee-day group.
// The highlighted group is the one the current entry adds to. The frame's snapshot supplies the totals.
function StepState({ step, rows = [] }) {
  const totals = step.snapshot?.totals ?? [];
  const current = step.snapshot?.current;
  const at = typeof step.index === 'number' ? step.index : -1;
  const hot = { ...cell, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 };
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {rows.length > 0 && <table aria-label="Entries being read" style={{ borderCollapse: 'collapse' }}>
      <thead><tr>{['emp_id', 'event_day', 'in_time', 'out_time'].map(h => <th key={h} style={cell}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>
        {[r.emp_id, r.event_day, r.in_time, r.out_time].map((v, j) => <td key={j} style={i === at ? hot : cell}>{v}</td>)}
      </tr>)}</tbody>
    </table>}
    <table aria-label="Running totals" style={{ borderCollapse: 'collapse' }}>
      <thead><tr>{['event_day', 'emp_id', 'running total'].map(h => <th key={h} style={cell}>{h}</th>)}</tr></thead>
      <tbody>{totals.length ? totals.map(t => {
        const [day, emp] = t.key.split('|');
        const style = t.key === current ? hot : cell;
        return <tr key={t.key}><td style={style}>{day}</td><td style={style}>{emp}</td><td style={style}>{t.total}</td></tr>;
      }) : <tr><td colSpan={3} style={cell}><em>no groups yet</em></td></tr>}</tbody>
    </table>
  </div>;
}

const EDGE_ROWS = {
  'edge-adjacent-boundary': edgeExamples.adjacent,
  'edge-one-minute': edgeExamples.oneMinute,
  'edge-same-employee-two-days': edgeExamples.sameEmployeeTwoDays,
  'edge-two-employees-one-day': edgeExamples.twoEmployeesOneDay,
  'edge-unordered-rows': edgeExamples.unordered,
  'edge-gap-between-visits': edgeExamples.unordered,
  'edge-full-day': edgeExamples.fullDay,
  'edge-no-records': [],
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <RowsAndTotals rows={run.input} label="Input entries" />;
  if (id === 'expected-answer') return <output aria-label="Expected answer">
    {run.result.length ? run.result.map(r => `${r.day} · employee ${r.emp_id} · ${r.total_time} min`).join(' | ') : 'No rows'}
  </output>;
  if (EDGE_ROWS[id]) {
    const rows = EDGE_ROWS[id];
    return rows.length ? <RowsAndTotals rows={rows} label="Example entries" /> : <p role="note">Empty table: no group, so the output is empty.</p>;
  }
  if (beat?.step) return <StepState step={beat.step} rows={run?.input ?? []} />;
  return null;
}
