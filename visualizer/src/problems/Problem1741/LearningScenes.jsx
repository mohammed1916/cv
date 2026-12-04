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

// The trace beat: the entry being read or summed, and the totals so far.
function StepState({ step }) {
  const totals = step.snapshot?.totals ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ul aria-label="Totals so far" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {totals.length ? totals.map(t => { const [day, emp] = t.key.split('|'); return <li key={t.key} style={cell}>{`employee ${emp} on ${day}: ${t.total}`}</li>; }) : <em>no groups yet</em>}
    </ul>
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
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
