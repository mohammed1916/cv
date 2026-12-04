// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeAnswers, edgeScenes, pairSorted } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)' };

// Sorted pairs for one input: each rank shows its student, its seat and the moves for that pair.
function PairTable({ seats, students }) {
  const { rows, total } = pairSorted(seats, students);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <table aria-label="Sorted pairs" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th style={cell}>rank</th><th style={cell}>student</th><th style={cell}>seat</th><th style={cell}>moves</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.rank}>
        <td style={cell}>{row.rank}</td><td style={cell}>{row.student}</td><td style={cell}>{row.seat}</td><td style={cell}>{row.moves}</td>
      </tr>)}</tbody>
    </table>
    <output aria-label="Total moves">{`Total moves: ${total}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the running total after this operation.
function StepState({ step }) {
  const { moves = 0, index = -1 } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {index >= 0 && <small>rank {index}</small>}
    <output aria-label="Running total">{`Running total: ${moves}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Seats: {run.input.seats.join(', ')}. Students: {run.input.students.join(', ')}.</p>
    <PairTable seats={run.input.seats} students={run.input.students} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'matching-rule') return <>
    <p>One possible plan for the current input, pairing ranks after sorting:</p>
    <PairTable seats={run.input.seats} students={run.input.students} />
  </>;
  if (edgeScenes[id]) {
    const example = edgeExamples[edgeScenes[id]];
    return <>
      <p>Example input: seats {example.seats.join(', ')}, students {example.students.join(', ')}.</p>
      <PairTable seats={example.seats} students={example.students} />
      <p role="note">{`Expected answer: ${edgeAnswers[edgeScenes[id]]}`}</p>
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration}</p>;
}
