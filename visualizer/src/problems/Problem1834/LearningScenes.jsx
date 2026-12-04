// Scenes for the guided story. Edge and implementation scenes use the same beats that getLearningSteps returns.
import { edgeExamples, edgeScenes, expectedOrder, taskRows } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Tasks as [arrival, duration] with their original index.
function TaskList({ example }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example tasks">
    {taskRows(example).map(task => <span key={task.id} style={chip}>
      T{task.id}: arrives {task.arrival}, runs {task.duration}
    </span>)}
  </div>;
}

function Answer({ example }) {
  return <output aria-label="Answer for this example">{`Processing order: [${expectedOrder[example].join(', ')}]`}</output>;
}

// One scheduling frame: the clock, the event, the ready tasks and the selected task.
function FrameState({ step }) {
  const s = step.scheduling ?? {};
  const ready = s.ready ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>clock {s.time ?? '-'} · {s.event ?? step.phase}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Ready tasks">
      {ready.length ? ready.map(task => <span key={task.id} style={chip}>T{task.id} ({task.duration})</span>) : <em>ready set empty</em>}
    </div>
    {s.selected !== undefined && s.selected !== null && <output aria-label="Selected task">{`Selected: T${s.selected.id ?? s.selected}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Each task is [arrival time, duration]. The example uses the same three tasks as the expected answer.</p>
    <TaskList example="allTogether" />
  </>;
  if (id === 'expected-answer') return <>
    <TaskList example="allTogether" />
    <Answer example="allTogether" />
  </>;
  if (edgeScenes[id]) {
    const { example } = edgeScenes[id];
    return <>
      <TaskList example={example} />
      <Answer example={example} />
    </>;
  }
  if (['ready-set', 'clock-jump', 'no-preemption', 'alt-rescan', 'alt-heap', 'alt-permutations', 'chosen-strategy'].includes(id)) {
    return <TaskList example="noPreempt" />;
  }
  if (beat?.step) return <FrameState step={beat.step} />;
  return null;
}
