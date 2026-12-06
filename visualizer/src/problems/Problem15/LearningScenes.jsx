// Scenes for the guided story. Pictures come from authored inputs or from the trace frames of the same run.
import { buildTrace } from './algorithm.js';
import { edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

// Authored input with fewer than three values, used only to show the rejected shape.
const SHORT_INPUT = [3, -3];
// Frame phases that belong to the walk of one fixed first value.
const WALK = ['fix_i', 'calc', 'found', 'move_l', 'skip_l', 'move_r'];

const CHIP = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const CELL = { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' };
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 };
const SOFT = { background: 'var(--surface2)', borderStyle: 'dashed' };

// Marks for the given indices, all highlighted.
function hotMarks(indices) {
  return indices.map(index => ({ index }));
}

// Pointer marks for one frame: i, l and r are labelled, and the cells strictly between l and r are shaded.
function pointerMarks(frame) {
  const marks = [];
  if (frame.l != null && frame.r != null) {
    for (let k = frame.l + 1; k < frame.r; k++) marks.push({ index: k, tone: 'soft' });
  }
  if (frame.i != null) marks.push({ index: frame.i, text: 'i' });
  if (frame.l != null) marks.push({ index: frame.l, text: 'l' });
  if (frame.r != null) marks.push({ index: frame.r, text: 'r' });
  return marks;
}

// Every index triple a < b < c of an array of length n.
function indexTriples(n) {
  const out = [];
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      for (let c = b + 1; c < n; c++) out.push([a, b, c]);
    }
  }
  return out;
}

// Every position set whose values form the given value triple. Repeated values give several sets.
function positionSets(values, triple) {
  const want = [...triple].sort((x, y) => x - y).join(',');
  return indexTriples(values.length).filter(set => set.map(index => values[index]).sort((x, y) => x - y).join(',') === want);
}

// A row of values. Marks name indices: a text mark labels the cell, a soft mark shades it.
function Cells({ values, marks = [], caption }) {
  return <div style={{ display: 'grid', justifyItems: 'center', gap: 4, margin: '8px 0' }}>
    {caption && <small>{caption}</small>}
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
      {values.map((value, index) => {
        const hits = marks.filter(mark => mark.index === index);
        const hot = hits.some(mark => mark.tone !== 'soft');
        const soft = !hot && hits.length > 0;
        const text = hits.filter(mark => mark.text).map(mark => mark.text).join(' ');
        return <div key={index} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
          <small>{text || index}</small>
          <span style={{ ...CELL, ...(hot ? HOT : soft ? SOFT : null) }}>{value}</span>
        </div>;
      })}
    </div>
  </div>;
}

// Triples as chips, or a short note when there are none.
function Triples({ triples, empty = 'none' }) {
  if (!triples?.length) return <small>{empty}</small>;
  return <div aria-label="Triples" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
    {triples.map((triple, index) => <span key={index} style={{ ...CHIP, ...HOT }}>[{triple.join(', ')}]</span>)}
  </div>;
}

// Runs of equal sorted values, one dashed box per distinct value.
function Groups({ sorted }) {
  const groups = [];
  sorted.forEach((value, index) => {
    const last = groups[groups.length - 1];
    if (last && last.value === value) last.count += 1;
    else groups.push({ value, count: 1, start: index });
  });
  return <div aria-label="Equal-value groups" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
    {groups.map(group => <span key={group.start} style={{ ...CHIP, borderStyle: 'dashed' }}>{group.value} x {group.count}</span>)}
  </div>;
}

// The comparison the trace makes on this beat, with the verdict it leads to.
function Compare({ compare }) {
  const { left, right, op, verdict } = compare;
  return <div aria-label="Comparison" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
    <span style={CHIP}>{left.label}: {left.value}</span>
    <span>{op}</span>
    <span style={CHIP}>{right.label}: {right.value}</span>
    <small>{verdict}</small>
  </div>;
}

