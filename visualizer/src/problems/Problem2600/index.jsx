import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'setup', label: 'Setup', description: 'Start with an empty total and k picks to spend.' },
    { id: 'ones', label: 'Ones', description: 'Take as many +1 items as the budget allows.' },
    { id: 'zeros', label: 'Zeros', description: 'Spend what is left on zero-valued items.' },
    { id: 'negatives', label: 'Negatives', description: 'Only then take -1 items, and subtract them.' },
    { id: 'done', label: 'Result', description: 'Return the total value of the chosen bag.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Bag object (JSON, e.g. {"numOnes": 3, "numZeros": 2, "numNegOnes": 0, "k": 2})',
  url: 'https://leetcode.com/problems/k-items-with-the-maximum-sum/',
  complexity: 'O(1) time and O(1) space. The bag is drawn item by item for visibility, with at most 150 items.',
  question: "Given counts of ones, zeros, and negative ones in a bag and a number k, pick k items to get the largest possible sum.",
  approaches: [
    { name: "Take greedily by value", intuition: "Take ones first, then zeros, then negative ones only if they are forced; the sum is the count of ones taken minus the negatives taken.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Only ones', input: '{"numOnes": 3, "numZeros": 2, "numNegOnes": 0, "k": 2}' },
    { label: 'Negatives forced', input: '{"numOnes": 3, "numZeros": 2, "numNegOnes": 3, "k": 4}' },
    { label: 'Single one', input: '{"numOnes":1,"numZeros":0,"numNegOnes":0,"k":0}' },
    { label: 'Only negative ones with k zero', input: '{"numOnes":0,"numZeros":0,"numNegOnes":2,"k":1}' },
    { label: 'Largest counts and k at total', input: '{"numOnes":50,"numZeros":50,"numNegOnes":50,"k":150}' },
    { label: 'Long run: 80 items', input: '{"numOnes":37,"numZeros":24,"numNegOnes":19,"k":61}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { numOnes, numZeros, numNegOnes } = run.input
    const bag = [...Array(numOnes).fill(1), ...Array(numZeros).fill(0), ...Array(numNegOnes).fill(-1)]
    const onesEnd = numOnes
    const zerosEnd = numOnes + numZeros
    const takenOnes = step.picked
    const takenZeros = step.zeros
    const takenNegatives = step.negatives
    const roleAt = i => {
      if (i < onesEnd) return i < takenOnes ? 'picked' : ''
      if (i < zerosEnd) return i - onesEnd < takenZeros ? 'picked' : ''
      return i - zerosEnd < takenNegatives ? 'picked' : ''
    }
    return <>
      <IndexedSequence label="bag" length={bag.length} valueAt={i => bag[i]} active={-1} roleAt={roleAt} />
      <output aria-label="Bag state">{`k = ${run.input.k}; +1 taken ${takenOnes}, 0 taken ${takenZeros}, -1 taken ${takenNegatives}; total ${step.total}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KItemsWithMaximumSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Spend the budget greedily in value order: first the +1 items, then the zeros, and only if the budget still exceeds both, the -1 items.</p>
    <p>Each group is taken with a single min(), so the answer is computed in constant time.</p>
  </>} />
}
