// Scenes for the guided story. Pictures are drawn from the current run, or from an authored example when no run exists,
// and from the trace frames that buildTrace returns for that input. Implementation beats reuse the normal trace scene.
import MedianScene from './MedianScene';
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_EXAMPLE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const TONE = {
  one: { background: '#e0f2fe', color: '#0f172a', border: '1px solid #0284c7' },
  two: { background: '#fef9c3', color: '#0f172a', border: '1px solid #ca8a04' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', border: '1px solid var(--primary)', fontWeight: 700 },
  plain: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' },
  pass: { background: '#f0fdf4', color: '#0f172a', border: '1px solid #16a34a' },
  fail: { background: '#fef2f2', color: '#0f172a', border: '1px solid #dc2626' },
};
const row = { display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', alignItems: 'flex-end' };
const cell = { minWidth: 32, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', borderRadius: 6, display: 'grid', justifyItems: 'center' };
const tiny = { fontSize: 10, opacity: 0.75 };
const caption = { fontSize: 12, color: 'var(--text)', opacity: 0.8 };
const stack = { display: 'grid', gap: 6, justifyItems: 'center', margin: '8px 0' };

const show = value => (value === Number.NEGATIVE_INFINITY ? '−∞' : value === Number.POSITIVE_INFINITY ? '+∞' : String(value));

// Middle position(s) of the combined order: one index for an odd total, the two middle indices for an even total.
const middleIndices = total => (total === 0 ? [] : total % 2 === 1 ? [(total - 1) / 2] : [total / 2 - 1, total / 2]);

// Marks the first and last value of a list, so the sorted order is visible at the ends.
const ends = values => (values.length === 0 ? {} : values.length === 1 ? { 0: 'only' } : { 0: 'smallest', [values.length - 1]: 'largest' });

// One sorted list as cells. `hot` highlights indices, `range` outlines a window, and `cut` draws the divider after `cut` values.
function Tape({ title, values, tone = TONE.one, hot = [], captions = {}, cut = null, range = null }) {
  const items = [];
  values.forEach((value, index) => {
    if (cut !== null && index === cut) items.push(<span key={`cut-${index}`} aria-hidden="true" style={{ width: 3, alignSelf: 'stretch', background: '#dc2626', borderRadius: 2 }} />);
    const inRange = range !== null && index >= range[0] && index <= range[1];
    const style = { ...cell, ...(hot.includes(index) ? TONE.hot : tone), outline: inRange ? '2px solid #6366f1' : 'none' };
    items.push(<span key={index} style={style}>
      <small style={tiny}>{index}</small>
      <b>{value}</b>
      {captions[index] && <small style={tiny}>{captions[index]}</small>}
    </span>);
  });
  if (cut !== null && cut >= values.length) items.push(<span key="cut-end" aria-hidden="true" style={{ width: 3, alignSelf: 'stretch', background: '#dc2626', borderRadius: 2 }} />);
  return <div aria-label={title} style={stack}>
    <span style={caption}>{title}</span>
    {values.length === 0 ? <span style={caption}>empty</span> : <div style={row}>{items}</div>}
  </div>;
}

// The two input lists, each as its own row.
function Lists({ nums1, nums2, hot1 = [], hot2 = [], captions1 = {}, captions2 = {} }) {
  return <div style={stack}>
    <Tape title="nums1" values={nums1} tone={TONE.one} hot={hot1} captions={captions1} />
    <Tape title="nums2" values={nums2} tone={TONE.two} hot={hot2} captions={captions2} />
  </div>;
}

// The combined sorted order. Each value keeps the colour of the list it came from; `hot` marks the median position(s).
function Combined({ nums1, nums2, hot = [] }) {
  const merged = [...nums1.map(value => ({ value, from: 'one' })), ...nums2.map(value => ({ value, from: 'two' }))]
    .sort((x, y) => x.value - y.value || (x.from === y.from ? 0 : x.from === 'one' ? -1 : 1));
  return <div aria-label="Combined sorted order" style={stack}>
    <span style={caption}>Combined sorted order (blue from nums1, yellow from nums2)</span>
    {merged.length === 0 ? <span style={caption}>empty</span> : <div style={row}>
      {merged.map((item, index) => <span key={index} style={{ ...cell, ...(hot.includes(index) ? TONE.hot : TONE[item.from]) }}>
        <small style={tiny}>{index}</small>
        <b>{item.value}</b>
      </span>)}
    </div>}
  </div>;
}

// Lists, the combined order with its middle highlighted, and the median the trace returns for that input.
function ExampleBoard({ example }) {
  const total = example.nums1.length + example.nums2.length;
  const { result } = buildTrace(example);
  return <div style={stack}>
    <Lists nums1={example.nums1} nums2={example.nums2} />
    <Combined nums1={example.nums1} nums2={example.nums2} hot={middleIndices(total)} />
    <output aria-label="Answer for this example">{`Median: ${result}`}</output>
  </div>;
}

// One boundary check: the left value of a cut must not exceed the right value on the other side.
function Check({ leftLabel, leftValue, rightLabel, rightValue, ok }) {
  return <span style={{ ...cell, ...(ok ? TONE.pass : TONE.fail), padding: '4px 8px' }}>
    <span>{`${leftLabel} ${show(leftValue)} ≤ ${rightLabel} ${show(rightValue)}`}</span>
    <b>{ok ? 'pass' : 'fail'}</b>
  </span>;
}

// Walks both lists with one pointer each, always taking the smaller current value, for the given number of steps.
function walk(nums1, nums2, steps) {
  const out = [];
  let i = 0;
  let j = 0;
  while (out.length < steps && (i < nums1.length || j < nums2.length)) {
    const takeFirst = j >= nums2.length || (i < nums1.length && nums1[i] <= nums2[j]);
    if (takeFirst) { out.push({ from: 'one', index: i, value: nums1[i] }); i += 1; }
    else { out.push({ from: 'two', index: j, value: nums2[j] }); j += 1; }
  }
  return out;
}

// Every cut of the shorter list, with the same validity test the search uses. Returns the list and each cut's result.
function scanCuts(nums1, nums2) {
  const swapped = nums1.length > nums2.length;
  const A = swapped ? nums2 : nums1;
  const B = swapped ? nums1 : nums2;
  const m = A.length;
  const n = B.length;
  const left = Math.floor((m + n + 1) / 2);
  const cuts = [];
  for (let cut = 0; cut <= m; cut += 1) {
    const cutB = left - cut;
    if (cutB < 0 || cutB > n) { cuts.push({ cut, valid: null }); continue; }
    const leftA = cut === 0 ? Number.NEGATIVE_INFINITY : A[cut - 1];
    const rightA = cut === m ? Number.POSITIVE_INFINITY : A[cut];
    const leftB = cutB === 0 ? Number.NEGATIVE_INFINITY : B[cutB - 1];
    const rightB = cutB === n ? Number.POSITIVE_INFINITY : B[cutB];
    cuts.push({ cut, valid: leftA <= rightB && leftB <= rightA });
  }
  return { A, cuts };
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  // Implementation beats: the normal trace scene for this frame, one per beat.
  if (beat?.step) return <MedianScene run={run} step={beat.step} />;
  // Concept scenes use the current input when there is one, and an authored example otherwise.
  const example = run ? run.input : edgeExamples.oddTotal;
  const total = example.nums1.length + example.nums2.length;

  if (id === 'input-output') return <>
    <p>Two sorted lists are the input. Each may be empty, but not both.</p>
    <ExampleBoard example={run ? run.input : edgeExamples.oddTotal} />
  </>;

  if (id === 'expected-answer') return <>
    <p>{run ? 'For the current input, the answer is the median read from the middle of the combined order.' : 'For the example below, the answer is read from the middle of the combined order.'}</p>
    <Combined nums1={example.nums1} nums2={example.nums2} hot={middleIndices(total)} />
    <output aria-label="Expected answer">{run ? String(run.result) : 'Run an input to see the answer.'}</output>
  </>;

  if (id === 'median-rule') return <>
    <p>The median is read from the combined sorted order. Here it is the middle value of an odd count.</p>
    <ExampleBoard example={edgeExamples.oddTotal} />
  </>;

  if (EDGE_EXAMPLE[id]) return <>
    <p role="note">{beat?.narration}</p>
    <ExampleBoard example={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;

  if (id === 'sorted-halves') return <>
    <p>{beat?.narration}</p>
    <Lists nums1={example.nums1} nums2={example.nums2} captions1={ends(example.nums1)} captions2={ends(example.nums2)} />
  </>;

  if (id === 'cut-not-value') {
    const first = buildTrace(example).frames.find(frame => frame.phase === 'partition');
    const A = first.swapped ? example.nums2 : example.nums1;
    const B = first.swapped ? example.nums1 : example.nums2;
    return <>
      <p>{beat?.narration}</p>
      <Tape title={`A = ${first.searchName}, first cut`} values={A} cut={first.cutA} />
      <Tape title={`B = ${first.otherName}, derived cut`} values={B} tone={TONE.two} cut={first.cutB} />
      <output aria-label="Cut sizes">{`cutA = ${first.cutA}, cutB = ${first.left} − ${first.cutA} = ${first.cutB}`}</output>
    </>;
  }

  if (id === 'valid-cut-test') {
    const frames = buildTrace(example).frames.filter(frame => frame.phase === 'evaluate');
    const valid = frames[frames.length - 1];
    const A = valid.swapped ? example.nums2 : example.nums1;
    const B = valid.swapped ? example.nums1 : example.nums2;
    return <>
      <p>{beat?.narration}</p>
      <Tape title="A at the valid cut" values={A} cut={valid.cutA} />
      <Tape title="B at the valid cut" values={B} tone={TONE.two} cut={valid.cutB} />
      <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
        <Check leftLabel="leftA" leftValue={valid.leftA} rightLabel="rightB" rightValue={valid.rightB} ok={valid.conditionA} />
        <Check leftLabel="leftB" leftValue={valid.leftB} rightLabel="rightA" rightValue={valid.rightA} ok={valid.conditionB} />
      </div>
    </>;
  }

  if (id === 'merge-then-read') return <>
    <p>{beat?.narration}</p>
    <Combined nums1={example.nums1} nums2={example.nums2} hot={middleIndices(total)} />
  </>;

  if (id === 'two-pointer-walk') {
    const steps = walk(example.nums1, example.nums2, Math.floor(total / 2) + 1);
    return <>
      <p>{beat?.narration}</p>
      <Lists nums1={example.nums1} nums2={example.nums2}
        hot1={steps.filter(step => step.from === 'one').map(step => step.index)}
        hot2={steps.filter(step => step.from === 'two').map(step => step.index)} />
      <div aria-label="Pointer walk" style={stack}>
        <span style={caption}>Values taken in order, up to the middle position. The last one taken is highlighted.</span>
        <div style={row}>
          {steps.map((step, k) => <span key={k} style={{ ...cell, ...(k === steps.length - 1 ? TONE.hot : TONE[step.from]) }}>
            <small style={tiny}>{k + 1}</small>
            <b>{step.value}</b>
            <small style={tiny}>{`${step.from === 'one' ? 'nums1' : 'nums2'}[${step.index}]`}</small>
          </span>)}
        </div>
      </div>
    </>;
  }

  if (id === 'scan-every-cut') {
    const { A, cuts } = scanCuts(example.nums1, example.nums2);
    const validCount = cuts.filter(item => item.valid).length;
    return <>
      <p>{beat?.narration}</p>
      <Tape title="A, the shorter list" values={A} />
      <div aria-label="Cut scan" style={stack}>
        <span style={caption}>{`Each cut of A is tested in turn. ${validCount} of ${cuts.length} cuts pass.`}</span>
        <div style={row}>
          {cuts.map(item => <span key={item.cut} style={{ ...cell, ...(item.valid ? TONE.pass : TONE.plain) }}>
            <small style={tiny}>{`cut ${item.cut}`}</small>
            <b>{item.valid === null ? 'n/a' : item.valid ? 'valid' : 'fails'}</b>
          </span>)}
        </div>
      </div>
    </>;
  }

  if (id === 'chosen-strategy') {
    const frames = buildTrace(example).frames.filter(frame => frame.phase === 'partition');
    return <>
      <p>{beat?.narration}</p>
      {frames.map((frame, k) => {
        const A = frame.swapped ? example.nums2 : example.nums1;
        return <Tape key={k} title={`Test ${k + 1}: window ${frame.low} to ${frame.high}, cut at ${frame.cutA}`}
          values={A} cut={frame.cutA} range={[frame.low, frame.high]} />;
      })}
    </>;
  }

  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
