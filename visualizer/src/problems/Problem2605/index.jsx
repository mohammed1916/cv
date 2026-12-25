import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import HashMapView from '../../components/shared/HashMapView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Digit sets', description: 'Put each list’s digits in its own set.' },
    { id: 'scan', label: 'Check digits', description: 'Look for a digit present in both sets, smallest first.' },
    { id: 'shared', label: 'Shared digit', description: 'A shared digit is the smallest possible answer.' },
    { id: 'pair', label: 'Pair', description: 'Combine the two smallest digits in the better order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Two digit lists as JSON: {"nums1": [...], "nums2": [...]}',
  url: 'https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/',
  complexity: 'O(1) time for at most nine digits per list, and O(n + m) to build the sets.',
  question: "Given two arrays of distinct digits, form the smallest number that uses at least one digit from each array.",
  approaches: [
    { name: "Set intersection then pairs", intuition: "If a digit is shared, it is the answer; otherwise combine the smallest digit from each array in the smaller order.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four and three digits', input: '{"nums1":[9,1,6,3],"nums2":[2,7,5]}' },
    { label: 'Single digit against five', input: '{"nums1":[8],"nums2":[1,4,9,6,2]}' },
    { label: 'Single digit lists', input: '{"nums1":[1],"nums2":[2]}' },
    { label: 'Equal lists', input: '{"nums1":[4,1],"nums2":[4,1]}' },
    { label: 'All nine digits in reverse order', input: '{"nums1":[1,2,3,4,5,6,7,8,9],"nums2":[9,8,7,6,5,4,3,2,1]}' },
    { label: 'Long run: five and four digits', input: '{"nums1":[6,2,9,4,1],"nums2":[8,3,7,5]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Answer so far">{step.result === null ? 'Answer not decided yet' : `Answer: ${step.result}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SmallestFromDigits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A single shared digit is the smallest possible answer, because any two-digit number is at least 10.</p>
    <p>Without a shared digit, the answer has one digit from each list. The smaller of the two orders, tens digit first, is the answer.</p>
  </>} />
}
