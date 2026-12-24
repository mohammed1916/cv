import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3836,
  phases: [
    { id: 'cell', label: 'Cells', description: 'Each cell takes the better of skipping a number or ending a pair here.' },
    { id: 'done', label: 'Result', description: 'The last cell of the last layer is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums1, nums2 (1 to 5 integers from -9 to 9 each) and k',
  url: 'https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/',
  complexity: 'O(k * n * m) time and O(k * n * m) space for the full table shown.',
  question: "Choose exactly k index pairs that increase in both arrays so that the total score is as large as possible.",
  approaches: [
    { name: "Layered prefix table", intuition: "Use a table indexed by the pair count and the prefixes of both arrays.", time: "O(k * n * m)", space: "O(k * n * m)" },
  ],
  examples: [
    { label: 'Two pairs', input: '{"nums1":[2,4,1],"nums2":[3,1,5,2],"k":2}' },
    { label: 'Negatives', input: '{"nums1":[-4,1,-2],"nums2":[2,-1,3],"k":2}' },
    { label: 'One value each', input: '{"nums1":[0],"nums2":[0],"k":1}' },
    { label: 'Equal values', input: '{"nums1":[3,3],"nums2":[3,3],"k":2}' },
    { label: 'Extremes', input: '{"nums1":[9,9,9,9,9],"nums2":[-9,-9,-9,-9,-9],"k":5}' },
    { label: 'Long run: 5 values each', input: '{"nums1":[7,-6,0,-4,4],"nums2":[8,-3,9,8,-2],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    // The pair taken at (i - 1, j - 1) is highlighted in both lists, so the product is visible.
    const [pi, pj] = step.pair ?? [-1, -1]
    return <>
      <div className="pair-lists">
        <IndexedSequence label="nums1 (i = row)" length={run.input.nums1.length} active={step.i > 0 ? step.i - 1 : -1}
          valueAt={index => run.input.nums1[index]} roleAt={index => index === pi ? 'paired' : ''} />
        <IndexedSequence label="nums2 (j = column)" length={run.input.nums2.length} active={step.j > 0 ? step.j - 1 : -1}
          valueAt={index => run.input.nums2[index]} roleAt={index => index === pj ? 'paired' : ''} />
      </div>
      <table aria-label={`Best score layer ${step.layer}`}>
        <caption>Layer {step.layer}: rows are prefixes of nums1, columns are prefixes of nums2</caption>
        <thead><tr><th>i \ j</th>{step.grid[0].map((_, j) => <th key={j}>{j}</th>)}</tr></thead>
        <tbody>{step.grid.map((row, i) => <tr key={i}><th>{i}</th>{row.map((v, j) => <td key={j}
          data-current={step.i === i && step.j === j ? 'yes' : undefined}
          data-pair={step.pair && step.pair[0] + 1 === i && step.pair[1] + 1 === j ? 'yes' : undefined}>{v === null ? '–' : v}</td>)}</tr>)}</tbody>
      </table>
      <output aria-label="Current cell">{step.message}{step.pair ? ` · pair (${step.pair[0]}, ${step.pair[1]}) taken` : ''}</output>
      <p>Input: nums1 = [{run.input.nums1.join(', ')}], nums2 = [{run.input.nums2.join(', ')}], k = {run.input.k}</p>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumScoreExactlyKPairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A chain of pairs with increasing indices in both lists can be built from smaller chains: either a list has no more pairs to use, or the last pair ends exactly at the current indices.</p>
    <p>The layer for t pairs depends only on the layer for t - 1, so each layer is one sweep over the grid.</p>
  </>} />
}
