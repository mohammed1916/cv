import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Split', description: 'Separate odd and even values; each class is matched on its own.' },
    { id: 'pair', label: 'Pair', description: 'Pair the next sorted values and add their difference.' },
    { id: 'done', label: 'Complete', description: 'Divide the total difference by four.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and target (equal-length arrays, same sum and same odd count)',
  url: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/',
  complexity: 'O(n log n) time for the sorts. The visualization caps input at 6 values.',
  question: "Make one array similar to another by adding or subtracting 2 from elements, and find the fewest operations.",
  approaches: [
    { name: "Sort odd and even values apart", intuition: "Operations keep parity, so sort the odd values and the even values separately and pair them in order.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three values, equal sums', input: '{"nums":[5,2,8],"target":[7,4,4]}' },
    { label: 'Example 2', input: '{"nums":[1,2,5],"target":[2,5,1]}' },
    { label: 'Single pair', input: '{"nums":[7],"target":[7]}' },
    { label: 'Equal values', input: '{"nums":[5,5],"target":[5,5]}' },
    { label: 'Largest values', input: '{"nums":[20,1,20,1,20,1],"target":[20,1,19,2,20,1]}' },
    { label: 'Long run: 6 values', input: '{"nums":[14,8,8,13,15,7],"target":[7,15,13,8,8,14]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Values of nums (left) against target (right)" length={run.input.nums.length} valueAt={i => `${run.input.nums[i]} → ${run.input.target[i]}`} active={-1} roleAt={() => ''} />
  <output aria-label="Running difference">{step.pair ? `Pair ${step.pair[0]} with ${step.pair[1]}. Total difference ${step.total}` : `Total difference ${step.total}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumOperationsSimilar() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each operation adds 2 to one entry and subtracts 2 from another, so odd values stay odd and even values stay even.</p>
    <p>Matching sorted values within each parity class minimizes the total difference, and each operation can reduce that total by at most four.</p>
  </>} />
}
