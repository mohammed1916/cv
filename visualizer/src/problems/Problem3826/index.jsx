import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3826,
  phases: [
    { id: 'table', label: 'Table', description: 'Start with zero blocks covering zero numbers.' },
    { id: 'cell', label: 'Cell', description: 'Each entry tries every place to start its last block.' },
    { id: 'done', label: 'Result', description: 'The full answer sits in the last cell of the last row.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers 1 to 9) and k',
  url: 'https://leetcode.com/problems/minimum-partition-score/',
  complexity: 'O(k * n^2) time and O(k * n) space; prefix sums make each block cost constant time.',
  question: "Split a list into exactly k contiguous blocks with the smallest total triangular-number cost.",
  approaches: [
    { name: "Layered prefix dynamic programme", intuition: "Use a table over prefixes and block counts, with prefix sums giving each block's cost.", time: "O(k * n^2)", space: "O(k * n)" },
  ],
  examples: [
    { label: 'Two blocks', input: '{"nums":[4,2,3,1],"k":2}' },
    { label: 'One block', input: '{"nums":[1,2,3],"k":1}' },
    { label: 'One value', input: '{"nums":[5],"k":1}' },
    { label: 'Equal values', input: '{"nums":[3,3,3],"k":3}' },
    { label: 'Alternating extremes', input: '{"nums":[9,1,9,1,9,1,9,1],"k":8}' },
    { label: 'Long run: 8 values', input: '{"nums":[5,6,2,5,4,1,1,5],"k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const n = run.input.nums.length
    // The last block being priced holds nums[cut] through nums[end - 1]; l and r mark its ends.
    const priced = index => step.layer > 0 && step.cut >= 0 && index >= step.cut && index < step.end
    return <>
      <IndexedSequence label="nums (l and r bound the last block being priced)" length={n} active={step.layer > 0 && step.end > 0 ? step.end - 1 : -1}
        valueAt={index => run.input.nums[index]}
        roleAt={index => !priced(index) ? '' : index === step.cut ? 'l' : index === step.end - 1 ? 'r' : 'in block'} />
      <table aria-label="Best scores table">
        <caption>Best score with j blocks (rows) over the first i numbers (columns)</caption>
        <thead><tr><th>j \ i</th>{step.dp[0].map((_, i) => <th key={i}>{i}</th>)}</tr></thead>
        <tbody>{step.dp.map((row, j) => <tr key={j}>
          <th>{j}</th>{row.map((v, i) => <td key={i} data-current={step.layer === j && step.end === i ? 'yes' : undefined} data-source={step.layer - 1 === j && step.cut === i ? 'yes' : undefined}>{v === null ? '∞' : v}</td>)}
        </tr>)}</tbody>
      </table>
      <output aria-label="Current cell">{step.message}</output>
      {step.split && <p aria-label="Blocks chosen">Blocks: {step.split.map(b => `[${b.join(', ')}]`).join(' ')}</p>}
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumPartitionScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A block with sum s costs s(s+1)/2, and prefix sums give any block sum at once.</p>
    <p>Each row only depends on the row before it, so the table is filled one block count at a time and the last cell holds the answer.</p>
    <p>On a cell, l and r mark the last block being priced; the cut is the column that the best previous row ends at.</p>
  </>} />
}
