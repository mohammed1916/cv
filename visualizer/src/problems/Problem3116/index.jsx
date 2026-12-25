import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Set the search bounds from the smallest coin and k.' },
    { id: 'probe', label: 'Count amounts', description: 'Count amounts up to the candidate using inclusion-exclusion over coin groups.' },
    { id: 'done', label: 'Answer', description: 'Report the k-th smallest amount.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with coins (1 to 8 values, 1 to 25) and k (1 to 60) (JSON)',
  url: 'https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/',
  complexity: 'O(log(min coin * k) * 2^c) time for c coins. The visualization caps c at 8.',
  question: "Find the k-th smallest positive amount that can be made from multiples of a set of coin values, with each amount counted once.",
  approaches: [
    { name: "Binary search with inclusion-exclusion", intuition: "Count amounts up to a bound by adding multiples of coin groups with alternating signs, then binary search the bound.", time: "O(log(min coin * k) * 2^c)", space: "O(c)" },
  ],
  examples: [
    { label: 'Two coin types, k 11', input: '{"coins":[2,9],"k":11}' },
    { label: 'Three coin types, k 16', input: '{"coins":[5,12,7],"k":16}' },
    { label: "Single coin type", input: "{\"coins\":[1],\"k\":60}" },
    { label: "Equal coins", input: "{\"coins\":[4,4,4],\"k\":8}" },
    { label: "Largest coins and k", input: "{\"coins\":[25,24,23,22,21,20,19,18],\"k\":60}" },
    { label: "Unreachable target", input: "{\"coins\":[5,10],\"k\":7}" },
    { label: "Long run: 8 coin types", input: "{\"coins\":[3,21,1,20,2,4,14,23],\"k\":45}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <AnswerRangeBar title="Amount search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <output aria-label="Amounts up to the candidate">{step.count === null ? 'Count not started' : `Amounts up to ${step.mid ?? step.lo}: ${step.count}, target k = ${run.input.k}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KthSmallestAmount() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each coin can only make its own multiples, so the amounts are the union of several arithmetic progressions.</p>
    <p>The union is counted by adding the multiples of each group of coins with the sign that inclusion-exclusion gives, which makes the count monotone and allows binary search.</p>
  </>} />
}
