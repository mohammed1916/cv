import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Computer 0 starts unlocked.' },
    { id: 'check', label: 'Check', description: 'Each computer must be stronger than computer 0 to be unlockable by it.' },
    { id: 'done', label: 'Complete', description: 'Report the number of valid orders.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with complexity (JSON)',
  url: 'https://leetcode.com/problems/count-the-number-of-computer-unlocking-permutations/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps n at 7.',
  question: "Count the orders in which n computers can be unlocked, where computer 0 goes first and each other computer must be stronger than it.",
  approaches: [
    { name: "Check the first computer", intuition: "If any other computer is not stronger than computer 0 the count is 0; otherwise multiply the choices for the rest.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"complexity":[1,2,3]}' },
    { label: 'Example 2', input: '{"complexity":[3,3,3,4,4,4]}' },
    { label: 'Two entries', input: '{"complexity":[5,9]}' },
    { label: 'All equal complexities', input: '{"complexity":[4,4,4]}' },
    { label: 'Largest and smallest values', input: '{"complexity":[20,1,20,1,20,1,20]}' },
    { label: 'Long run: 7 entries', input: '{"complexity":[4,7,3,13,1,6,1]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Complexities" length={run.input.complexity.length} valueAt={i => run.input.complexity[i]} active={step.index} roleAt={i => (i === 0 ? 'root' : '')} />
  <output aria-label="Status">{step.phase === 'done' ? `Answer: ${run.result}` : 'Checking'}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function CountUnlockingPermutations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>If some computer is no stronger than computer 0, nothing can unlock it, because every route starts at 0 and needs a strictly weaker source.</p>
  </>} />
}
