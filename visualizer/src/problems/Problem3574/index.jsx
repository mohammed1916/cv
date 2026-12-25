import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the best score at zero.' },
    { id: 'start-index', label: 'Start index', description: 'Check every subarray that begins at this index.' },
    { id: 'done', label: 'Complete', description: 'Report the best length times gcd.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (JSON)',
  url: 'https://leetcode.com/problems/maximize-subarray-gcd-score/',
  complexity: 'O(n^2 * k * states) time for the reachable (doublings, gcd) pairs. The visualization caps n at 8.',
  question: "For an array and a limit k, find the best subarray score, where the score is its length times its gcd after up to k doubling operations.",
  approaches: [
    { name: "Extend each start", intuition: "From each start index, extend right while tracking the reachable (doublings used, gcd) pairs.", time: "O(n^2 * k * states)", space: "O(k * states)" },
  ],
  examples: [
    { label: 'Four values, pick three', input: '{"nums":[12,4,9,30],"k":3}' },
    { label: 'Single value', input: '{"nums":[42],"k":1}' },
    { label: 'One value', input: '{"nums":[7],"k":1}' },
    { label: 'Equal values', input: '{"nums":[5,5,5],"k":2}' },
    { label: 'Largest values', input: '{"nums":[60,1,60,1,60,1,60,1],"k":8}' },
    { label: 'Long run: 8 values', input: '{"nums":[35,16,42,17,2,4,35,57],"k":4}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.range ? step.range[0] : -1} />
  <output aria-label="Best">{`Best score: ${step.best}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximizeSubarrayGcdScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Doubling an element only matters for the gcd, so each subarray keeps the best gcd for each number of doublings used.</p>
  </>} />
}
