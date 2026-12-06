// Scenes for the guided story. Every picture is drawn from the same input or trace the walkthrough uses.
import { buildTrace } from './algorithm';
import { edgeCases } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Parent pointers as chips: "room 3 waits for room 0".
function ParentList({ prevRoom, label }) {
  return <div style={row} aria-label={label}>
    {prevRoom.map((parent, room) => <span key={room} style={chip}>{room} ← {parent < 0 ? 'start' : parent}</span>)}
  </div>;
}

// Rooms that sit in the subtree of `root`: walk each room's parent chain and see whether it reaches root.
function subtreeOf(map, root) {
  if (root === null || root < 0) return new Set()
  const parent = new Map(map.map(({ room, prereq }) => [room, prereq]))
  const inside = new Set()
  for (const { room } of map) {
    let v = room, guard = 0
    while (v >= 0 && guard <= map.length) {
      if (v === root) { inside.add(room); break }
      v = parent.get(v)
      guard++
    }
  }
  return inside
}

// Trace beat for the implementation scenes: the tree state after this operation.
// Rooms in the current subtree are highlighted; the size chips and the running answer come from the frame.
function StepState({ step }) {
  const inside = subtreeOf(step.map, step.room)
  const isDivide = step.factor !== null
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Rooms and subtree sizes">
      {step.map.map(({ room, prereq }) => {
        const hot = room === step.room
        const member = inside.has(room)
        return <span key={room} style={{
          ...chip, minWidth: 70, textAlign: 'center',
          fontWeight: hot ? 700 : 400,
          background: hot ? 'var(--primary)' : member ? 'color-mix(in srgb, var(--primary) 22%, var(--surface2))' : 'var(--surface2)',
          color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>
          room {room} ({prereq < 0 ? 'root' : `after ${prereq}`}) size {step.size[room]}
        </span>
      })}
    </div>
    {!isDivide && step.room !== null && step.room >= 0 && <small>
      Highlighted rooms are room {step.room} and the {inside.size - 1} room(s) that wait for it.
    </small>}
    {isDivide && <div aria-label="Division step" style={row}>
      <span style={chip}>start from {step.map.length}!</span>
      <span style={chip}>divide by subtree size {step.factor}</span>
    </div>}
    {step.result !== null && <output aria-label="Running answer">Running answer: {step.result}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const edge = edgeCases.find(c => c.id === id);
  if (edge) {
    const { result } = buildTrace({ prevRoom: edge.input });
    return <>
      <p>{edge.note}</p>
      <ParentList prevRoom={edge.input} label="Example parents" />
      <output aria-label="Answer for this example">{result} build order(s)</output>
    </>;
  }
  if (id === 'input-output') return <>
    <p>Input: a prevRoom array with room 0 as the root. Output: the number of build orders, modulo 1000000007.</p>
    <ParentList prevRoom={run.input.prevRoom} label="Current parents" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'chosen-formula') return <>
    <p>Divide n! by every subtree size. The current input gives this answer:</p>
    <output aria-label="Formula answer">{run.result}</output>
  </>;
  if (id === 'order') return <>
    <p>The prerequisite map for the current input:</p>
    <ParentList prevRoom={run.input.prevRoom} label="Prerequisite map" />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
