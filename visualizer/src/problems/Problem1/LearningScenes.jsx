// Scenes for the guided story. Every picture is drawn from the run data or from an authored example.
import { edgeExamples, solveExample } from './learningSteps';
import { phases as tracePhases } from './algorithm';
export { getLearningSteps } from './learningSteps';

const cell = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Cell looks: focus is the highlighted position, soft is a position being compared, plain is everything else.
const tone = {
  focus: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, borderColor: 'var(--primary)' },
  soft: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed', borderColor: 'var(--primary)' },
  plain: { background: 'var(--surface2)', color: 'var(--text)', borderColor: 'var(--border)' },
};

// The array as cells with their indices. roles maps an index to focus or soft; captions adds a small line under a cell.
function ArrayStrip({ nums, roles = {}, captions, label = 'Array' }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {nums.map((num, index) => <span key={index} style={{ ...cell, ...tone[roles[index] ?? 'plain'], display: 'inline-grid', justifyItems: 'center', minWidth: 36 }}>
      <small>{index}</small>
      <strong>{num}</strong>
      {captions && <small>{captions[index]}</small>}
    </span>)}
  </div>;
}

// The map of values already stored, as value to index chips.
function SeenChips({ seen }) {
  return <div aria-label="Map of earlier values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {seen.length ? seen.map(row => <span key={`${row.value}-${row.index}`} style={cell}>{row.value} → {row.index}</span>) : <em>empty map</em>}
  </div>;
}

// The roles that mark a pair of indices as the focus.
function pairRoles(pair) {
  const roles = {};
  (pair ?? []).forEach(index => { roles[index] = 'focus'; });
  return roles;
}

