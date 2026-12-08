// Scenes for the guided story. Edge and implementation scenes use the same beats that getLearningSteps returns.
import { edgeExamples, edgeScenes, expectedOrder, taskRows, FLOW, CASES } from './learningSteps';
import { formatInput } from './flow.js';
import { teachingDefinition } from './teaching.js';
import { CaseScene } from '../../components/shared/CaseScene';
import SingleCpuScheduleView from '../../components/shared/SingleCpuScheduleView';
import IntervalView from '../../components/shared/IntervalView';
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

// Explains the words in the input: T0 is the first pair, "arrives" is when it can start, and "runs" is how long the CPU keeps it.
// The bars are the real schedule of the example, computed by the same trace the visual uses.
function TaskGuide({ example }) {
  const tasks = edgeExamples[example] ?? example;
  const busy = teachingDefinition.build({ tasks }).frames.at(-1).scheduling.busy;
  const intervals = busy.map(b => ({ start: b.start, end: b.end, label: `T${b.task} runs`, group: 'CPU', role: '' }));
  return <div style={{ display: 'grid', gap: 8, width: '100%' }}>
    <p style={{ margin: 0, fontSize: 13 }}>
      Each pair is one task, written [arrives, runs]. T0 is the first pair, T1 the second, and so on. A task <strong>arrives</strong> at its clock time and cannot start before it. Once started it <strong>runs</strong> for that many units, and the CPU does nothing else until it finishes.
    </p>
    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13 }}>
      {tasks.map(([arrival, duration], id) => <li key={id}>T{id} = [{arrival}, {duration}]: arrives at clock {arrival}, runs for {duration}.</li>)}
    </ul>
    <IntervalView title="When the CPU runs each task" intervals={intervals} note="Each bar is [start, finish). Bars never overlap because the CPU runs one task at a time." />
  </div>;
}

// The before/after cards reuse the normal-view CPU schedule, unchanged.
function CpuState({ step }) {
  const s = step.scheduling;
  const done = step.phase === 'done';
  return <SingleCpuScheduleView {...s} eventLabel={done ? 'All tasks processed' : undefined}
    selected={done ? null : s.selected} event={done ? 'Done' : s.event} />;
}

export default function LearningScenes({ scene, beat, seekBeat }) {
  const id = scene.id;
  const item = CASES.find(entry => entry.id === id);
  if (item) return <CaseScene definition={teachingDefinition} cases={CASES} item={item} flow={FLOW} formatInput={formatInput}
    renderState={step => <CpuState step={step} />} seekBeat={seekBeat} />;
  if (id === 'input-output') return <>
    <p>Each task is [arrival time, duration]. The example uses the same three tasks as the expected answer.</p>
    <TaskList example="allTogether" />
    <TaskGuide example="allTogether" />
  </>;
  if (id === 'expected-answer') return <>
    <TaskGuide example="allTogether" />
    <Answer example="allTogether" />
  </>;
  if (edgeScenes[id]) {
    const { example } = edgeScenes[id];
    return <>
      <TaskGuide example={example} />
      <Answer example={example} />
    </>;
  }
  if (['ready-set', 'clock-jump', 'no-preemption', 'alt-rescan', 'alt-heap', 'alt-permutations', 'chosen-strategy'].includes(id)) {
    return <TaskList example="noPreempt" />;
  }
  if (beat?.step) return <FrameState step={beat.step} />;
  return null;
}
