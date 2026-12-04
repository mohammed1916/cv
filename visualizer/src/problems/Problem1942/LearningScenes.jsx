// Scenes for the guided story. Implementation scenes draw from the same trace frame the walkthrough shows.
import { EDGE_CASES, edgeInput, edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The friends of one input as a small table, with the target highlighted.
function FriendTable({ input }) {
  return <table aria-label="Friends">
    <thead><tr><th>Friend</th><th>Arrives</th><th>Leaves</th></tr></thead>
    <tbody>{input.times.map(([arrive, leave], friend) => <tr key={friend} style={friend === input.targetFriend ? { fontWeight: 700 } : undefined}>
      <td>{friend}{friend === input.targetFriend ? ' (target)' : ''}</td><td>{arrive}</td><td>{leave}</td>
    </tr>)}</tbody>
  </table>;
}

// Chair occupancy after one frame: which friend holds each chair.
function ChairState({ step }) {
  const chairs = Object.entries(step.occupied).map(([chair, friend]) => [Number(chair), friend]).sort((a, b) => a[0] - b[0]);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Chairs in use" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {chairs.length ? chairs.map(([chair, friend]) => <span key={chair} style={chip}>chair {chair} · friend {friend}</span>) : <em>every chair is free</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: 2 to 8 [arrival, leaving] pairs and a target friend index. Output: the chair number of that friend.</p>
    <FriendTable input={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the target friend sits on:</p>
    <output aria-label="Expected answer">{`chair ${run.result}`}</output>
  </>;
  const edge = EDGE_CASES.find(item => item.id === id);
  if (edge) return <>
    <p>{edge.text}</p>
    <FriendTable input={edgeInput(edge)} />
    <output aria-label="Answer for this example">{`Target friend sits on chair ${edge.answer}.`}</output>
  </>;
  if (id === 'release-rule') return <>
    <p>{beat?.narration}</p>
    <FriendTable input={edgeExamples.allOccupied} />
  </>;
  if (beat?.step) return <ChairState step={beat.step} />;
  return <p>{beat?.narration}</p>;
}
