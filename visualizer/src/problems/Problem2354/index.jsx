import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import PairGridView from './PairGridView'

const definition = {
  phases: [
    { id: 'start', label: 'Distinct values', description: 'Only distinct values of nums can form pairs.' },
    { id: 'tally', label: 'Tally bits', description: 'Count distinct values for each number of set bits.' },
    { id: 'pair', label: 'Combine', description: 'Pair every bit count x with every bit count y that is large enough.' },
    { id: 'done', label: 'Complete', description: 'Report the number of excellent pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Positive integers and k as JSON, e.g. {"nums": [1,2,3,1], "k": 3}',
  url: 'https://leetcode.com/problems/number-of-excellent-pairs/',
  complexity: 'O(d + 32 * 32) time for d distinct values. The visualization caps nums at 12 values.',
  question: "Count the ordered pairs of values whose combined number of set bits is at least k.",
  approaches: [
    { name: "Count bit counts of distinct values", intuition: "Group distinct values by bit count and count the pairs whose bit counts add to at least k.", time: "O(d + 32 * 32)", space: "O(d)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums": [6,3,12,3], "k": 3}' },
    { label: 'Example 2', input: '{"nums": [7,8,1], "k": 4}' },
    { label: 'Single value, k one', input: '{"nums":[5],"k":1}' },
    { label: 'Equal values count once', input: '{"nums":[4,4,4],"k":4}' },
    { label: 'Largest input: 12 values', input: '{"nums":[1000,999,512,256,128,64,32,16,8,4,2,1],"k":60}' },
    { label: 'Long run: 12 values', input: '{"nums":[149,796,623,805,246,734,5,265,24,816,867,786],"k":30}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const shown = step.tally.map((count, bits) => ({ bits, count })).filter(row => row.count > 0)
    return <>
      <table aria-label="Distinct values by set bit count">
        <thead><tr><th>Set bits</th><th>Distinct values</th></tr></thead>
        <tbody>{shown.map(row => (
          <tr key={row.bits} className={step.pair && (step.pair[0] === row.bits || step.pair[1] === row.bits) ? 'is-current' : ''}>
            <td>{row.bits}</td><td>{row.count}</td>
          </tr>
        ))}</tbody>
      </table>
      <PairGridView tally={step.tally} k={run.input.k} pair={step.pair} />
      <output aria-label="Pairs so far">{`Pairs counted: ${step.total} (k = ${run.input.k})`}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function ExcellentPairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => (
    <>
      <p>For any two numbers, the bits set in their OR plus the bits set in their AND equal the bits set in each number added together.</p>
      <p>So a pair is excellent exactly when the two set-bit counts add up to at least k, and only the distinct values matter.</p>
    </>
  )} />
}
