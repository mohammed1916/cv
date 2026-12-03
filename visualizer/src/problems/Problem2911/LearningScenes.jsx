import { useState } from 'react';
import { python } from './algorithm';
import SemiPalindromeScene from './SemiPalindromeScene';
import { semiPalindromeTutorial } from './tutorial';

const Letters = ({ text }) => <div className="guided-learning__letters">{[...text].map((letter, i) => <b key={i}>{letter}</b>)}</div>;
const Pieces = ({ pieces }) => <div className="guided-learning__pieces">{pieces.map((text, i) => <div className="guided-learning__piece" key={i}><Letters text={text} /></div>)}</div>;

// Cheapest semi-palindrome for one piece: the divisor with the fewest mirrored mismatches,
// and the target text after changing the left-hand letter of each mismatched pair to match its partner.
function bestSemiPalindrome(text) {
  let best = null;
  for (let d = 1; d < text.length; d++) {
    if (text.length % d) continue;
    const target = [...text];
    let cost = 0;
    for (let r = 0; r < d; r++) {
      const idx = [];
      for (let i = r; i < text.length; i += d) idx.push(i);
      for (let a = 0, b = idx.length - 1; a < b; a++, b--) {
        if (text[idx[a]] !== text[idx[b]]) { cost++; target[idx[a]] = text[idx[b]]; }
      }
    }
    if (!best || cost < best.cost) best = { d, cost, target };
  }
  return best ?? { d: null, cost: 0, target: [...text] };
}

// Before and after for every piece: changed letters are highlighted, so each replacement is visible.
function TransformationView({ run }) {
  const rows = run.frames.at(-1).partitions.map(piece => ({ text: piece.text, ...bestSemiPalindrome(piece.text) }));
  const total = rows.reduce((sum, row) => sum + row.cost, 0);
  const Line = ({ chars, reference }) => <div className="transform__line">{chars.map((letter, i) => <b key={i} className={letter !== reference[i] ? 'is-changed' : undefined}>{letter}</b>)}</div>;
  return <div className="transform">
    <p>Input <Letters text={run.input.s} /> is cut into {rows.length} pieces. Each piece is changed into the nearest semi-palindrome; changed letters are highlighted.</p>
    {rows.map((row, i) => <div className="transform__row" key={i}>
      <small>Piece {i + 1} · mirror groups of {row.d ?? '-'} · {row.cost} replacement{row.cost === 1 ? '' : 's'}</small>
      <div className="transform__pair"><span>Before</span><Line chars={[...row.text]} reference={row.target} /></div>
      <div className="transform__pair"><span>After</span><Line chars={row.target} reference={[...row.text]} /></div>
    </div>)}
    <output>Total replacements: {rows.map(row => row.cost).join(' + ')} = {total}</output>
  </div>;
}