// Trace beat: the sorted row with its pointers, the comparison, and the triples recorded so far.
function StepState({ step, run }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'sort' && <Cells values={run.input} caption="Input before sorting" />}
    <Cells values={step.sorted} marks={pointerMarks(step)} caption="Sorted values" />
    {step.compare && <Compare compare={step.compare} />}
    {step.sum !== null && step.sum !== undefined && <small>sum {step.sum}</small>}
    <Triples triples={step.result} empty="No triple recorded yet" />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ?? '';

  if (id === 'input-output') return <>
    <p>{narration}</p>
    <Cells values={run.input} caption="Input values" />
    <Triples triples={run.result} empty="The output is an empty list." />
  </>;

  if (id === 'expected-answer') return <>
    <p>{narration}</p>
    <Cells values={run.input} caption="Input values" />
    {run.result.map((triple, index) => <Cells key={index} values={run.input}
      marks={hotMarks(positionSets(run.input, triple)[0] ?? [])}
      caption={`Positions of [${triple.join(', ')}]`} />)}
  </>;

  if (id === 'triple-rule') {
    const values = edgeExamples.repeated;
    const [triple] = buildTrace(values).result;
    const sets = positionSets(values, triple);
    return <>
      <p>{narration}</p>
      {sets.slice(0, 4).map((set, index) => <Cells key={index} values={values} marks={hotMarks(set)} caption={`Position set ${index + 1}`} />)}
      <small>{sets.length} position sets give the values [{triple.join(', ')}], and the answer lists that triple once.</small>
    </>;
  }

  if (id === 'edge-short-input') return <>
    <p role="note">{narration}</p>
    <Cells values={[...SHORT_INPUT, '?']} marks={[{ index: 2, tone: 'soft' }]} caption="Two values, and the third slot is missing" />
  </>;

  if (id === 'edge-minimum-length') {
    const values = edgeExamples.minimum;
    const sum = values.reduce((total, value) => total + value, 0);
    return <>
      <p>{narration}</p>
      <Cells values={values} marks={hotMarks([0, 1, 2])} caption="The only three positions" />
      <output aria-label="Sum of the three values">{values.join(' + ')} = {sum}</output>
      <Triples triples={buildTrace(values).result} />
    </>;
  }

  if (id === 'edge-no-solution') {
    const { frames } = buildTrace(edgeExamples.noSolution);
    const sorted = frames[0].sorted;
    const smallest = sorted[0] + sorted[1] + sorted[2];
    return <>
      <p>{narration}</p>
      <Cells values={sorted} marks={hotMarks([0, 1, 2])} caption="Sorted values; the three smallest are highlighted" />
      <small>The three smallest sum to {smallest}, {smallest > 0 ? 'which is above zero, so no triple can reach zero' : 'which is not above zero'}.</small>
      <Triples triples={[]} empty="No triple is recorded." />
    </>;
  }

  if (id === 'edge-all-zero') {
    const values = edgeExamples.allZero;
    const [triple] = buildTrace(values).result;
    const sets = positionSets(values, triple);
    return <>
      <p>{narration}</p>
      <Cells values={values} caption="Four zeros" />
      {sets.map((set, index) => <Cells key={index} values={values} marks={hotMarks(set)} caption={`Position set ${index + 1}`} />)}
      <small>{sets.length} position sets give [{triple.join(', ')}], and it is listed once.</small>
    </>;
  }

  if (id === 'edge-repeated-values') {
    const sorted = buildTrace(edgeExamples.repeated).frames[0].sorted;
    return <>
      <p>{narration}</p>
      <Groups sorted={sorted} />
      <Cells values={sorted} caption="Sorted values" />
    </>;
  }

  if (id === 'edge-unsorted-mixed-signs') {
    const values = edgeExamples.mixedUnsorted;
    const { frames, result } = buildTrace(values);
    return <>
      <p>{narration}</p>
      <Cells values={values} caption="Input as given" />
      <Cells values={frames[0].sorted} caption="Sorted copy" />
      <Triples triples={result} />
    </>;
  }

  if (id === 'edge-zero-member') {
    const { frames, result } = buildTrace(edgeExamples.mixedUnsorted);
    const sorted = frames[0].sorted;
    const withZero = result.filter(triple => triple.includes(0));
    return <>
      <p>{narration}</p>
      {withZero.map((triple, index) => <Cells key={index} values={sorted}
        marks={hotMarks(positionSets(sorted, triple)[0] ?? [])}
        caption={`Triple [${triple.join(', ')}] holds the zero`} />)}
      <Cells values={sorted} caption="Sorted values" />
    </>;
  }

  if (id === 'edge-extreme-values') {
    const { frames, result } = buildTrace(edgeExamples.extreme);
    return <>
      <p>{narration}</p>
      <Cells values={frames[0].sorted} caption="Sorted values at the magnitude limit" />
      <Triples triples={result} />
    </>;
  }

  if (id === 'sorted-groups') {
    const sorted = buildTrace(edgeExamples.repeated).frames[0].sorted;
    return <>
      <p>{narration}</p>
      <Groups sorted={sorted} />
      <Cells values={sorted} caption="Sorted values" />
    </>;
  }

  if (id === 'fix-one-value') {
    const frame = buildTrace(edgeExamples.mixedUnsorted).frames.find(item => item.phase === 'fix_i');
    return <>
      <p>{narration}</p>
      {frame && <Cells values={frame.sorted} marks={pointerMarks(frame)} caption={`Fixed i = ${frame.i}, with l and r bounding the pair search`} />}
    </>;
  }

  if (id === 'pointer-direction') {
    const frames = buildTrace(edgeExamples.mixedUnsorted).frames;
    const below = frames.find(item => item.phase === 'calc' && item.sum < 0);
    const above = frames.find(item => item.phase === 'calc' && item.sum > 0);
    return <>
      <p>{narration}</p>
      {below && <Cells values={below.sorted} marks={pointerMarks(below)} caption={`Sum ${below.sum} is below zero: move l right`} />}
      {above && <Cells values={above.sorted} marks={pointerMarks(above)} caption={`Sum ${above.sum} is above zero: move r left`} />}
    </>;
  }

  if (id === 'brute-triple-loop') {
    const values = edgeExamples.mixedUnsorted;
    const combos = indexTriples(values.length).map(indices => ({ indices, sum: indices.reduce((total, index) => total + values[index], 0) }));
    const zeros = combos.filter(item => item.sum === 0).length;
    return <>
      <p>{narration}</p>
      <Cells values={values} caption="Input in its given order" />
      <div aria-label="Every triple checked" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
        {combos.map(item => <span key={item.indices.join('-')} style={item.sum === 0 ? { ...CHIP, ...HOT } : CHIP}>{item.indices.join(',')}: {item.sum}</span>)}
      </div>
      <small>{combos.length} position triples are checked, and {zeros} of them sum to zero.</small>
    </>;
  }

  if (id === 'pair-lookup') {
    const values = edgeExamples.mixedUnsorted;
    const first = values[0];
    const seen = new Set();
    const rows = values.slice(1).map(value => {
      const partner = -first - value;
      const hit = seen.has(partner);
      seen.add(value);
      return { value, partner, hit };
    });
    return <>
      <p>{narration}</p>
      <Cells values={values} marks={hotMarks([0])} caption="Fixed first value at index 0" />
      <div aria-label="Set lookups" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
        {rows.map((row, index) => <span key={index} style={row.hit ? { ...CHIP, ...HOT } : CHIP}>{row.value} needs {row.partner}{row.hit ? ' (found)' : ''}</span>)}
      </div>
    </>;
  }

  if (id === 'sorted-two-pointers') {
    const frames = buildTrace(edgeExamples.mixedUnsorted).frames;
    const first = frames.find(item => item.phase === 'fix_i');
    const walk = first ? frames.filter(item => item.i === first.i && WALK.includes(item.phase)).slice(0, 6) : [];
    return <>
      <p>{narration}</p>
      {walk.map((item, index) => <Cells key={index} values={item.sorted} marks={pointerMarks(item)} caption={item.message} />)}
    </>;
  }

  if (id === 'chosen-strategy') {
    const n = run.input.length;
    const steps = [['Sort', `n log n with n = ${n}`], ['Fix i', `at most ${n - 2} choices`], ['Two pointers', 'l and r meet once per i']];
    return <>
      <p>{narration}</p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
        {steps.map(([name, detail], index) => <span key={name} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ ...CHIP, ...(index === steps.length - 1 ? HOT : null) }}>{name}: {detail}</span>
          {index < steps.length - 1 && <span aria-hidden="true">→</span>}
        </span>)}
      </div>
    </>;
  }

  if (beat?.step) return <StepState step={beat.step} run={run} />;
  return <p>{narration}</p>;
}
