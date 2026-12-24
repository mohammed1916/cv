import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no windows found.' },
    { id: 'scan', label: 'Scan ends', description: 'For each end, look for a target window that finishes here.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest total length, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with arr (1 to 12 integers from 1 to 12) and target (1 to 12)',
  url: 'https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/',
  complexity: 'O(n) time with a hash map of prefix sums. The visualization caps arr at 12 entries.',
  question: "Find two non-overlapping subarrays that each sum to a target, minimising the total length.",
  approaches: [
    { name: "Prefix sums with a map", intuition: "Store the shortest window ending before each index in a map keyed by prefix sum, then combine windows.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five values, target five', input: '{"arr":[6,2,6,1,2],"target":5}' },
    { label: 'Repeated nines', input: '{"arr":[9,9,3,3,7],"target":9}' },
    { label: 'Single element', input: '{"arr":[5],"target":5}' },
    { label: 'Repeated values', input: '{"arr":[4,4,4,4,4],"target":4}' },
    { label: 'No match', input: '{"arr":[1,2,3],"target":12}' },
    { label: 'Long run: 12 values', input: '{"arr":[1,8,3,11,9,3,8,11,4,3,4,9],"target":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="arr" length={run.input.arr.length} valueAt={index => run.input.arr[index]} active={step.index}
      roleAt={index => {
        if (!step.window) return ''
        if (index === step.window[0]) return 'l'
        if (index === step.window[1]) return 'r'
        return index > step.window[0] && index < step.window[1] ? 'window' : ''
      }} />
    <p>{step.window ? `Window found: arr[${step.window[0]}..${step.window[1]}] with length ${step.length}. The left pointer is l and the right pointer is r.` : 'No target window ends at this position.'}</p>
    <output aria-label="Best total">{`Best total so far: ${step.best ?? '(none)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TwoNonOverlappingTargetWindows() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A window sums to the target exactly when two prefix sums differ by the target, so a map of prefix sums finds each window ending at a position.</p>
    <p>The second window must end before the first one starts, so each new window is paired with the shortest window that finished earlier.</p>
  </>} />
}
