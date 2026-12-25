import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No product has been found yet.' },
    { id: 'first', label: 'First index', description: 'Check every last index that is far enough away.' },
    { id: 'done', label: 'Complete', description: 'Report the largest product.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and m (JSON)',
  url: 'https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/',
  complexity: 'O(n^2) time and O(1) space. The visualization caps nums at 10 entries.',
  question: "Pick a subsequence of a fixed size whose first and last elements have the largest possible product.",
  approaches: [
    { name: "Fix the first index", intuition: "For each possible first index, pair it with the best last index that still leaves room for the required size.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed signs, m four', input: '{"nums":[4,-2,8,-6,3,1],"m":4}' },
    { label: 'All negative values', input: '{"nums":[-4,-9,-1,-6],"m":2}' },
    { label: 'Single negative value', input: '{"nums":[-4],"m":1}' },
    { label: 'Equal values', input: '{"nums":[2,2,2],"m":2}' },
    { label: 'Extreme values', input: '{"nums":[100,-100,100,-100],"m":4}' },
    { label: 'Long run: 10 values', input: '{"nums":[25,27,-94,-69,-22,60,81,59,87,-70],"m":5}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.first ?? -1}
    roleAt={i => (step.last === i ? 'last' : '')} />
  <output aria-label="Best">{`Best product: ${step.best === null ? 'none yet' : step.best}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function FirstLastSubsequenceProduct() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A subsequence keeps index order, so its first and last values are the chosen indices with the smallest and largest positions.</p>
  </>} />
}
