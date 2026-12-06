// Guided-learning scenes for Problem 439. Every picture is drawn from the trace frames of one run.
import { buildTrace, parseInput } from './algorithm';

// Authored sample used when the current input never reaches a scene's operation.
const SAMPLE_INPUT = 'F?1:T?2:3';

export const LEARNING_SCENES = [
  { id: 'req-meaning', title: 'What a condition selects' },
  { id: 'impl-start', title: 'Start at the right end' },
  { id: 'impl-push', title: 'Push a finished value' },
  { id: 'impl-skip-colon', title: 'Skip a colon' },
  { id: 'impl-collapse', title: 'Collapse a condition' },
  { id: 'impl-done', title: 'Read the answer' },
  { id: 'edge-nested', title: 'A false branch with a nested condition' },
];

const SCENE_TEXT = {
  'req-meaning': 'A condition has the form condition ? whenTrue : whenFalse. The condition is T or F, and each branch is a digit, T, F or another nested condition. Only the selected branch becomes the value, and the other branch is discarded.',
  'impl-start': 'Start at the right end of the expression with an empty stack. Scanning from the right means every condition finds its finished branches already waiting on the stack.',
  'impl-push': 'A digit, T or F is a finished value. Push it onto the stack so a condition further left can use it later.',
  'impl-skip-colon': 'A colon only separates the two branches, so it carries no value. The cursor moves past it and nothing is pushed.',
  'impl-collapse': 'A question mark closes a condition. Its two branch values are the top two stack entries: the top is the true branch and the entry below it is the false branch. Keep the branch the condition selects, push it back, and move past the condition character as well.',
  'impl-done': 'The cursor has passed the left end, so every condition has been collapsed. The single value left on the stack is the answer.',
  'edge-nested': 'In this sample the outer condition is F, so the false branch T?2:3 is kept whole. The 1 is pushed first, then the collapse for F discards it, which shows that a nested branch is resolved before its parent condition chooses.',
};

const PHASE_BY_SCENE = {
  'impl-start': 'init',
  'impl-push': 'push_char',
  'impl-skip-colon': 'skip_colon',
  'impl-collapse': 'process_ternary',
  'impl-done': 'complete',
};

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface)', color: 'var(--text)' },
  unread: {},
  read: { opacity: 0.45 },
  cursor: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  condition: { border: '2px solid var(--primary)', fontWeight: 700 },
  skip: { opacity: 0.5, textDecoration: 'line-through' },
};

const cellState = (index, cursor, frame) => {
  if (cursor < 0) return frame?.phase === 'complete' ? 'read' : 'unread';
  if (index === cursor) return frame.phase === 'skip_colon' ? 'skip' : 'cursor';
  if (frame.phase === 'process_ternary' && index === cursor - 1) return 'condition';
  return index > cursor ? 'read' : 'unread';
};

// The stack before this frame's operation: the frame just before it in the run.
function stackBefore(frames, frame) {
  const index = frames.indexOf(frame);
  return index > 0 ? frames[index - 1].stack : frame.stack;
}

function Strip({ expression, cursor, frame }) {
  return <div aria-label="Expression" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...expression].map((char, index) => {
      const state = cellState(index, cursor, frame);
      return <span key={index} style={{ ...CELL_STYLE.base, ...CELL_STYLE[state] }}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <span>{char}</span>
      </span>;
    })}
  </div>;
}

function Stack({ label, values }) {
  if (!values?.length) return <p><small>{label}: empty</small></p>;
  return <div aria-label={label} style={{ display: 'flex', gap: 4, alignItems: 'center', margin: '4px 0' }}>
    <span>{label} (top on right):</span>
    {values.map((value, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{value}</span>)}
  </div>;
}

export default function LearningScenes({ scene, run, beat }) {
  if (!LEARNING_SCENES.some(item => item.id === scene.id)) return <p>{scene.title}</p>;
  if (!run) return <p>No valid input.</p>;
  if (scene.id === 'req-meaning') {
    return <p>{SCENE_TEXT['req-meaning']}</p>;
  }
  const shown = beat?.sampleRun ?? run;
  const frame = beat?.frame ?? shown.frames.find(item => item.phase === PHASE_BY_SCENE[scene.id]) ?? shown.frames[0];
  const cursor = frame.at ?? -1;
  const expression = shown.input;

  let collapse = null;
  if (frame.phase === 'process_ternary') {
    const before = stackBefore(shown.frames, frame);
    const whenTrue = before[before.length - 1];
    const whenFalse = before[before.length - 2];
    const chosen = frame.stack[frame.stack.length - 1];
    collapse = { whenTrue, whenFalse, chosen, condition: frame.condition };
  }

  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    {beat?.sampleRun && <p><em>This input never reaches this operation, so the example below uses the authored input {SAMPLE_INPUT}.</em></p>}
    <Strip expression={expression} cursor={cursor} frame={frame} />
    <p>{frame.phase === 'complete' ? 'Scan finished.' : `Cursor at index ${cursor} ('${expression[cursor]}').`}</p>
    <Stack label="Stack" values={frame.stack} />
    {collapse && <>
      <Stack label="Before" values={stackBefore(shown.frames, frame)} />
      <p>Condition <output>{collapse.condition}</output>: whenTrue is <output>{collapse.whenTrue}</output> (top) and whenFalse is <output>{collapse.whenFalse}</output>. The selected value <output>{collapse.chosen}</output> stays on the stack.</p>
    </>}
    {frame.phase === 'complete' && <p>Answer: <output>{frame.stack[frame.stack.length - 1]}</output></p>}
    <p>{frame.why}</p>
  </>;
}

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const text = SCENE_TEXT[scene.id];
  if (!text) return [];
  if (scene.id === 'req-meaning') return [{ title: scene.title, narration: text }];
  const sample = buildTrace(parseInput(SAMPLE_INPUT));
  if (scene.id === 'edge-nested') {
    return sample.frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.why}`, frame, sampleRun: sample }));
  }
  const phase = PHASE_BY_SCENE[scene.id];
  const own = run.frames.filter(frame => frame.phase === phase);
  const frames = own.length ? own : sample.frames.filter(frame => frame.phase === phase);
  const sampleRun = own.length ? null : sample;
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.why}`, frame, sampleRun }));
}
