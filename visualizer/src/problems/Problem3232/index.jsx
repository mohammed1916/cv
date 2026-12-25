import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'split', label: 'Sum categories', description: 'Total the single-digit and double-digit numbers separately.' },
    { id: 'compare', label: 'Compare', description: 'Alice takes the larger category, so a tie is her loss.' },
    { id: 'done', label: 'Complete', description: 'Report the result.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (values 1 to 99), for example {"nums":[1,2,3,4,5,14]}',
  url: 'https://leetcode.com/problems/find-if-digit-game-can-be-won/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Decide whether Alice can win a digit game where she picks one of two categories and Bob takes the other.",
  approaches: [
    { name: "Compare the two totals", intuition: "Alice wins exactly when the two category totals differ, because she takes the larger one.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,3,4,5,14]}' },
    { label: 'Example 2', input: '{"nums":[5,5,5,25]}' },
    { label: 'One value', input: '{"nums":[1]}' },
    { label: 'Repeated maximum', input: '{"nums":[99,99,99]}' },
    { label: 'Mixed extremes', input: '{"nums":[99,1,50,50,2,98,3,97,4,96]}' },
    { label: 'Long run: 10 values', input: '{"nums":[31,63,88,64,3,70,12,24,55,97]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => (run.input.nums[i] < 10 ? 'single' : 'double')} />
    <output aria-label="Sums">{`Single-digit sum: ${step.singles} · Double-digit sum: ${step.doubles}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DigitGame() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Alice must commit to one category, and Bob then has the other. Whichever category has the larger total is the one Alice should take, so she wins exactly when the two totals differ.</p>
  </>} />
}
