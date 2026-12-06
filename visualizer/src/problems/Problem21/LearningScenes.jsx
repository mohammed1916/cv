// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const activeChip = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };
const flex = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', alignItems: 'center' };

const EDGE_EXAMPLE = {
  'edge-one-list-empty': 'oneEmpty',
  'edge-both-empty': 'bothEmpty',
  'edge-single-nodes': 'singleNodes',
  'edge-ties-across-lists': 'ties',
  'edge-ties-within-list': 'ties',
  'edge-negative-values': 'negatives',
  'edge-unequal-lengths': 'disjoint',
  'edge-disjoint-ranges': 'disjoint',
};

function Row({ name, values, head }) {
  return <div style={flex}>
    <strong>{name}</strong>
    {values.length === 0 && <em>empty</em>}
    {values.map((value, index) => <span key={index} style={index === head ? activeChip : chip}>{value}</span>)}
  </div>;
}

// Two input chains; the highlighted node is the current head when an index is given.
function Lists({ list1, list2, l1, l2 }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Row name="list1" values={list1} head={l1} />
    <Row name="list2" values={list2} head={l2} />
  </div>;
}

function Merged({ values }) {
  return <div style={flex} aria-label="Merged chain">
    <strong>merged</strong>
    {values.length === 0 ? <em>empty</em> : values.map((value, index) => <span key={index} style={chip}>{value}</span>)}
  </div>;
}

const SOURCE_LABEL = { l1: 'L1', l2: 'L2' };

// A chain of nodes with the source list shown on each node; the node at index `at` is highlighted.
function Chain({ label, items, at = -1 }) {
  return <div aria-label={label} style={flex}>
    <strong>{label}</strong>
    {items.length === 0 && <em>empty</em>}
    {items.map((item, index) => <span key={index} style={index === at ? activeChip : chip}>
      {item.val}{item.from ? <small> {SOURCE_LABEL[item.from]}</small> : null}
    </span>)}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: two sorted arrays, one per list. Output: a single sorted chain made from their nodes.</p>
    <Lists list1={run.input.list1} list2={run.input.list2} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the merged chain is:</p>
    <output aria-label="Expected answer">{run.result.length ? `[${run.result.join(', ')}]` : 'an empty list'}</output>
    <Chain label="merged" items={run.frames.at(-1).merged} />
  </>;
  if (id === 'sorted-rule') return <>
    <p>Both lists are read from their heads, smallest first.</p>
    <Lists list1={run.input.list1} list2={run.input.list2} l1={run.input.list1.length ? 0 : undefined} l2={run.input.list2.length ? 0 : undefined} />
  </>;
  if (id === 'smaller-head') {
    const compare = run.frames.find(frame => frame.phase === 'compare');
    if (!compare) return <p role="status">No head comparison happens for the current input.</p>;
    return <>
      <p>The two current heads are compared, and the smaller one is safe to take next.</p>
      <Lists list1={compare.list1} list2={compare.list2} l1={compare.l1} l2={compare.l2} />
      <p><strong>{compare.compare.verdict}</strong></p>
    </>;
  }
  if (id === 'tail-pointer') {
    const tailFrame = run.frames.filter(frame => frame.phase === 'advance_tail').at(-1) ?? run.frames[0];
    const items = [{ val: 'dummy' }, ...tailFrame.merged];
    return <>
      <Chain label="chain from dummy" items={items} at={items.length - 1} />
      <p>{tailFrame.message}</p>
    </>;
  }
  if (id === 'stop-early') {
    const end = run.frames.find(frame => frame.phase === 'while_end');
    return <>
      <p>{end.message}</p>
      <Lists list1={end.list1} list2={end.list2} l1={end.l1} l2={end.l2} />
    </>;
  }
  if (id === 'collect-and-sort') {
    const pooled = [...run.input.list1, ...run.input.list2];
    const sorted = [...pooled].sort((x, y) => x - y);
    return <>
      <Row name="copied" values={pooled} />
      <Row name="sorted" values={sorted} />
    </>;
  }
  if (id === 'recursive-merge') {
    const finalMerged = run.frames.at(-1).merged;
    return <ol aria-label="Recursive calls">
      {finalMerged.map((entry, index) => <li key={index}>
        Call {index + 1} has {finalMerged.length - index} nodes left to place, takes <strong>{entry.val}</strong> from {SOURCE_LABEL[entry.from]}, and recurses on the rest.
      </li>)}
    </ol>;
  }
  if (id === 'copy-into-new-nodes') return <>
    <Lists list1={run.input.list1} list2={run.input.list2} />
    <Chain label="new nodes" items={run.frames.at(-1).merged} />
    <p>The input nodes stay unchanged; each value gets a new node in the chain.</p>
  </>;
  if (id === 'chosen-strategy') {
    const comparisons = run.frames.filter(frame => frame.phase === 'compare').length;
    const finalMerged = run.frames.at(-1).merged;
    return <>
      <Chain label="merged" items={finalMerged} />
      <output aria-label="Work count">{comparisons} comparisons, and each of the {finalMerged.length} nodes is linked once.</output>
    </>;
  }
  if (EDGE_EXAMPLE[id]) {
    const example = edgeExamples[EDGE_EXAMPLE[id]];
    const result = buildTrace(example).result;
    return <>
      <Lists list1={example.list1} list2={example.list2} />
      <Merged values={result} />
    </>;
  }
  if (id.startsWith('phase-') && beat?.step) {
    const step = beat.step;
    return <>
      <p><strong>{step.message}</strong></p>
      <Lists list1={step.list1} list2={step.list2} l1={step.l1} l2={step.l2} />
      <Merged values={step.merged.map(entry => entry.val)} />
    </>;
  }
  if (id.startsWith('phase-')) return <p role="status">This step does not run for the current input.</p>;
  if (id === 'walkthrough') {
    const attaches = run.frames.filter(frame => ['append_l1', 'append_l2', 'attach_l1', 'attach_l2'].includes(frame.phase));
    return <ol aria-label="Attachments">
      {attaches.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <Chain label="chain so far" items={frame.merged} at={frame.merged.length - 1} />
      </li>)}
    </ol>;
  }
  return <Lists list1={run.input.list1} list2={run.input.list2} />;
}
