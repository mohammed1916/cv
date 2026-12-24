import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Zero operations so far.' },
    { id: 'pick', label: 'Pick value', description: 'Choose the next element.' },
    { id: 'check', label: 'Check', description: 'Test the values at distance d below and above.' },
    { id: 'step', label: 'Widen', description: 'Neither side works; try distance d + 1.' },
    { id: 'add', label: 'Add cost', description: 'Add the distance to the total.' },
    { id: 'done', label: 'Result', description: 'Report the total number of operations.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (positive integers up to 200)',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/',
  complexity: 'The search for each value stops at its nearest binary palindrome, so the cost is the gap to that palindrome.',
  question: "For each element, find the fewest moves to reach the nearest positive integer whose binary form is a palindrome.",
  approaches: [
    { name: "Search outward for a binary palindrome", intuition: "Check values around each element in increasing distance until one reads the same in binary both ways.", time: "O(gap * log V) per value", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"nums":[1,2,3,4]}' },
    { label: 'Single', input: '{"nums":[10]}' },
    { label: "Largest single value", input: "{\"nums\":[200]}" },
    { label: "Equal values", input: "{\"nums\":[6,6,6,6,6]}" },
    { label: "Alternating extremes at length 12", input: "{\"nums\":[200,1,200,1,200,1,200,1,200,1,200,1]}" },
    { label: "Long run: 12 values", input: "{\"nums\":[71,104,91,187,126,61,48,38,10,195,70,44]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at} />
    <output aria-label="Palindrome search">{`distance ${step.d ?? 0}, total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumOperationsBinaryPalindrome() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An element can move down or up, so its cost is the distance to the nearest positive binary palindrome.</p>
    <p>Trying distances 0, 1, 2, ... in order finds that nearest palindrome first.</p>
  </>} />
}
