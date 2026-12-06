// Scenes for the guided story. Chair pictures are drawn from the same trace frames the walkthrough shows.
import { EDGE_CASES, edgeInput, edgeExamples } from './learningSteps';
import { buildTrace } from './algorithm';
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

// A row of chair boxes 0..max. Occupied chairs show their friend; free chairs are dashed. The chair just taken is highlighted.
function ChairBoard({ occupied = {}, chosen = null, extra = 1 }) {
  const used = Object.keys(occupied).map(Number);
  const top = Math.max(-1, ...used, chosen ?? -1) + extra;
  const boxes = Array.from({ length: top + 1 }, (_, chair) => chair);
  return <div aria-label="Chairs" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {boxes.map(chair => {
      const friend = occupied[chair];
      const taken = chair === chosen;
      const seated = friend !== undefined;
      return <div key={chair} aria-label={`chair ${chair} ${seated ? `friend ${friend}` : 'free'}`} style={{
        width: 70, minHeight: 56, textAlign: 'center', fontFamily: 'monospace', padding: 4, borderRadius: 6,
        border: seated ? '2px solid var(--primary)' : '1px dashed var(--border)',
        background: taken ? 'var(--primary)' : seated ? 'var(--surface2)' : 'var(--surface)',
        color: taken ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>
        <div><strong>{chair}</strong></div>
        <div>{seated ? `friend ${friend}` : 'free'}</div>
      </div>;
    })}
  </div>;
}

// Replay frame: the event, then the chair board after it.
function ReplayFrame({ step }) {
  const ev = step.event;
  const what = ev.kind === 1 ? `arrival of friend ${ev.friend}` : `departure of friend ${ev.friend}`;
  return <div style={{ display: 'grid', gap: 8 }}>
    <p><strong>{step.message}</strong></p>
    <p><small>Time {ev.time}: {what}. {ev.kind === 0 ? 'Its chair goes back to the free pool.' : 'The smallest free chair is taken.'}</small></p>
    <ChairBoard occupied={step.occupied} chosen={step.chosen} />
  </div>;
}

// Final chair state of an edge example, up to the target's arrival.
function EdgeBoard({ edge }) {
  const run = buildTrace(edgeInput(edge));
  const last = run.frames.filter(frame => frame.phase === 'replay').at(-1);
  return <ChairBoard occupied={last?.occupied ?? {}} chosen={run.result} />;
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
    <EdgeBoard edge={edge} />
    <output aria-label="Answer for this example">{`Target friend sits on chair ${edge.answer}.`}</output>
  </>;
  if (id === 'release-rule') {
    const releases = run.frames.filter(frame => frame.phase === 'replay' && frame.event.kind === 0);
    const step = releases[0];
    return <>
      <p>{beat?.narration}</p>
      <FriendTable input={edgeExamples.allOccupied} />
      {step && <ReplayFrame step={step} />}
    </>;
  }
  if (beat?.step?.event) return <ReplayFrame step={beat.step} />;
  return <p>{beat?.narration}</p>;
}
