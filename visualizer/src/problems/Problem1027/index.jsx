import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm'

const definition = {
  parse: parseInput, build: buildTrace, code, python, pythonLineMap, phases,
  inputLabel: 'Integers (JSON array)',
  url: 'https://leetcode.com/problems/longest-arithmetic-subsequence/',
  complexity: 'O(n²) pairs with a map per index: O(n²) time and space in this trace.',
  question: "Find the length of the longest subsequence whose consecutive gaps are all equal.",
  intuition: "We pair each end index with every earlier index and repeat until all pairs are checked. Each pair extends the best chain that already uses the same gap.",
  approaches: [
    { name: "DP over last index and difference", intuition: "For each index and each earlier index, store the best length ending there for the gap between them.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Run of four', input: '[2,4,7,10,13,5]' },
    { label: 'Descending', input: '[9,6,3,0,-4]' },
    { label: 'Mixed', input: '[1,1,1,4,7,2]' },
    { label: 'Single value', input: '[7]' },
    { label: 'Equal values', input: '[4,4,4,4]' },
    { label: 'Forty extremes', input: '[10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000,10000,-10000]' },
    { label: 'Long run: 40 values', input: '[7638,6218,462,-416,4766,8278,4693,6841,5462,3793,-2425,-4583,-4708,-9009,8814,-6222,-2125,4449,-6625,-8142,-447,884,4796,6987,-1765,954,-9574,-5544,-1807,9433,-4853,-7421,-9100,-9465,-8196,-8860,8087,131,2355,-9602]' },
  ],
}

function LongestArithmetic() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => {
    const s = step.snapshot
    return <>
      <IndexedSequence label="Numbers" length={run.input.length} valueAt={k => run.input[k]} active={s.i} roleAt={k => (k === s.j ? 'j' : '')} />
      <p>Current pair: end index {s.i < 0 ? '—' : s.i}, earlier index {s.j < 0 ? '—' : s.j}. Best length so far: <strong>{s.best}</strong>.</p>
      <table>
        <caption>Best chain length for each end index and difference</caption>
        <thead><tr><th>End index</th><th>Value</th><th>Difference → length</th></tr></thead>
        <tbody>{s.table.map((entries, idx) => <tr key={idx} data-end={idx} aria-current={idx === s.i ? 'true' : undefined}>
          <th>{idx}</th><td>{run.input[idx]}</td>
          <td>{entries.length ? entries.map(e => `${e.diff} → ${e.len}`).join(', ') : 'none yet'}</td>
        </tr>)}</tbody>
      </table>
    </>
  }} renderReasoning={({ step }) => <>
    <p>Each end index keeps its own map from common difference to the longest chain that finishes there. A new pair can only extend chains with that same difference.</p>
    <p>The pair being checked is highlighted in the table; when a chain is extended, its length is one more than the stored value at the earlier index.</p>
    <p>{step.message}</p>
  </>} />
}

export default withProblemStory(LongestArithmetic, storyGuide);
