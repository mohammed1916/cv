import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Positions', description: 'List the index of every one.' },
    { id: 'window', label: 'Window', description: 'Gather one window of k ones around its median.' },
    { id: 'done', label: 'Complete', description: 'Report the cheapest window.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (0 and 1 values) and k',
  url: 'https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/',
  complexity: 'O(n log n) time for the sorting-free scan with prefix idea; the visualization is O(n * k) and caps n at 20.',
  question: "Find the fewest adjacent swaps needed to bring k ones together into one consecutive block.",
  approaches: [
    { name: "Window of k ones around the median", intuition: "Slide a window over the positions of the ones and move them toward the middle one, costing the distance from it.", time: "O(n * k) in the visual", space: "O(n)" },
  ],
  examples: [
    { label: 'Eight bits, k three', input: '{"nums":[0,1,1,1,0,0,1,0],"k":3}' },
    { label: 'Scattered ones, k two', input: '{"nums":[1,0,0,1,0,1,1],"k":2}' },
  { label: 'Single one', input: '{"nums":[1],"k":1}' },
  { label: 'Every one needed', input: '{"nums":[1,1,1],"k":3}' },
  { label: 'Ones at both ends', input: '{"nums":[1,0,0,1],"k":2}' },
  { label: 'Long run: 20 entries', input: '{"nums":[1,1,1,1,0,1,0,1,1,0,0,1,0,1,1,0,1,0,1,1],"k":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { marked } = step
    const l = marked.length ? marked[0] : -1
    const r = marked.length ? marked[marked.length - 1] : -1
    // The median one of the window is the element every other one is gathered toward.
    const median = marked.length ? marked[run.input.k >> 1] : -1
    const roleAt = index => {
      if (index === l) return 'l'
      if (index === r) return 'r'
      if (index === median) return 'median'
      return marked.includes(index) ? 'window' : ''
    }
    return <>
      <IndexedSequence label="Input" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} roleAt={roleAt} />
      <output aria-label="Window">{marked.length ? `Window of ${run.input.k} ones at positions ${marked.join(', ')}; median one at ${median}.` : 'No window yet.'}</output>
      <output aria-label="Best cost">{`Best cost so far: ${step.best ?? '(none)'}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumAdjacentSwaps() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the relative order of the ones matters, so compare windows of k consecutive ones.</p>
    <p>Gathering k ones costs the sum of distances to a common block, and moving them to the median one is cheapest.</p>
  </>} />
}
