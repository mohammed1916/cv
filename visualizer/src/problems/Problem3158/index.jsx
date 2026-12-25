import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Tally how many times each value appears.' },
    { id: 'fold', label: 'Fold twice', description: 'Xor a value in only when it appears exactly twice.' },
    { id: 'skip', label: 'Skip', description: 'Values seen once or three times do not count.' },
    { id: 'done', label: 'Complete', description: 'Report the xor.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (values 1 to 50), for example {"nums":[1,2,1,3]}',
  url: 'https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/',
  complexity: 'O(n) time and O(n) space for the counts.',
  question: "Return the XOR of all values that appear exactly twice in an array.",
  approaches: [
    { name: "Count then XOR qualifying values", intuition: "Count each value first, then XOR each value that appears exactly twice once.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,1,3]}' },
    { label: 'Example 2', input: '{"nums":[1,2,2,1]}' },
    { label: "Single value", input: "{\"nums\":[9]}" },
    { label: "All equal values", input: "{\"nums\":[4,4,4,4,4]}" },
    { label: "Largest length, alternating", input: "{\"nums\":[50,1,50,1,50,1,50,1,50,1,50,1]}" },
    { label: "Long run: 12 values", input: "{\"nums\":[17,3,42,17,8,50,3,29,11,42,6,1]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => (run.input.nums[i] === step.value ? (step.phase === 'fold' ? 'xored' : 'checked') : '')} />
    <table aria-label="Counts">
      <thead><tr><th>value</th><th>count</th></tr></thead>
      <tbody>{Object.entries(step.counts).map(([value, count]) => <tr key={value} data-current={Number(value) === step.value ? 'true' : undefined}><td>{value}</td><td>{count}</td></tr>)}</tbody>
    </table>
    <output aria-label="Result">{`Result so far: ${step.result}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function XorOfTwice() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Xor cancels equal pairs, so a value seen twice would cancel to nothing if it were xored in twice. Instead the algorithm xors each qualifying value once, after its count is known.</p>
    <p>Values appearing once or three times are left out, which is the rule of the problem.</p>
  </>} />
}