function PartitionExperiment({ run }) {
  const { s, k } = run.input;
  const [cut, setCut] = useState(Math.min(2, s.length - 1));
  const optimum = run.frames.at(-1).partitions;
  const pieces = k === 1 ? [s] : [s.slice(0, cut), s.slice(cut)];
  return <><p>Current target: {k} pieces. Explore a candidate cut independently of the walkthrough.</p>
    {k > 1 && <label>First cut: {cut}<input aria-label="Partition boundary" type="range" min="1" max={s.length - 1} value={cut} onChange={e => setCut(Number(e.target.value))} /></label>}
    <Pieces pieces={pieces} /><output>{pieces.length !== k ? `This has ${pieces.length} pieces, but we need ${k}. More cuts are required.` : pieces.some(piece => piece.length < 2) ? 'Invalid: a piece has fewer than two characters.' : 'Valid structure. The mirrored groups still need checking.'}</output>
    <p>A valid structure for this input:</p><Pieces pieces={optimum.map(piece => piece.text)} />
    <p>Invalid structure: {s[0]} | {s.slice(1)} includes a one-character piece.</p></>;
}
function DivisorExperiment({ run }) {
  const s = run.input.s;
  const divisors = Array.from({ length: s.length - 1 }, (_, i) => i + 1).filter(d => s.length % d === 0);
  const [d, setD] = useState(1);
  const [observed, setObserved] = useState(false);
  const frame = run.frames.find(f => f.kind === 'store' && f.left === 0 && f.right === s.length && f.d === d);
  return <><p>Explore the whole input as one candidate substring; the final partition still needs {run.input.k} pieces.</p>
    <label>Divisor d <select value={d} onChange={e => { setD(Number(e.target.value)); setObserved(false); }}>{divisors.map(value => <option key={value}>{value}</option>)}</select></label>
    <div className="guided-learning__pieces">{Array.from({ length: d }, (_, r) => <div className="guided-learning__piece" key={r}><small>Remainder {r}</small><Letters text={[...s].filter((_, i) => i % d === r).join('')} /></div>)}</div>
    <button onClick={() => setObserved(true)}>Compare mirrored pairs</button>{observed && <p role="status">{frame?.divisorCost} mismatched pairs → {frame?.divisorCost} replacements for d = {d}.</p>}
    <p>Valid divisors: {divisors.join(', ')}. d = {s.length} is invalid because the divisor must be smaller than the substring.</p></>;
}
const alternatives = {
  'brute-force': ['Brute force', ['ab | cd | efgh', 'ab | cde | fgh', 'ab | cdef | gh'], 'The prefix ab is converted again for each complete partition. The number of legal partitions grows combinatorially.'],
  'memoized-recursion': ['Memoized recursion', ['solve(prefix 4, 2 pieces)', 'solve(prefix 5, 2 pieces)', 'cached prefix result → reuse'], 'Cache (prefix length, piece count). This avoids repeating partition subproblems, but computing every candidate substring on demand can still repeat character comparisons.'],
  'cost-precomputation': ['Cost precomputation + DP', ['abcdef: compare b ↔ e, c ↔ d', 'bcde: compare b ↔ e, c ↔ d again', 'cost table → partition DP'], 'Each substring cost is stored once, but independent substring checks revisit the same inner pairs.'],
  'rolling-recurrence': ['Rolling recurrence + DP', ['bcde: store inner cost', 'abcdef: reuse bcde + compare a ↔ f', 'rotate buffers → reuse storage'], 'Reuse inner costs for the same divisor, then reuse prefix costs. More indexing and buffer bookkeeping are needed.'],
};
function Module({ id, run }) {
  const source = python.split('\n');
  const partition = source.findIndex(line => line.includes('    INF ='));
  const cost = source.findIndex(line => line.includes('    for d in'));
  const isCost = id === 'cost-module';
  const isResult = id === 'result-module';
  const snippet = isCost ? source.slice(cost, partition) : isResult ? source.slice(source.findIndex(line => line.includes('    return previous'))) : source.slice(partition, source.findIndex(line => line.includes('    return previous')));
  const result = run.frames.at(-1);
  return <><p><strong>Input:</strong> {isCost ? `s = "${run.input.s}"` : isResult ? `Final partition row, k = ${run.input.k}, n = ${run.input.s.length}` : `Substring cost matrix and k = ${run.input.k}`}</p><h3>{isCost ? 'Compute the cheapest conversion for each substring' : isResult ? 'Read the answer for the entire string' : 'Combine substring costs into exactly k pieces'}</h3><p>{isCost ? 'For each proper divisor, grow block counts, reuse the inner layer, add outer mismatches and keep the minimum. Rotate three buffer references after each layer.' : isResult ? 'The final row represents exactly k pieces. Its n entry covers all characters.' : 'Start with previous[0] = 0. Try every legal final cut; add the earlier prefix cost to the last piece cost. Each piece needs at least two characters.'}</p><pre><code>{snippet.join('\n').trimEnd()}</code></pre><strong>Output</strong>{isCost ? <div className="guided-learning__pieces">{result.partitions.map(piece => [piece.start, piece.end]).map(([a,b]) => <div className="guided-learning__piece" key={`${a}:${b}`}>{run.input.s.slice(a,b)} → {result.costTable[a][b]}</div>)}</div> : <p>{isResult ? `Answer = ${run.result}` : `Final row: dp[${run.input.k}][${run.input.s.length}] = ${run.result}. Pass the full-string entry to the result module.`}</p>}</>;
}
// Why replacement is needed: take one piece, find a mismatched mirror pair for its best divisor, and show the fix.
function WhyReplace({ run }) {
  const partitions = run.frames.at(-1).partitions;
  const text = (partitions.find(piece => piece.cost > 0) ?? partitions[0]).text;
  const best = bestSemiPalindrome(text);
  let pair = null;
  if (best.d) {
    outer: for (let r = 0; r < best.d; r++) {
      const idx = [];
      for (let i = r; i < text.length; i += best.d) idx.push(i);
      for (let a = 0, b = idx.length - 1; a < b; a++, b--) {
        if (text[idx[a]] !== text[idx[b]]) { pair = [idx[a], idx[b]]; break outer; }
      }
    }
  }
  return <div className="transform">
    <p>The piece <b>{text}</b> is valid only if, for some divisor d, every mirrored pair in each group matches. Letters cannot be moved, inserted or removed, so a mismatched pair has to change.</p>
    {pair
      ? <p>With d = {best.d}, positions {pair[0]} and {pair[1]} hold "{text[pair[0]]}" and "{text[pair[1]]}". They differ, so one of them must be replaced.</p>
      : <p>This piece already matches for d = {best.d}. No replacement is needed.</p>}
    <div className="transform__row">
      <div className="transform__pair"><span>Before</span><div className="transform__line">{[...text].map((letter, i) => <b key={i} className={pair?.includes(i) ? 'is-changed' : undefined}>{letter}</b>)}</div></div>
      <div className="transform__pair"><span>After</span><div className="transform__line">{[...best.target].map((letter, i) => <b key={i} className={letter !== text[i] ? 'is-changed' : undefined}>{letter}</b>)}</div></div>
    </div>
    <small>{best.cost} replacement{best.cost === 1 ? '' : 's'} for this piece.</small>
  </div>;
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  const result = run.frames.at(-1);
  const focus = beat?.step ? semiPalindromeTutorial({ run, step: beat.step }).focus : null;
  if (id.endsWith('-module')) return <><Module id={id} run={run} />{focus && <SemiPalindromeScene focus={focus} />}</>;
  if (focus) return <SemiPalindromeScene focus={focus} />;
  if (id === 'partition-count') return <PartitionExperiment run={run} />;
  if (id === 'minimum-length') {
    const { s, k } = run.input;
    const needed = 2 * k;
    return <><p>{k} pieces need at least {needed} characters, each piece at least 2. This input has {s.length}, so {s.length >= needed ? 'it has room for the pieces.' : 'it cannot be split this way.'}</p>
      <Letters text={s} />
      <p>A one-character piece has no divisor smaller than its length, so it can never be a semi-palindrome. Here the cut leaves a single letter alone:</p>
      <Pieces pieces={[s.slice(0, 1), s.slice(1)]} />
      <output role="status">{s.length >= 2 ? `"${s[0]}" alone is invalid. Every piece needs at least two characters.` : 'The input is too short for two pieces.'}</output></>;
  }
  if (id === 'semi-palindrome-definition') return <DivisorExperiment run={run} />;
  if (id === 'input-output') return <><p>Input string and k. The solver cuts it into {run.input.k} pieces; the next scene changes each piece.</p><Letters text={run.input.s} /><p>k = {run.input.k}</p><Pieces pieces={result.partitions.map(piece => piece.text)} /></>;
  if (id === 'expected-transformation') return <TransformationView run={run} />;
  if (id === 'why-replace') return <WhyReplace run={run} />;
  if (id === 'replacement-rules') {
    const pair = run.frames.find(frame => frame.kind === 'pair' && frame.mismatch) || run.frames.find(frame => frame.kind === 'pair');
    return <><SemiPalindromeScene focus={semiPalindromeTutorial({ run, step: pair }).focus} /><p>Only replacements are allowed. Inserting, deleting or reordering characters is invalid.</p></>;
  }
  if (alternatives[id]) return <><h3>{alternatives[id][0]}</h3><Letters text={run.input.s} /><p>Follow the next narrated steps to see candidate cuts for this input.</p></>;
  return <div className="guided-learning__pieces">{[['Repeated character comparisons','Reuse inner substring costs'],['Unneeded retained layers','Rotate three buffers'],['Repeated partition costs','Reuse optimal prefix costs']].map(([problem, solution]) => <div className="guided-learning__piece" key={problem}><strong>{problem}</strong><span>↓ {solution}</span></div>)}</div>;
}

