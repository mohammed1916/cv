import { useState } from 'react';
import IndexedSequence from '../../components/shared/IndexedSequence';
import StateFlowGraph from '../../components/shared/StateFlowGraph';
import { ALTERNATIVE_FLOWS } from './AlternativeFlows';
import AlternativeState from './AlternativeState';
import './AlternativeState.css';

// One illustration per alternative. Each draws the steps its own code takes, on the interactive view's array.
// The numbers come from the same rules as the code (checked against brute force for every input up to length 8).

// Non-overlapping 'H.H' windows, scanned left to right the way str.count does.
function sharedWindows(text) {
  const starts = [];
  for (let i = 0; i + 3 <= text.length; ) {
    if (text.slice(i, i + 3) === 'H.H') { starts.push(i); i += 3; } else i += 1;
  }
  return starts;
}

function ArrayRow({ label, cells, roleAt, active = -1 }) {
  return <IndexedSequence label={label} length={cells.length} valueAt={i => cells[i]} roleAt={roleAt} active={active}
    itemKey={i => `${label}-${i}`} />;
}

// Brute force: try every set of bucket cells among the empty cells; keep the valid ones; the smallest wins.
function BruteVisual({ input = 'H.H.' }) {
  const n = input.length;
  const empties = [...input].map((c, i) => (c === '.' ? i : -1)).filter(i => i >= 0);
  const rows = [];
  for (let mask = 0; mask < 1 << empties.length; mask++) {
    const chosen = new Set(empties.filter((_, k) => mask & (1 << k)));
    const valid = [...input].every((c, i) => c !== 'H' || [i - 1, i + 1].some(j => chosen.has(j)));
    rows.push({ chosen, valid, count: chosen.size });
  }
  const best = Math.min(...rows.filter(r => r.valid).map(r => r.count));
  const shown = rows.slice(0, 8);
  return <div className="alt-viz">
    <p className="alt-viz__note">Every subset of empty cells is tried. A subset is valid when every H has a bucket beside it. The smallest valid subset is the answer.</p>
    {shown.map((row, k) => <div key={k} className="alt-viz__row" data-valid={row.valid} data-best={row.valid && row.count === best}>
      <ArrayRow label={`Subset ${k + 1}`} cells={[...input]} active={-1}
        roleAt={i => (input[i] === 'H' ? 'hamster' : row.chosen.has(i) ? 'bucket' : '')} />
      <small>{row.valid ? `valid, ${row.count} bucket${row.count === 1 ? '' : 's'}` : 'some hamster has no bucket'}{row.valid && row.count === best ? ' → smallest' : ''}</small>
    </div>)}
    {rows.length > shown.length && <small className="alt-viz__note">{rows.length - shown.length} more subsets not drawn.</small>}
    <output>Answer: {best}</output>
  </div>;
}

// Padded: add an H at each end, so an edge hamster looks like any other. Count the H's, subtract the shared H.H pairs.
function PaddedVisual({ input = 'H.H.H' }) {
  const text = `H${input}H`;
  const windows = sharedWindows(input);
  const hits = new Set(windows.flatMap(start => [start, start + 1, start + 2].map(i => i + 1)));
  const hCount = [...input].filter(c => c === 'H').length;
  const answer = hCount - windows.length;
  return <div className="alt-viz">
    <p className="alt-viz__note">The padded H at each end is a sentinel (grey). Each shared H.H pair is one bucket saved.</p>
    <ArrayRow label="Padded string" cells={[...text]} roleAt={i => (i === 0 || i === text.length - 1 ? 'pad' : hits.has(i) ? 'pair · focus' : text[i] === 'H' ? 'hamster' : 'empty')} />
    <output>{hCount} hamsters − {windows.length} shared pair{windows.length === 1 ? '' : 's'} = {answer}</output>
    {answer < 0 && <small>HHH in the padded text → -1</small>}
  </div>;
}

// Constant memory: no copy; check the first and last two cells for an edge failure, then count H and H.H.
function ConstantVisual({ input = 'H.H.H' }) {
  const edgeFail = input.includes('HHH') || input.slice(0, 2) === 'HH' || input.slice(-2) === 'HH';
  const hCount = [...input].filter(c => c === 'H').length;
  const pairs = sharedWindows(input).length;
  const edge = i => i < 2 || i >= input.length - 2;
  return <div className="alt-viz">
    <p className="alt-viz__note">Only the two ends and two counters are used. The input is never copied.</p>
    <ArrayRow label="Input (ends checked)" cells={[...input]} roleAt={i => (edge(i) ? 'checked · focus' : input[i] === 'H' ? 'hamster' : 'empty')} />
    <div className="alt-viz__counters">
      <span>H = {hCount}</span><span>H.H = {pairs}</span><span>edge failure: {edgeFail ? 'yes' : 'no'}</span>
    </div>
    <output>{edgeFail ? -1 : hCount - pairs}</output>
  </div>;
}

// One expression: the padded text, the HHH search and the count, all at once.
function OnelinerVisual({ input = 'H.H.H' }) {
  const text = `H${input}H`;
  const hasTriple = text.includes('HHH');
  const answer = hasTriple ? -1 : [...input].filter(c => c === 'H').length - sharedWindows(input).length;
  return <div className="alt-viz">
    <p className="alt-viz__note">The padded text is searched for HHH; if it is not there, the count is the same as the padded method.</p>
    <ArrayRow label="Padded string" cells={[...text]} roleAt={i => (i === 0 || i === text.length - 1 ? 'pad' : text[i] === 'H' ? 'hamster' : 'empty')} />
    <output>{hasTriple ? 'HHH found → -1' : `no HHH → count = ${answer}`}</output>
  </div>;
}

const VISUALS = { 'alt-brute': BruteVisual, 'alt-padded': PaddedVisual, 'alt-constant': ConstantVisual, 'alt-oneliner': OnelinerVisual };

// Each alternative draws its own state graph below its array, with the route it takes highlighted.
// Back/Next step through the traced route: the active node, the highlighted arrows and the state panel move together.
// The route and states are from the example in alternatives.py, so the panel shows that run.
export default function AlternativeVisual({ id, input }) {
  const Visual = VISUALS[id];
  const flow = ALTERNATIVE_FLOWS[id];
  const last = flow ? flow.route.length - 1 : 0;
  const [step, setStep] = useState(last);
  if (!Visual) return null;
  const current = Math.min(step, last);
  return <div style={{ display: 'grid', gap: 12, width: '100%' }}>
    <Visual input={input} />
    {flow && <div className="alt-step">
      <div className="alt-step__bar">
        <button type="button" onClick={() => setStep(s => Math.max(0, Math.min(s, last) - 1))} disabled={current <= 0}>Back</button>
        <button type="button" onClick={() => setStep(s => Math.min(last, Math.min(s, last) + 1))} disabled={current >= last}>Next</button>
        <small>Step {current + 1} of {last + 1} on the example {flow.example}</small>
      </div>
      <div className="alt-step__body">
        <StateFlowGraph nodes={flow.nodes} edges={flow.edges} width={flow.width} height={flow.height}
          active={flow.route[current]} route={flow.route.slice(0, current + 1)} label={`State graph for ${id}`} />
        <AlternativeState state={flow.states[current]} step={current} total={last + 1}
          nodeLabel={flow.nodes.find(node => node.id === flow.route[current])?.title} />
      </div>
    </div>}
  </div>;
}
