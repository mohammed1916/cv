// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { buildTrace } from './algorithm.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_INPUT = {
  'edge-two-rooms': 'twoRooms',
  'edge-all-return-zero': 'allReturnZero',
  'edge-self-return': 'selfReturn',
  'edge-chain-back': 'chainBack',
  'edge-last-room-zero': 'lastRoomZero',
  'edge-largest-input': 'largest',
};

// Rooms as chips: each shows its return target and the day it is first reached in the trace.
function RoomRow({ nextVisit }) {
  const { frames, result } = buildTrace(nextVisit);
  const last = frames[frames.length - 1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Rooms of this example" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nextVisit.map((target, room) => <span key={room} style={chip}>room {room} → {target}</span>)}
    </div>
    <output aria-label="Answer for this example">{`First day every room is visited: ${result}`}</output>
    {last && <small>{last.message}</small>}
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { nextVisit = [], room, dp = [], arrival = [], n } = step.snapshot ?? {};
  const hasRoom = room !== undefined && room !== null;
  // During the room phase the round trip replays rooms nextVisit[room] .. room - 1; those cells are shaded.
  const replay = step.phase === 'room' && hasRoom ? { from: nextVisit[room], to: room - 1 } : null;
  const inReplay = i => replay && i >= replay.from && i <= replay.to;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {hasRoom && <small>room {room} of {n}{replay && replay.to >= replay.from ? `, replaying rooms ${replay.from} to ${replay.to}` : ''}</small>}
    <div aria-label="Room track" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {Array.from({ length: n ?? arrival.length }, (_, i) => <span key={i} style={{
        ...chip, minWidth: 54, textAlign: 'center', fontWeight: i === room ? 700 : 400,
        borderColor: i === room ? 'var(--primary)' : 'var(--border)',
        background: inReplay(i) ? 'var(--primary)' : 'var(--surface2)',
        color: inReplay(i) ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>
        {i}{i === room ? ' ◄' : ''}<br /><small>{arrival[i] == null ? 'unvisited' : `day ${arrival[i]}`}</small>
      </span>)}
    </div>
    <div aria-label="First arrival days" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {arrival.map((day, i) => <span key={i} style={chip}>room {i}: day {day ?? '-'}{i < dp.length && i < (n ?? 0) - 1 ? ` · cost ${dp[i]}` : ''}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a nextVisit array of 2 to 12 whole numbers. Output: the first day on which every room has been visited.</p>
    {run && <RoomRow nextVisit={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (EDGE_INPUT[id]) return <>
    <RoomRow nextVisit={edgeExamples[EDGE_INPUT[id]]} />
    <p>{beat?.narration}</p>
  </>;
  if (id === 'edge-one-room' || id === 'edge-bad-return') return <p role="note">{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (run && (id === 'room' || id === 'arrive' || id === 'start' || id === 'done')) {
    return <p role="status">{`This trace has no ${id} step.`}</p>;
  }
  return <p>{beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration}</p>;
}
