// Scenes for the guided story. Each picture is drawn from the same run the walkthrough uses: request timelines per user, with the 24-hour window shaded.
import { edgeExamples, exampleRun } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cell = { padding: '2px 6px', border: '1px solid var(--border)', fontFamily: 'monospace' };
const WIDTH = 360;
const DAY = 86400;

// Which authored example each non-trace scene displays.
const EXAMPLE_FOR = {
  'input-output': 'mixed',
  'expected-answer': 'mixed',
  'req-window-rule': 'exactDay',
  'req-same-user': 'oneSecondOver',
  'req-action-ignored': 'exactDay',
  'edge-exact-day': 'exactDay',
  'edge-one-second-over': 'oneSecondOver',
  'edge-no-requests': 'noRequests',
  'req-distinct-output': 'mixed',
  'req-sorted-output': 'mixed',
};

// One lane per user. Each request is a dot on a shared time axis (seconds from the earliest request).
// Kept pairs get a shaded band; a pair that is more than a day apart is drawn as a dashed line with no band.
function Timeline({ points, gaps = [], label }) {
  if (!points?.length) return <em>no requests</em>;
  const max = Math.max(...points.map(p => p.seconds), DAY);
  const x = s => (s / max) * (WIDTH - 20) + 10;
  const users = [...new Set(points.map(p => p.user))].sort((a, b) => a - b);
  return <figure aria-label={label} style={{ margin: 0 }}>
    {users.map(user => <div key={user} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '6px 0' }}>
      <span style={{ ...cell, minWidth: 56 }}>user {user}</span>
      <svg width={WIDTH} height={28} role="img" aria-label={`Requests of user ${user}`}>
        <line x1={10} x2={WIDTH - 10} y1={14} y2={14} stroke="var(--border)" />
        {gaps.filter(g => g.user === user).map((g, i) => <g key={i}>
          {g.kept
            ? <rect x={x(g.start)} y={8} width={Math.max(2, x(g.end) - x(g.start))} height={12} fill="var(--success)" opacity={0.35} />
            : <line x1={x(g.start)} x2={x(g.end)} y1={14} y2={14} stroke="var(--danger, #c00)" strokeDasharray="3 3" />}
        </g>)}
        {points.filter(p => p.user === user).map((p, i) => <circle key={i} cx={x(p.seconds)} cy={14} r={5} fill="var(--primary)" />)}
      </svg>
    </div>)}
    <figcaption>Dots are requests. A green band joins two requests of one user at most 24 hours apart; a dashed line joins two that are further apart.</figcaption>
  </figure>;
}

// Position each same-user gap at the real times of its two requests.
function placeGaps(frame, run) {
  const toSeconds = t => Date.parse(t.replace(' ', 'T') + 'Z') / 1000;
  const base = Math.min(...run.frames[0].rows.map(r => toSeconds(r[1])));
  return (frame.gaps ?? []).map(g => {
    const start = toSeconds(g.first) - base;
    return { user: g.user, start, end: start + g.seconds, kept: g.kept };
  });
}

function RowsTable({ rows }) {
  return <table aria-label="Example requests" style={{ borderCollapse: 'collapse' }}>
    <tbody>{rows.map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} style={cell}>{String(v)}</td>)}</tr>)}</tbody>
  </table>;
}

function Answer({ rows }) {
  const { result } = exampleRun(rows);
  return <output aria-label="Answer for this example">{result.length ? `Qualifying users: ${result.join(', ')}` : 'No user qualifies'}</output>;
}

// Trace beat: the frame's own picture and table, with its message.
function StepDetail({ step, run }) {
  const drawn = step.phase === 'source'
    ? <Timeline points={step.points} label="Request timeline" />
    : step.phase === 'join' && run
      ? <Timeline points={run.frames[0].points} gaps={placeGaps(step, run)} label="Pairs on the timeline" />
      : null;
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>{step.message}</p>
    {drawn}
    <table aria-label={`Rows for ${step.phase}`} style={{ borderCollapse: 'collapse' }}>
      <thead><tr>{step.cols.map(c => <th key={c} style={cell}>{c}</th>)}</tr></thead>
      <tbody>
        {step.rows.length === 0 && <tr><td colSpan={step.cols.length}><em>no rows</em></td></tr>}
        {step.rows.map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} style={cell}>{String(v)}</td>)}</tr>)}
      </tbody>
    </table>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step) return <StepDetail step={beat.step} run={run} />;
  if (scene.id === 'chosen-strategy') return <p>The chosen method is the self join. The rest of the page keeps the same trace.</p>;
  const key = EXAMPLE_FOR[scene.id];
  if (!key) return null;
  const example = exampleRun(edgeExamples[key]);
  const first = example.frames[0];
  const join = example.frames[1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
    <RowsTable rows={edgeExamples[key]} />
    <Timeline points={first.points} gaps={placeGaps(join, example)} label="Example timeline" />
    <Answer rows={edgeExamples[key]} />
  </div>;
}
