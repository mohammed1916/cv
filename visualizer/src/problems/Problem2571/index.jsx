import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the given integer and no operations.' },
    { id: 'shift', label: 'Halve', description: 'An even number is halved without cost.' },
    { id: 'add', label: 'Add one', description: 'Low bits 11: adding one clears a run of ones.' },
    { id: 'subtract', label: 'Subtract one', description: 'Low bits 01: subtracting one clears the lowest bit.' },
    { id: 'done', label: 'Complete', description: 'Report the operation count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'A positive integer as JSON, e.g. {"n": 39}',
  url: 'https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/',
  complexity: 'O(log n) time and O(1) extra space.',
  question: "Each operation adds or subtracts a power of two; find the fewest operations that reduce an integer to zero.",
  approaches: [
    { name: "Greedy on low bits", intuition: "Look at the lowest bits, and choose to add or subtract so that more bits clear.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n": 39}' },
    { label: 'Example 2', input: '{"n": 54}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Two', input: '{"n":2}' },
    { label: 'Largest allowed n', input: '{"n":10000}' },
    { label: 'Long run: n 7919', input: '{"n":7919}' },
  ],
}

const renderVisualStep = ({ step }) => {
    const bits = step.value.toString(2).split('').reverse()
    return <>
      <IndexedSequence label="Bits of the current value (least significant first)" length={Math.max(1, bits.length)}
        valueAt={i => bits[i] ?? '0'} active={0} />
      <output aria-label="Current value">{`Value ${step.value}, operations so far: ${step.ops}`}</output>
      <p>{step.message}</p>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ReduceToZero() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => (
    <>
      <p>An even number is always halved for free, because the lowest bit is already cleared.</p>
      <p>On an odd number, either subtracting one or adding one clears the lowest bit; adding one is better when the two lowest bits are 11, since it turns a run of ones into a single carry.</p>
    </>
  )} />
}
