import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty subset', description: 'Only the empty subset exists before any number is used.' },
    { id: 'number', label: 'Use number', description: 'Extend each earlier prime pattern that shares no prime with this number.' },
    { id: 'skip', label: 'Skip', description: 'A number with a squared prime factor cannot join any square-free subset.' },
    { id: 'done', label: 'Complete', description: 'Report the non-empty square-free subsets.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums as values from 1 to 30)',
  url: 'https://leetcode.com/problems/count-the-number-of-square-free-subsets/',
  complexity: 'O(n * 2^10) time with a bitmask of the ten primes up to 29. The visualization caps input at 8 numbers.',
  question: "Count the square-free subsets of nums, including the empty subset, modulo a prime.",
  approaches: [
    { name: "Bitmask over primes", intuition: "Track which of the ten small primes are already used in the product as a bitmask.", time: "O(n * 2^10)", space: "O(2^10)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[3,4,4,5]}' },
    { label: 'Ones', input: '{"nums":[1,1,1]}' },
    { label: 'Single value', input: '{"nums":[4]}' },
    { label: 'Equal values', input: '{"nums":[5,5,5]}' },
    { label: 'Eight largest values', input: '{"nums":[30,30,30,30,30,30,30,30]}' },
    { label: 'Long run: eight values', input: '{"nums":[6,18,1,29,26,23,8,1]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.nums.length} active={step.index}
      valueAt={i => run.nums[i]}
      roleAt={i => (i < step.index ? 'processed' : i === step.index ? (step.skipped ? 'skipped' : 'current') : 'pending')} />
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SquareFree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A square-free product uses each prime at most once. So each number is a set of primes, and a subset is counted by the prime pattern it uses.</p>
    <p>The DP keeps how many subsets use each prime pattern. A number joins a pattern only when the two share no prime. The answer excludes the empty subset.</p>
  </>} />
}
