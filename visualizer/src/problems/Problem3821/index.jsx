import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Rank', description: 'Convert n to a zero-based rank.' },
    { id: 'choose', label: 'Place bit', description: 'Choose the largest position that fits the remaining rank.' },
    { id: 'done', label: 'Complete', description: 'Report the n-th smallest integer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Rank and bit count (JSON object with n and k)',
  url: 'https://leetcode.com/problems/find-nth-smallest-integer-with-k-one-bits/',
  complexity: 'O(k * positions) time using binomial coefficients. The visualization caps n at 20 and k at 6.',
  question: "Find the nth smallest integer that has exactly k one bits.",
  approaches: [
    { name: "Binomial counts by bit", intuition: "Place each set bit of the answer from the highest position down using binomial counts.", time: "O(k * positions)", space: "O(positions^2)" },
  ],
  examples: [
    { label: 'Twelve, three rounds', input: '{"n":12,"k":3}' },
    { label: 'Seven, one round', input: '{"n":7,"k":1}' },
    { label: 'One item', input: '{"n":1,"k":1}' },
    { label: 'Small n, largest k', input: '{"n":2,"k":6}' },
    { label: 'Largest n and k', input: '{"n":20,"k":6}' },
    { label: 'Long run: n = 20, k = 3', input: '{"n":20,"k":3}' },
  ],
}

const renderVisualStep = ({ step }) => {
    const width = Math.max(1, Math.ceil(Math.log2(step.value + 1)))
    const bits = Array.from({ length: width }, (_, i) => (step.value >> (width - 1 - i)) & 1)
    return <IndexedSequence label="Bits, high to low" length={bits.length} valueAt={i => bits[i]} active={-1}
      roleAt={i => (bits[i] ? 'set' : '')} indexOffset={0} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindNthSmallestWithKOneBits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Numbers with k one bits are ordered by their set positions, so the rank selects the positions one at a time.</p>
  </>} />
}
