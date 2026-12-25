import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'End', description: 'Nothing remains after the last fruit.' },
    { id: 'fruit', label: 'Buy fruit', description: 'Buying fruit i frees fruits i+1 to 2i; choose the cheapest next purchase in that reach.' },
    { id: 'done', label: 'Complete', description: 'Report the cost from fruit 1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with prices (JSON, 1-indexed fruits)',
  url: 'https://leetcode.com/problems/minimum-number-of-coins-for-fruits/',
  complexity: 'O(n^2) time for the direct scan of each reach, O(n) space. The visualization caps n at 10.',
  question: "Find the minimum total price to acquire every fruit when buying one fruit lets you take the next few for free.",
  approaches: [
    { name: "Backward DP over purchase range", intuition: "Compute from the end the cheapest cost from each index by scanning every purchase that frees the following fruits.", time: "O(n^2)", space: "O(n)" },
    { name: "Backward DP with monotonic deque", intuition: "Keep the cheapest cost in a sliding window using a monotonic deque.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"prices":[3,1,2]}' },
    { label: 'Example 2', input: '{"prices":[1,10,1,1]}' },
    { label: 'Single fruit', input: '{"prices":[9]}' },
    { label: 'Equal prices', input: '{"prices":[4,4,4,4]}' },
    { label: 'Alternating extremes', input: '{"prices":[1,20,1,20,1,20,1,20,1,20]}' },
    { label: 'Long run: 10 fruits', input: '{"prices":[11,3,5,8,9,4,20,14,20,13]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Cost to finish from each fruit" length={run.input.prices.length} valueAt={i => step.values[i]}
      active={step.fruit - 1} roleAt={i => (step.lo > 0 && i + 1 >= step.lo && i + 1 <= Math.min(step.hi, run.input.prices.length) ? 'reach' : '')} />
    <output aria-label="Fruit">{step.fruit <= run.input.prices.length ? `Fruit ${step.fruit} price ${run.input.prices[step.fruit - 1]}` : 'Past the last fruit'}</output>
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

export default function MinimumCoinsForFruits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Buying fruit i gives fruits i+1 through 2i for free, so the next purchase must fall inside that reach or immediately after it.</p>
    <p>Working backward from the last fruit means each cost is already known when it is needed.</p>
  </>} />
}
