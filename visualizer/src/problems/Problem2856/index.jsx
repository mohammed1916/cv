import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty tally of values.' },
    { id: 'count', label: 'Count', description: 'Tally how often each value appears.' },
    { id: 'excess', label: 'Dominant value', description: 'One value has more copies than the other slots, so some copies must remain.' },
    { id: 'balanced', label: 'Balanced', description: 'No value dominates, so only the parity of the length remains.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a sorted nums array (JSON)',
  url: 'https://leetcode.com/problems/minimum-array-length-after-pair-removals/',
  complexity: 'O(n) time and O(n) space for the tally. The visualization caps input at 30 values.',
  question: "Repeatedly remove pairs of adjacent-by-value elements that are equal, and return the minimum length that can remain.",
  approaches: [
    { name: "Most frequent value versus the rest", intuition: "Pairs can only cancel different values, so the remainder is either the parity of the length or the excess of the most frequent value.", time: "O(n)", space: "O(n)" },
    { name: "Stack simulation", intuition: "Pair cancellations greedily with a stack when they differ.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Balanced', input: '{"nums":[1,3,4,9]}' },
    { label: 'Dominant', input: '{"nums":[1,1,1,1,2,3]}' },
    { label: "Single value", input: "{\"nums\":[0]}" },
    { label: "Two extremes", input: "{\"nums\":[0,20]}" },
    { label: "All equal", input: "{\"nums\":[5,5,5,5]}" },
    { label: "Long run: 30 sorted seeded values", input: "{\"nums\":[0,1,2,3,3,4,5,6,6,6,6,6,6,10,10,10,11,12,12,13,13,13,14,15,15,17,18,19,19,20]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Sorted values" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
      roleAt={i => (run.input.nums[i] === step.value ? 'counting' : '')} />
    <output aria-label="Tally">{`Tally: ${Object.entries(step.counts).map(([v, c]) => `${v}×${c}`).join(', ') || 'empty'}; largest count ${step.most}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumPairRemovals() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A pair removal needs a smaller value before a larger one. If one value fills more than half the array, each of its copies can only pair with a different value, so the surplus remains.</p>
  </>} />
}
