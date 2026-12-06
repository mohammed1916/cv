// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm';
import { edgeExampleFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const box = { minWidth: 40, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', color: 'var(--text)' };

// The input cells with a pointer under the value being read. Cells already read are dimmed.
function InputCells({ values, index = null }) {
  return <div role="img" aria-label="Input values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((v, i) => {
      const current = i === index;
      const read = index !== null && i < index;
      return <div key={i} style={{ textAlign: 'center' }}>
        <div style={{ ...box, opacity: read ? 0.5 : 1, fontWeight: current ? 700 : 400, border: current ? '2px solid var(--primary)' : box.border }}>{v}</div>
        <small style={{ fontFamily: 'monospace' }}>{current ? '^ read' : `i=${i}`}</small>
      </div>;
    })}
  </div>;
}

// The stack as k slots, filled from the bottom. The top filled slot is marked.
function StackSlots({ stack, k }) {
  const slots = Array.from({ length: k }, (_, i) => stack[i])
  return <div aria-label="Stack" style={{ margin: '8px 0' }}>
    <div style={{ fontSize: 12 }}>Stack ({stack.length} of {k}), bottom at the bottom</div>
    <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4, width: 90, marginTop: 4 }}>
      {slots.map((v, i) => <div key={i} style={{
        ...box, minWidth: 0, width: '100%', height: 28, lineHeight: '16px', padding: '4px 0',
        borderStyle: v === undefined ? 'dashed' : 'solid', background: v === undefined ? 'transparent' : 'var(--surface2)',
        fontWeight: i === stack.length - 1 ? 700 : 400,
      }}>{v === undefined ? '' : v}{i === stack.length - 1 ? ' (top)' : ''}</div>)}
    </div>
  </div>;
}

// The room check: values still in play (stack plus unread, including this one) must reach k.
function RoomCheck({ stack, n, index, k }) {
  const inPlay = stack.length + (n - index);
  return <p aria-label="Room check">Room check: stack {stack.length} + unread from here {n - index} = {inPlay}, need k = {k}. {inPlay - 1 >= k ? 'Enough room, so a pop is allowed.' : 'Not enough room, so nothing can be popped.'}</p>;
}

export default function LearningScenes({ scene, run, beat }) {
  const edge = edgeExampleFor(scene.id);
  if (edge) {
    const last = buildTrace({ values: edge.values, k: edge.k }).frames.at(-1);
    return <>
      <InputCells values={edge.values} />
      <StackSlots stack={last.snapshot.stack} k={edge.k} />
      <p>k = {edge.k}. Answer: [{edge.answer.join(', ')}].</p>
    </>;
  }
  if (beat?.step) {
    const { snapshot, message, phase } = beat.step;
    const n = run.input.values.length;
    const index = snapshot.index ?? null;
    const showRoom = index !== null && (phase === 'pop' || phase === 'push');
    return <>
      <InputCells values={run.input.values} index={index} />
      <p role="status">{message}</p>
      <StackSlots stack={snapshot.stack} k={snapshot.k} />
      {showRoom && <RoomCheck stack={snapshot.stack} n={n} index={index} k={snapshot.k} />}
    </>;
  }
  return <>
    <InputCells values={run.input.values} />
    <p>k = {run.input.k}.</p>
  </>;
}
