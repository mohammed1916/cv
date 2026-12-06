// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
// Non-text scenes read only run.input, run.result and run.frames, or an authored input for the invalid-n scene.
import { edgeExamples, runFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';
import RemoveNthNodeScene from './RemoveNthNodeScene';

// Edge scenes show one authored input after its final trace frame, so the unlink is visible.
const EDGE_EXAMPLE = {
  'edge-head-removal': 'head',
  'edge-only-node': 'only',
  'edge-tail-removal': 'tail',
  'edge-two-nodes': 'twoNodes',
  'edge-duplicate-values': 'duplicates',
  'edge-negative-values': 'negative',
};

const TONES = {
  plain: { background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' },
  target: { background: '#fde68a', borderColor: '#d97706', color: '#0f172a' },
  pred: { background: '#bfdbfe', borderColor: '#2563eb', color: '#0f172a' },
  kept: { background: '#f0fdf4', borderColor: '#86efac', color: '#15803d' },
  dummy: { background: '#e5e7eb', borderColor: 'var(--border)', color: '#0f172a', fontStyle: 'italic', fontWeight: 500 },
  ghost: { background: 'transparent', borderColor: 'var(--text-muted)', borderStyle: 'dashed', color: 'var(--text-muted)', fontWeight: 500 },
};

const CELL = { minWidth: 40, padding: '6px 8px', textAlign: 'center', borderWidth: 1, borderStyle: 'solid', borderRadius: 6, fontWeight: 700 };
const TAG_COLOR = { fast: '#2563eb', slow: '#16a34a' };
const PILL = { padding: '3px 8px', borderRadius: 999, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', fontSize: 12, fontWeight: 700 };
const SMALL = { color: 'var(--text-muted)', fontSize: 12 };

// One row of nodes. Each node: { key, value, sub, tone, tags }.
function NodeRow({ nodes, caption }) {
  return <div style={{ display: 'grid', gap: 4 }}>
    {caption && <small style={SMALL}>{caption}</small>}
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {nodes.map(node => <div key={node.key} style={{ display: 'grid', justifyItems: 'center', gap: 3, minWidth: 44 }}>
        <div style={{ minHeight: 16, display: 'flex', gap: 2 }}>
          {(node.tags ?? []).map(tag => <span key={tag} style={{ fontSize: 10, fontWeight: 700, padding: '1px 4px', borderRadius: 3, color: '#fff', background: TAG_COLOR[tag] ?? '#334155' }}>{tag}</span>)}
        </div>
        <div style={{ ...CELL, ...TONES[node.tone ?? 'plain'] }}>{node.value}</div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{node.sub ?? ''}</div>
      </div>)}
    </div>
  </div>;
}

function ResultRow({ result, caption }) {
  if (!result.length) return <div style={{ display: 'grid', gap: 4 }}>
    {caption && <small style={SMALL}>{caption}</small>}
    <span style={SMALL}>empty list</span>
  </div>;
  return <NodeRow caption={caption} nodes={result.map((value, index) => ({ key: index, value, sub: 'kept', tone: 'kept' }))} />;
}

function FinalFrame({ text }) {
  const example = runFor(text);
  return <div style={{ display: 'grid', gap: 8 }}>
    <small>Authored example: <code>{text}</code></small>
    <RemoveNthNodeScene run={example} step={example.frames[example.frames.length - 1]} />
  </div>;
}

// Removing position L - n, where the count runs from the end.
function FromEndView({ run }) {
  const { values, n } = run.input;
  const target = run.frames[0].target;
  const nodes = values.map((value, index) => ({
    key: index,
    value,
    sub: `${values.length - index} from end`,
    tone: index === target ? 'target' : 'plain',
    tags: index === target ? [`n=${n}`] : [],
  }));
  return <NodeRow nodes={nodes} caption={`The last node is 1 place from the end. The highlighted node is ${n} places from the end, so it is the one removed.`} />;
}

function InputView({ run }) {
  const { values, n } = run.input;
  const target = run.frames[0].target;
  const nodes = values.map((value, index) => ({ key: index, value, sub: `index ${index}`, tone: index === target ? 'target' : 'plain' }));
  return <NodeRow nodes={nodes} caption={`${values.length} nodes in, n = ${n}. The highlighted node is the one to remove.`} />;
}

function ExpectedView({ run }) {
  const { values } = run.input;
  const target = run.frames[0].target;
  const before = values.map((value, index) => ({ key: index, value, sub: index === target ? 'removed' : '', tone: index === target ? 'target' : 'plain' }));
  return <div style={{ display: 'grid', gap: 10 }}>
    <NodeRow nodes={before} caption="Before: the input list." />
    <ResultRow result={run.result} caption="After: the answer list, with the target gone and the rest in order." />
  </div>;
}

// Authored: a 3-node list with n = 5, which points before the dummy node.
function InvalidNView() {
  const values = [1, 2, 3];
  const nodes = [
    { key: 'missing', value: 'none', sub: '5 from end', tone: 'ghost' },
    ...values.map((value, index) => ({ key: index, value, sub: `${values.length - index} from end` })),
  ];
  return <div style={{ display: 'grid', gap: 6 }}>
    <p role="note" style={{ margin: 0, ...SMALL }}>Example: a list of 3 nodes with n = 5 is rejected before the run starts.</p>
    <NodeRow nodes={nodes} caption="No node is 5 places from the end, so the ghost slot stays empty." />
  </div>;
}

function DummyView({ run }) {
  const { values } = run.input;
  const bare = values.map((value, index) => ({ key: index, value, sub: index === 0 ? 'no predecessor' : `after ${values[index - 1]}`, tone: index === 0 ? 'target' : 'plain' }));
  const withDummy = [
    { key: 'dummy', value: 'dummy', sub: 'before head', tone: 'dummy' },
    ...values.map((value, index) => ({ key: index, value, sub: `after ${index === 0 ? 'dummy' : values[index - 1]}` })),
  ];
  return <div style={{ display: 'grid', gap: 10 }}>
    <NodeRow nodes={bare} caption="Without a dummy, the head has nothing in front of it to relink." />
    <NodeRow nodes={withDummy} caption="With a dummy, every real node has a predecessor, the head included." />
  </div>;
}

// Positions: -1 is the dummy, 0..L-1 are list nodes, L is null.
function PointerView({ frame, highlightTarget, caption }) {
  const length = frame.values.length;
  const nodes = [-1, ...frame.values.map((_, index) => index), length].map(position => {
    const isDummy = position === -1;
    const isEnd = position === length;
    const tags = [];
    if (frame.fast === position) tags.push('fast');
    if (frame.slow === position) tags.push('slow');
    let tone = 'plain';
    if (isDummy) tone = 'dummy';
    else if (isEnd) tone = 'ghost';
    else if (highlightTarget && position === frame.target) tone = 'target';
    return { key: position, value: isDummy ? 'dummy' : isEnd ? 'null' : frame.values[position], sub: isDummy ? '-1' : isEnd ? 'end' : String(position), tone, tags };
  });
  return <NodeRow nodes={nodes} caption={caption} />;
}

function GapView({ run }) {
  const frame = run.frames.filter(item => item.phase === 'fast_step').at(-1);
  const { n } = run.input;
  return <PointerView frame={frame} caption={`fast is ${frame.fast - frame.slow} places ahead of slow, which is n+1 = ${n + 1}. From here on the gap stays fixed.`} />;
}

function PredecessorView({ run }) {
  const frame = run.frames.find(item => item.phase === 'found_target');
  return <PointerView frame={frame} highlightTarget caption={`fast is at the end and slow sits on the node just before the highlighted target.`} />;
}

// Two passes: count every node, then walk to the target position.
function CountWalkView({ run }) {
  const { values } = run.input;
  const target = run.frames[0].target;
  const counted = values.map((value, index) => ({ key: index, value, sub: 'counted' }));
  const walked = values.map((value, index) => ({
    key: index,
    value,
    sub: index === target ? 'stop here' : '',
    tone: index === target ? 'target' : index < target ? 'pred' : 'plain',
  }));
  return <div style={{ display: 'grid', gap: 10 }}>
    <NodeRow nodes={counted} caption={`Pass 1: count all ${values.length} nodes.`} />
    <NodeRow nodes={walked} caption={`Pass 2: walk ${target} steps from the front to reach position ${target}, the node to remove.`} />
  </div>;
}

function StackColumn({ title, items, popped }) {
  const shown = [...items].reverse();
  return <div style={{ display: 'grid', justifyItems: 'center', gap: 4, minWidth: 110 }}>
    <small style={SMALL}>{title}</small>
    {shown.map((label, index) => {
      const gone = index < popped;
      const isTop = index === popped && !gone;
      return <div key={index} style={{ ...CELL, minWidth: 60, fontSize: 12, borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text)', opacity: gone ? 0.35 : 1, textDecoration: gone ? 'line-through' : 'none' }}>
        {label}{isTop ? ' top' : ''}
      </div>;
    })}
  </div>;
}

function StackAltView({ run }) {
  const { values, n } = run.input;
  const target = run.frames[0].target;
  const items = ['dummy', ...values.map(String)];
  const predecessor = items[target];
  return <div style={{ display: 'grid', gap: 8 }}>
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <StackColumn title="Push every node" items={items} popped={0} />
      <StackColumn title={`Pop ${n} nodes`} items={items} popped={n} />
    </div>
    <small style={SMALL}>{`After popping, the top is ${predecessor === 'dummy' ? 'the dummy node' : `value ${predecessor}`}, the node before the target.`}</small>
  </div>;
}

// Steps taken by each method for this run. Pointer steps come from the frames.
function OnePassCompareView({ run }) {
  const length = run.input.values.length;
  const target = run.frames[0].target;
  const countWalk = length + target;
  const gap = run.frames.filter(item => item.phase === 'fast_step' || item.phase === 'both_advance').length;
  const max = Math.max(countWalk, gap, 1);
  const bar = (label, steps, color) => <div key={label} style={{ display: 'grid', gap: 2 }}>
    <small style={SMALL}>{label}: {steps} steps</small>
    <div style={{ height: 12, width: `${Math.round((steps / max) * 100)}%`, background: color, borderRadius: 3 }} />
  </div>;
  return <div style={{ display: 'grid', gap: 8 }}>
    {bar('Count, then walk (two passes)', countWalk, '#94a3b8')}
    {bar('Gap of n+1 (one pass)', gap, '#2563eb')}
  </div>;
}

function ChosenView({ run }) {
  const steps = run.frames.filter(item => item.phase === 'fast_step' || item.phase === 'both_advance').length;
  return <div style={{ display: 'grid', gap: 10 }}>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <span style={PILL}>1 pass</span>
      <span style={PILL}>{steps} pointer steps</span>
      <span style={PILL}>dummy + 2 pointers</span>
    </div>
    <ResultRow result={run.result} caption="The list this run returns." />
  </div>;
}

const RUN_VIEWS = {
  'rule-nth-from-end': FromEndView,
  'input-output': InputView,
  'expected-answer': ExpectedView,
  'intuition-dummy': DummyView,
  'intuition-gap': GapView,
  'intuition-predecessor': PredecessorView,
  'alt-count-then-walk': CountWalkView,
  'alt-stack': StackAltView,
  'alt-one-pass-gap': OnePassCompareView,
  'chosen-strategy': ChosenView,
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <RemoveNthNodeScene run={run} step={beat.step} />;
  if (EDGE_EXAMPLE[id]) return <FinalFrame text={edgeExamples[EDGE_EXAMPLE[id]]} />;
  if (id === 'edge-invalid-n') return <InvalidNView />;
  if (!run) return null;
  if (id === 'edge-interior-node') return <RemoveNthNodeScene run={run} step={run.frames[run.frames.length - 1]} />;
  const View = RUN_VIEWS[id];
  return View ? <View run={run} /> : null;
}