// Learning beats are selected from the same input-specific trace as the walkthrough.
// No second conversion solver and no fixed-example narration.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const { s, k } = run.input;
  const result = run.frames.at(-1);
  const select = predicate => run.frames.filter(predicate);
  const match = {
    'residue-grouping': f => f.kind === 'offset-start',
    'mirrored-pairs': f => f.kind === 'pair',
    'divisor-selection': f => f.kind === 'store',
    'repeated-inner-work': f => f.kind === 'recurrence',
    'repeated-prefix-work': f => f.kind === 'dpCandidate',
    'cost-module': f => ['recurrence','pair','store','rotate'].includes(f.kind),
    'partition-module': f => ['dpSetup','dpCandidate','dpStore'].includes(f.kind),
    'result-module': f => f.kind === 'result',
  }[scene.id];
  if (match) return select(match).map(step => {
    const lesson = semiPalindromeTutorial({ run, step });
    return { title: lesson.title, narration: `${lesson.reason} ${step.message}`, step };
  });
  const parts = result.partitions.map(p => p.text).join(' | ');
  const descriptions = {
    'input-output': [`Input: ${s}`, `We need exactly ${k} pieces from these ${s.length} characters. The output is the smallest number of character replacements.`],
    'expected-transformation': [`An optimal partition: ${parts}`, `The answer is ${run.result}. ${result.partitions.map(p => `${p.text} needs ${p.cost} changes`).join('. ')}.`],
    'partition-count': ['Use exactly the requested number of pieces', `For this input, exactly ${k} nonempty contiguous pieces must cover ${s}, in order, without gaps or overlaps.`],
    'minimum-length': ['Each piece needs at least two characters', `A one-character piece has no positive divisor smaller than its length. ${k} pieces therefore need at least ${2*k} characters; this input has ${s.length}.`],
    'semi-palindrome-definition': ['Group by a proper divisor', 'Choose a positive divisor d smaller than the piece length. Every group of indices with the same remainder modulo d must read the same forward and backward.'],
    'why-replace': ['Why a change is needed', 'A piece is valid only when every mirrored pair matches for some divisor d. Letters cannot be moved, so a mismatched pair must have one letter replaced. Each replacement adds one to the cost.'],
    'replacement-rules': ['Replace characters only', 'Every mismatched mirrored pair costs one replacement. You cannot insert, delete, or reorder characters. Matching pairs cost zero.'],
    'compare-approaches': ['Match each repeated task to reuse', 'Reuse inner comparisons with a recurrence, reuse storage with rotating buffers, and reuse the best earlier partitions with dynamic programming.'],
    'selected-strategy': ['Connect conversion to partitioning', `First store substring conversion costs. Then combine them into exactly ${k} pieces. For ${s}, the final answer is ${run.result}.`],
  };
  if (alternatives[scene.id]) {
    const [title, , explanation] = alternatives[scene.id];
    const candidates = select(f => f.kind === 'dpCandidate');
    return [{ title, narration: explanation }, ...candidates.map(step => ({ title: `${title}: try ${s.slice(step.start,step.end)}`, narration: `${step.message} ${explanation}`, step }))];
  }
  const [title, narration] = descriptions[scene.id] || [scene.title, scene.title];
  return [{ title, narration }, { title: 'Observe the current input', narration: `${narration} An optimal partition is ${parts}.`, step: scene.id === 'expected-transformation' ? result : undefined }];
}
