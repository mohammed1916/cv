import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Start the search with low 0 and high 1.' },
    { id: 'grow', label: 'Grow high', description: 'Double the upper bound while its price fits the budget.' },
    { id: 'keep', label: 'Affordable', description: 'The middle number fits the budget, so move low up.' },
    { id: 'drop', label: 'Too expensive', description: 'The middle number exceeds the budget, so move high down.' },
    { id: 'done', label: 'Complete', description: 'Report the largest affordable number.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with k (1 to 200) and x (1 to 8), e.g. {"k":9,"x":1}',
  url: 'https://leetcode.com/problems/maximum-number-that-sum-of-the-prices-is-less-than-or-equal-to-k/',
  complexity: 'O(x log^2 N) time for the binary search with a per-bit closed formula. The visualization caps k at 200.',
  question: "Find the largest number whose cumulative count of set bits at positions x, 2x, 3x and so on has total at most k.",
  approaches: [
    { name: "Binary search with bit counting", intuition: "Binary search on the answer and count the set bits at the selected positions in closed form.", time: "O(log^2 K)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"k":12,"x":2}' },
    { label: 'Example 2', input: '{"k":20,"x":3}' },
    { label: "Smallest values", input: '{"k":1,"x":1}' },
    { label: "Equal k and x", input: '{"k":8,"x":8}' },
    { label: "Largest values", input: '{"k":200,"x":8}' },
    { label: "Long run: k 200, x 3", input: '{"k":200,"x":3}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <AnswerRangeBar title="Answers searched" min={0} max={Math.max(step.high, 2 * run.result + 2)} low={step.low} high={step.high} probe={step.mid} verdict={step.price !== null && step.mid !== null ? step.price <= run.input.k : null} />
    <table aria-label="Binary search bounds">
      <tbody>
        <tr><th scope="row">low</th><td>{step.low}</td></tr>
        <tr><th scope="row">high</th><td>{step.high}</td></tr>
        <tr><th scope="row">mid</th><td>{step.mid ?? '-'}</td></tr>
        <tr><th scope="row">Price of mid</th><td>{step.price ?? '-'}</td></tr>
        <tr><th scope="row">Budget k</th><td>{run.input.k}</td></tr>
      </tbody>
    </table>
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

export default function MaximumNumberPrice() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The total price of 1 through n never decreases as n grows, so the set of affordable numbers is a prefix.</p>
    <p>Each bit position contributes a closed-form count of numbers with that bit set, so every price check is fast.</p>
  </>} />
}
