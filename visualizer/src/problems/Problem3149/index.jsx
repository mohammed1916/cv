import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import CyclePermutationView from './CyclePermutationView'
import { buildTrace, parseInput, code, python } from './algorithm'
import './CyclePermutationView.css'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin the cycle at index 0.' },
    { id: 'choose', label: 'Choose', description: 'Pick the next index with the cheapest completion.' },
    { id: 'close', label: 'Close', description: 'Pay the edge back to 0.' },
    { id: 'done', label: 'Result', description: 'Report the permutation.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums (a permutation of 0 to n-1)',
  url: 'https://leetcode.com/problems/find-the-minimum-cost-array-permutation/',
  complexity: 'O(2^n * n^2) time and O(2^n * n) space with a bitmask table. The visualization caps n at 8; the official limit is 14.',
  question: "Find the minimum cost of a cyclic permutation of indices, where each step uses the value at the next index.",
  approaches: [
    { name: "Bitmask dynamic programming", intuition: "Track which positions are used and the last one chosen, and build the cheapest cycle over those states.", time: "O(2^n * n^2)", space: "O(2^n * n)" },
  ],
  examples: [
    { label: 'Four values', input: '{"nums":[2,0,3,1]}' },
    { label: 'Reversed', input: '{"nums":[3,2,1,0]}' },
    { label: 'Pair', input: '{"nums":[1,0]}' },
    { label: "Smallest pair, sorted", input: "{\"nums\":[0,1]}" },
    { label: "Already sorted", input: "{\"nums\":[0,1,2,3]}" },
    { label: "Largest allowed, shuffled", input: "{\"nums\":[7,3,0,5,1,6,2,4]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <CyclePermutationView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindTheMinimumCostArrayPermutation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisualStep}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>The score sums |perm[i] - nums[perm[i + 1]]| around the whole cycle, so the value looked up is the next entry, not the neighbour in nums.</p>
    </>} />
}
