// Scenes for the guided story. Every picture is drawn from the run the walkthrough uses, or from the authored example a beat names.
import FourSumScene from './FourSumScene';
import { getLearningSteps, edgeExamples } from './learningSteps';
import { buildTrace } from './algorithm.js';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const cellBase = { fontFamily: 'monospace', minWidth: 40, textAlign: 'center', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)' };

// Values drawn as cells with their index under each one. Hot cells are filled; soft cells mark a range.
function Cells({ values, hot = new Set(), soft = new Set(), tags = {}, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
    {values.map((value, index) => {
      const on = hot.has(index);
      const ranged = soft.has(index);
      return <div key={index} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <span style={{
          ...cellBase, fontWeight: on ? 700 : 400, borderStyle: ranged ? 'dashed' : 'solid',
          background: on ? 'var(--primary)' : ranged ? 'var(--surface2)' : 'var(--surface)',
          color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>{value}</span>
        <small style={{ color: 'var(--text-muted)' }}>{index}</small>
        <small style={{ fontWeight: 700, minHeight: 16 }}>{tags[index] ?? ''}</small>
      </div>
    })}
  </div>
}

// The sorted values with the current i, j, l and r positions tagged. Cells from l to r are the range still searched.
function PointerView({ frame }) {
  const tags = phaseTags([frame]);
  const hot = new Set(['i', 'j', 'l', 'r'].map(name => frame[name]).filter(at => at !== null && at !== undefined));
  const soft = new Set();
  if (frame.l !== null && frame.r !== null && frame.l !== undefined && frame.r !== undefined) {
    for (let k = frame.l; k <= frame.r; k++) soft.add(k);
  }
  for (const [name, at] of [['i', frame.i], ['j', frame.j], ['l', frame.l], ['r', frame.r]]) {
    if (at !== null && at !== undefined) tags[at] = [...new Set([...(tags[at] ?? '').split(' ').filter(Boolean), name])].join(' ');
  }
  return <Cells values={frame.sorted} hot={hot} soft={soft} tags={tags} label="Pointer positions" />
}

// Groups the tags for the fixed positions. Each index collects its own labels once, however many frames touch it.
function phaseTags(frames) {
  const sets = {};
  const add = (index, name) => {
    if (index === null || index === undefined) return;
    sets[index] = sets[index] || new Set();
    sets[index].add(name);
  };
  for (const frame of frames) {
    if (frame.phase === 'fix_i') add(frame.i, 'i');
    if (frame.phase === 'skip_i') add(frame.i, 'skip i');
    if (frame.phase === 'fix_j') add(frame.j, 'j');
    if (frame.phase === 'skip_j') add(frame.j, 'skip j');
  }
  return Object.fromEntries(Object.entries(sets).map(([index, names]) => [index, [...names].join(' ')]));
}

// Cells whose values match one quadruplet, each position used once.
function matchIndices(values, quad) {
  const used = new Set();
  for (const value of quad) {
    const at = values.findIndex((item, index) => item === value && !used.has(index));
    if (at >= 0) used.add(at);
  }
  return used;
}

// Cells that repeat the value to their left in a sorted row.
function repeatIndices(values) {
  return new Set(values.map((value, index) => (index > 0 && value === values[index - 1] ? index : -1)).filter(index => index >= 0));
}

function Quads({ quads }) {
  if (!quads.length) return <output aria-label="Answer for this example">none (empty list)</output>;
  return <output aria-label="Answer for this example" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
    {quads.map(quad => <span key={quad.join(',')} style={chip}>[{quad.join(', ')}]</span>)}
  </output>;
}

// Sum and target as two bars on the same scale. The caption gives the verdict the search uses.
function SumBar({ sum, target }) {
  const top = Math.max(Math.abs(sum), Math.abs(target), 1);
  const verdict = sum === target ? 'equal to the target' : sum < target ? 'below the target, so a larger value is needed' : 'above the target, so a smaller value is needed';
  return <figure aria-label="Sum against target" style={{ width: '100%', maxWidth: 360, margin: 0 }}>
    {[['Sum', sum], ['Target', target]].map(([name, value]) => <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'monospace', fontSize: 12, margin: '4px 0' }}>
      <span style={{ width: 56 }}>{name}</span>
      <span style={{ height: 10, width: `${Math.round(Math.abs(value) / top * 100)}%`, background: name === 'Sum' ? 'var(--primary)' : 'var(--border)', borderRadius: 4 }} />
      <span>{value}</span>
    </div>)}
    <figcaption>The sum is {verdict}.</figcaption>
  </figure>
}

// Counts of work, one bar each, on a shared scale.
function CountBars({ rows }) {
  const top = Math.max(...rows.map(row => row.count), 1);
  return <div aria-label="Work counts" style={{ display: 'grid', gap: 6, width: '100%', maxWidth: 420 }}>
    {rows.map(row => <div key={row.name} style={{ display: 'grid', gridTemplateColumns: '180px 1fr 56px', gap: 8, alignItems: 'center', fontSize: 12 }}>
      <span>{row.name}</span>
      <span style={{ height: 10, width: `${Math.max(2, Math.round(row.count / top * 100))}%`, background: 'var(--primary)', borderRadius: 4 }} />
      <span style={{ fontFamily: 'monospace' }}>{row.count}</span>
    </div>)}
  </div>
}

// Number of ways to choose k positions from n, computed with exact integer steps.
function choose(n, k) {
  if (k > n) return 0;
  let total = 1;
  for (let step = 1; step <= k; step++) total = total * (n - k + step) / step;
  return Math.round(total);
}

// Edge-case scenes: the authored example is run through the same trace, so the picture matches the answer shown.
function EdgeScene({ id, narration, example }) {
  const trace = buildTrace(example);
  const sorted = trace.frames[0].sorted;
  const quads = trace.result;
  let hot = new Set();
  let soft = new Set();
  let tags = {};
  let extra = null;

  if (id === 'edge-fewer-than-four') {
    extra = <p>Only {sorted.length} values are here, and a quadruplet needs four different positions.</p>;
  }
  if (id === 'edge-exactly-four-equal') {
    hot = new Set(sorted.map((_, index) => index));
    tags = { 0: 'i', 1: 'j', 2: 'l', 3: 'r' };
    extra = <SumBar sum={sorted.reduce((total, value) => total + value, 0)} target={example.target} />;
  }
  if (id === 'edge-repeated-first') {
    const fixed = trace.frames.filter(frame => frame.phase === 'fix_i' || frame.phase === 'skip_i');
    hot = new Set(trace.frames.filter(frame => frame.phase === 'fix_i').map(frame => frame.i));
    tags = phaseTags(fixed);
  }
  if (id === 'edge-repeated-second') {
    const fixed = trace.frames.filter(frame => ['fix_i', 'fix_j', 'skip_j'].includes(frame.phase));
    hot = new Set(trace.frames.filter(frame => frame.phase === 'fix_j').map(frame => frame.j));
    tags = phaseTags(fixed);
  }
  if (id === 'edge-no-answer') {
    soft = new Set([0, 1, 2, 3]);
    const smallest = sorted.slice(0, 4).reduce((total, value) => total + value, 0);
    extra = <SumBar sum={smallest} target={example.target} />;
  }
  if (id === 'edge-mixed-signs' || id === 'edge-same-values-other-indices') {
    hot = quads.length ? matchIndices(sorted, quads[0]) : new Set();
    tags = repeatIndices(sorted).size ? Object.fromEntries([...repeatIndices(sorted)].map(index => [index, 'same as left'])) : {};
  }
  if (id === 'edge-large-magnitude' && quads.length) {
    hot = matchIndices(sorted, quads[0]);
    extra = <SumBar sum={quads[0].reduce((total, value) => total + value, 0)} target={example.target} />;
  }

  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    {extra}
    <small>sorted values, target {example.target}</small>
    <Cells values={sorted} hot={hot} soft={soft} tags={tags} label="Example values, sorted" />
    <Quads quads={quads} />
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration;

  if (beat?.step) return <>
    <p>{narration}</p>
    <FourSumScene run={run} step={beat.step} />
  </>;
  if (beat?.example) return <EdgeScene id={id} narration={narration} example={beat.example} />;

  const frames = run?.frames ?? [];
  const sorted = frames[0]?.sorted ?? [];
  const nums = run?.input?.nums ?? [];
  const n = nums.length;
  const firstFixJ = frames.find(frame => frame.phase === 'fix_j');
  const sortedDupes = repeatIndices(sorted);

  if (id === 'input-output' && run?.input) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <Cells values={nums} label="Input values" />
    <small>target {run.input.target}</small>
  </div>;

  if (id === 'expected-answer' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <Quads quads={run.result} />
  </div>;

  if (id === 'rule-distinct-quadruplets' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <Cells values={sorted} hot={sortedDupes} tags={Object.fromEntries([...sortedDupes].map(index => [index, 'same as left']))} label="Sorted values with repeats" />
    <small>Each quadruplet is listed once, by its values.</small>
    <Quads quads={run.result} />
  </div>;

  if (id === 'intuition-sorted-order' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <small>Input order</small>
    <Cells values={nums} label="Input values" />
    <small>Sorted order: equal values sit next to each other</small>
    <Cells values={sorted} hot={sortedDupes} tags={Object.fromEntries([...sortedDupes].map(index => [index, 'same as left']))} label="Sorted values" />
  </div>;

  if (id === 'intuition-fix-two' && firstFixJ) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <small>First pair fixed, remaining pair shown as the dashed range from l to r</small>
    <PointerView frame={firstFixJ} />
  </div>;

  if (id === 'intuition-skip-repeats') {
    const skips = frames.filter(frame => frame.phase === 'skip_i' || frame.phase === 'skip_j');
    const source = skips.length ? frames : buildTrace(edgeExamples.repeats).frames;
    const skipFrames = source.filter(frame => frame.phase === 'skip_i' || frame.phase === 'skip_j');
    const values = source[0].sorted;
    return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <p>{narration}</p>
      <small>{skips.length ? 'Skipped positions in this run' : 'This run has no skips, so the repeated-value example is shown'}</small>
      <Cells values={values} hot={new Set(skipFrames.map(frame => frame.phase === 'skip_i' ? frame.i : frame.j))} tags={phaseTags(skipFrames)} label="Skipped values" />
    </div>;
  }

  if (id === 'alt-four-loops' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <CountBars rows={[{ name: `Choices of 4 positions (n = ${n})`, count: choose(n, 4) }]} />
  </div>;

  if (id === 'alt-hash-pair' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <CountBars rows={[{ name: `Fixed pairs i < j (n = ${n})`, count: choose(n, 2) }, { name: 'Choices of 4 positions', count: choose(n, 4) }]} />
  </div>;

  if (id === 'alt-two-pointers' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <CountBars rows={[{ name: 'Choices of 4 positions', count: choose(n, 4) }, { name: 'Sum checks in this run', count: frames.filter(frame => frame.phase === 'calc').length }]} />
  </div>;

  if (id === 'chosen-strategy' && firstFixJ) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <PointerView frame={firstFixJ} />
  </div>;

  if (id === 'walkthrough' && run) {
    const shown = frames.slice(0, 12);
    return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <p>{narration}</p>
      <Cells values={sorted} label="Sorted values" />
      <div aria-label="Trace steps" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
        {shown.map((frame, index) => <span key={index} style={chip}>{frame.phase}</span>)}
        {frames.length > shown.length ? <small>+{frames.length - shown.length} more steps</small> : null}
      </div>
    </div>;
  }

  return <p>{narration}</p>;
}
