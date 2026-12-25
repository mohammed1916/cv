import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Order the coins from smallest to largest.' },
    { id: 'use', label: 'Use coin', description: 'A coin no larger than reach plus one extends the reachable range.' },
    { id: 'add', label: 'Add coin', description: 'No coin fits, so add the value reach plus one.' },
    { id: 'done', label: 'Complete', description: 'Report how many coins were added.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with coins (array of positive integers) and target',
  url: 'https://leetcode.com/problems/minimum-number-of-coins-to-be-added/',
  complexity: 'O(n log n) time for the sort, plus one step per coin or added coin. The visualization caps input at 8 coins and target 60.',
  question: "Find the fewest coins to add so that every value up to a target can be formed from the coins.",
  approaches: [
    { name: "Greedy reach extension", intuition: "Sort the coins and extend the reachable range; when a gap appears, add the coin reach + 1.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three coin values, target 25', input: '{"coins":[3,7,12],"target":25}' },
    { label: 'Repeated coin value four', input: '{"coins":[4,4,9,15],"target":30}' },
    { label: 'Single coin', input: '{"coins":[1],"target":1}' },
    { label: 'Equal coins', input: '{"coins":[2,2],"target":4}' },
    { label: 'Largest coins', input: '{"coins":[60,60,60,60,60,60,60,60],"target":60}' },
    { label: 'Long run: 8 coins', input: '{"coins":[41,23,51,43,24,3,20,10],"target":47}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Sorted coins" length={[...run.input.coins].sort((a, b) => a - b).length} valueAt={i => [...run.input.coins].sort((a, b) => a - b)[i]} active={step.index} roleAt={i => (i < step.next ? 'used' : '')} />
    <output aria-label="Reachable range">{`Sums 1 to ${step.reach} are reachable. Added: ${step.added.join(', ') || 'none'}`}</output>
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

export default function MinimumNumberOfCoinsToBeAdded() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>If every sum from 1 to reach can be made, then a coin no larger than reach plus one extends the range to reach plus that coin.</p>
    <p>When the next coin is too large, the only way to extend the range is to add the value reach plus one, which doubles the range.</p>
  </>} />
}