// A small array drawing with each index, plus the answer for that example.
function ExampleRow({ example, roles, caption }) {
  const answer = solveExample(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ArrayStrip nums={example.nums} roles={roles ?? pairRoles(answer)} label={`${example.label} array`} />
    <small>target {example.target}</small>
    {caption && <p>{caption}</p>}
    <output aria-label="Answer for this example">{answer ? `Indices [${answer.join(', ')}] add to ${example.target}.` : `No pair reaches ${example.target}, so the answer is none.`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation, drawn on the run's own array.
function StepState({ step, run }) {
  const { seen = [], current, need, pair } = step.snapshot ?? {};
  const nums = run?.input?.nums ?? [];
  const roles = {};
  if (typeof current === 'number') roles[current] = 'focus';
  const match = need !== null && need !== undefined ? seen.find(row => row.value === need) : undefined;
  if (match) roles[match.index] = 'soft';
  Object.assign(roles, pairRoles(pair));
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ArrayStrip nums={nums} roles={roles} label="Input array with the current position" />
    {current !== null && current !== undefined && <small>position {current}{need !== null && need !== undefined ? ` · needs ${need}` : ''}</small>}
    <SeenChips seen={seen} />
    {pair && <output aria-label="Pair">{`Indices [${pair.join(', ')}]`}</output>}
  </div>;
}

// Every pair of positions i < j, with its sum. Matching sums are bold, and the returned pair is filled.
function PairGrid({ nums, target, answer }) {
  return <table aria-label="Every pair of positions" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 11 }}>
    <tbody>
      {nums.map((a, i) => <tr key={i}>
        {nums.map((b, j) => {
          if (j <= i) return <td key={j} style={{ width: 30, height: 22 }} />;
          const sum = a + b;
          const hit = sum === target;
          const chosen = answer && answer[0] === i && answer[1] === j;
          return <td key={j} title={`${i} and ${j}: ${a} + ${b} = ${sum}`} style={{
            width: 30, height: 22, textAlign: 'center', border: '1px solid var(--border)', fontWeight: hit ? 700 : 400,
            background: chosen ? 'var(--primary)' : 'var(--surface2)', color: chosen ? 'var(--on-primary, #fff)' : 'var(--text)',
          }}>{sum}</td>;
        })}
      </tr>)}
    </tbody>
  </table>;
}

// Two bars: the work of checking every pair against the number of elements the single pass reads.
function CostBars({ nums, scanned }) {
  const n = nums.length;
  const brute = n * (n - 1) / 2;
  const max = Math.max(brute, scanned, 1);
  const rows = [['Every pair checked', brute], ['Elements read once', scanned]];
  return <div aria-label="Work comparison" style={{ display: 'grid', gap: 6, width: '100%', maxWidth: 360 }}>
    {rows.map(([label, count]) => <div key={label}>
      <small>{label}: {count}</small>
      <div style={{ height: 10, background: 'var(--surface2)', borderRadius: 4, border: '1px solid var(--border)' }}>
        <div style={{ height: '100%', width: `${(count / max) * 100}%`, background: 'var(--primary)', borderRadius: 4 }} />
      </div>
    </div>)}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const example = (key) => edgeExamples.find(item => item.id === key);
  const frames = run?.frames ?? [];
  const nums = run?.input?.nums ?? example('pair').nums;
  const target = run?.input?.target ?? example('pair').target;
  const answer = run?.result ?? null;

  if (id === 'input-output') return <>
    <p>The input is a JSON object with nums and target. The output is one pair of indices, or none.</p>
    <ArrayStrip nums={nums} label="Input array" />
    <small>target {target}</small>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <ArrayStrip nums={nums} roles={pairRoles(answer)} label="Input array with the answer" />
    <output aria-label="Expected answer">{answer ? `Indices [${answer.join(', ')}]` : 'none'}</output>
  </>;
  if (id === 'pair-rule') return <>
    <p>Two positions must be different, and their values must sum to the target. Equal values at different positions are allowed.</p>
    <ArrayStrip nums={example('equal').nums} roles={{ 0: 'focus', 2: 'focus' }} captions={['allowed', '', 'allowed']} label="Allowed pair" />
    <ArrayStrip nums={example('equal').nums} roles={{ 0: 'soft' }} captions={['same index', '', '']} label="Not allowed: one position with itself" />
  </>;
  if (id === 'edge-minimum-length') return <ExampleRow example={example('pair')} />;
  if (id === 'edge-equal-values') return <ExampleRow example={example('equal')} />;
  if (id === 'edge-index-reuse') return <ExampleRow example={example('reuse')} roles={{ 0: 'soft' }}
    caption="Index 0 holds 4 and would need another 4. There is only one copy, so it cannot pair with itself." />;
  if (id === 'edge-zero-negative') return <ExampleRow example={example('zeroNegative')} />;
  if (id === 'edge-no-pair') return <ExampleRow example={example('noPair')} />;
  if (id === 'edge-late-pair') return <ExampleRow example={example('late')} />;
  if (id === 'edge-answer-order') return <ExampleRow example={example('pair')} />;
  if (id === 'edge-rejected-input') return <>
    <ArrayStrip nums={[7]} roles={{ 0: 'soft' }} captions={['one value']} label="Rejected input with one value" />
    <p role="note">An array with fewer than two values is rejected by the input check, so the scan never starts.</p>
  </>;

  if (id === 'scan-once') {
    const reads = frames.filter(frame => frame.phase === 'loop').map(frame => frame.snapshot.current);
    const order = []; reads.forEach((index, read) => { order[index] = `read ${read + 1}`; });
    return <>
      <p>Each position is read exactly once, from left to right.</p>
      <ArrayStrip nums={nums} captions={order} label="Read order" />
    </>;
  }
  if (id === 'complement-memory') {
    const captions = [];
    frames.filter(frame => frame.phase === 'calc').forEach(frame => { captions[frame.snapshot.current] = `needs ${frame.snapshot.need}`; });
    return <>
      <p>Each value looks up the partner it needs, which is target minus that value.</p>
      <ArrayStrip nums={nums} captions={captions} label="Partner needed by each value" />
      <small>target {target}</small>
    </>;
  }
  if (id === 'store-after-check') {
    const first = frames.slice(1, 5);
    return <>
      <p>For the first position, the check comes before the store.</p>
      <div aria-label="Order for the first position" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
        {first.map((frame, index) => <span key={index} style={cell}>{tracePhases.find(item => item.id === frame.phase)?.label ?? frame.phase}</span>)}
      </div>
      <ArrayStrip nums={nums} roles={{ 0: 'focus' }} label="First position" />
    </>;
  }
  if (id === 'brute-force-pairs') return <>
    <p>Each cell is one pair of positions with its sum. The grid grows with the square of the length.</p>
    <PairGrid nums={nums} target={target} answer={answer} />
  </>;
  if (id === 'sort-two-pointers') {
    const sorted = nums.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value);
    return <>
      <p>After sorting, the original positions are shown under each value.</p>
      <ArrayStrip nums={sorted.map(item => item.value)} captions={sorted.map(item => `was ${item.index}`)} label="Sorted values" />
    </>;
  }
  if (id === 'hash-map-single-pass') {
    const last = frames[frames.length - 1];
    return <>
      <p>The map holds the values stored when the scan ends.</p>
      <ArrayStrip nums={nums} roles={pairRoles(answer)} label="Input array" />
      <SeenChips seen={last?.snapshot?.seen ?? []} />
    </>;
  }
  if (id === 'chosen-strategy') {
    const scanned = frames.filter(frame => frame.phase === 'calc').length;
    return <>
      <p>The single pass does far less work than checking every pair.</p>
      <CostBars nums={nums} scanned={scanned} />
    </>;
  }

  if (beat?.step) return <StepState step={beat.step} run={run} />;
  if (id === 'pair-found') return <>
    <p role="status">No two values reached the target in this input, so this step does not run.</p>
    <ArrayStrip nums={nums} label="Input array" />
  </>;
  return null;
}
