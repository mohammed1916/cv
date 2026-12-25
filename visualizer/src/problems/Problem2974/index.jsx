import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Sort the values in ascending order.' },
    { id: 'round', label: 'Round', description: 'Alice removes the smallest, Bob removes the next smallest, then they append in reverse order.' },
    { id: 'done', label: 'Complete', description: 'Report the final array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with an even-length integer array nums (values 1 to 100)',
  url: 'https://leetcode.com/problems/minimum-number-game/',
  complexity: 'O(n log n) time for the sort. The visualization caps the array at twenty values.',
  question: "Simulate a game where Alice and Bob alternately remove and append the smallest and largest pairs from a list.",
  approaches: [
    { name: "Sort and swap pairs", intuition: "Sort the values and swap each adjacent pair to replicate the order in which they are played.", time: "O(n log n)", space: "O(n)" },
    { name: "Priority queue simulation", intuition: "Simulate the game with a min-heap, popping the smallest value each turn.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[5,4,2,3]}' },
    { label: 'Example 2', input: '{"nums":[2,5]}' },
    { label: "Two equal values", input: '{"nums":[9,9]}' },
    { label: "Largest values alternate", input: '{"nums":[100,1,100,1]}' },
    { label: "Six equal values", input: '{"nums":[6,6,6,6,6,6]}' },
    { label: "Long run: 20 values", input: '{"nums":[36,36,29,59,49,17,69,40,61,69,20,96,63,40,72,2,32,25,81,23]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Sorted values" length={run.sorted.length} valueAt={index => run.sorted[index]} active={step.index} roleAt={index => (step.index >= 0 && index <= step.index + 1 ? 'removed' : '')} />
    <output aria-label="Arr">{`Output so far: ${step.arr.join(', ') || '(empty)'}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MinimumNumberGame() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each round, Alice and Bob remove the two smallest values in turn, so the pairs of the sorted array are exactly the rounds.</p>
    <p>Within a round Bob's value is appended first, which swaps each pair in the output.</p>
  </>} />
}
