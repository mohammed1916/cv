import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with s as the best string.' },
    { id: 'visit', label: 'Visit string', description: 'Take the next reachable string and compare it with the best.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest reachable string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Digits, a and b (JSON object with s, a, b)',
  url: 'https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/',
  complexity: 'Number of reachable strings times n. The visualization caps s at 8 digits.',
  question: "From a digit string, repeatedly add a value to the odd positions or rotate the string, and return the smallest string reachable.",
  approaches: [
    { name: "Explore reachable strings", intuition: "Generate every string reachable by the two operations and keep the lexicographically smallest.", time: "O(reachable * n)", space: "O(reachable)" },
  ],
  examples: [
    { label: 'Own: 3814, a 4, b 2', input: '{"s":"3814","a":4,"b":2}' },
    { label: 'Own: 9001, a 7, b 3', input: '{"s":"9001","a":7,"b":3}' },
    { label: 'Eight digits, rotate six', input: '{"s":"00998877","a":2,"b":6}' },
    { label: "Smallest string", input: "{\"s\":\"00\",\"a\":1,\"b\":1}" },
    { label: "All digits equal", input: "{\"s\":\"1111\",\"a\":5,\"b\":2}" },
    { label: "Eight digits, large steps", input: "{\"s\":\"98765432\",\"a\":9,\"b\":7}" },
    { label: "Long run: eight digits", input: "{\"s\":\"08878655\",\"a\":3,\"b\":5}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Current string" length={run.input.s.length} valueAt={i => step.current[i] ?? ''} active={-1}
      roleAt={i => (i % 2 === 1 ? 'odd' : '')} />
    <output aria-label="Queue and best">{`Queue: ${step.queued}, best: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LexicographicallySmallestAfterOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Odd positions (counting from zero) take the add operation, and rotation moves the last b digits to the front. Every reachable string is visited once.</p>
  </>} />
}
