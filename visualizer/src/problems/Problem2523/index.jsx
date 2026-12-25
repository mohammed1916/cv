import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No prime has been seen yet.' },
    { id: 'composite', label: 'Composite', description: 'A number with a divisor is skipped.' },
    { id: 'prime', label: 'Prime', description: 'A prime that does not improve the gap.' },
    { id: 'record', label: 'Record', description: 'A new closest pair of adjacent primes.' },
    { id: 'done', label: 'Complete', description: 'Report the closest pair.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with left and right (JSON), 1 <= left <= right <= 1000',
  url: 'https://leetcode.com/problems/closest-prime-numbers-in-range/',
  complexity: 'O(R sqrt(R)) time with trial division. The visualization caps the range at 1000.',
  question: "Find the pair of primes in a range whose difference is smallest.",
  approaches: [
    { name: "Trial division scan", intuition: "Test each number in the range for primality and keep the closest consecutive pair.", time: "O(R sqrt(R))", space: "O(R)" },
  ],
  examples: [
    { label: 'Two-digit span', input: '{"left":14,"right":31}' },
    { label: 'Range near one hundred', input: '{"left":100,"right":104}' },
    { label: 'Single number', input: '{"left":1,"right":1}' },
    { label: 'Two adjacent primes', input: '{"left":2,"right":3}' },
    { label: 'Full range', input: '{"left":1,"right":1000}' },
    { label: 'Long run: 498 numbers', input: '{"left":500,"right":997}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers in the range (prime cells are marked)" length={run.input.right - run.input.left + 1} valueAt={i => run.input.left + i} active={step.index}
      roleAt={i => {
        const x = run.input.left + i
        if (step.answer.includes(x) && step.answer[0] !== -1) return 'pair'
        if (step.previous === x) return 'previous'
        return step.primes.includes(x) ? 'prime' : ''
      }} />
    <output aria-label="Answer">{`Primes so far: ${step.primes.join(', ') || 'none'}. Best gap: ${step.best ?? 'unset'}. Answer: [${step.answer.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ClosestPrimes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Only primes matter. Once the primes are listed in order, the closest pair is two neighbours in that list.</p>
    <p>Walking the range once and comparing each prime with the one before it finds that pair. A tie keeps the earlier pair because the comparison is strict.</p>
  </>} />
}
