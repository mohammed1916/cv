import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import SegmentView from './SegmentView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Open the first subarray.' },
    { id: 'extend', label: 'Extend', description: 'The running gcd stays above one.' },
    { id: 'cut', label: 'Cut', description: 'The gcd would fall to one, so start again.' },
    { id: 'impossible', label: 'Blocked', description: 'A lone one cannot form a valid subarray.' },
    { id: 'done', label: 'Result', description: 'Report the subarray count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'List of positive integers (e.g. [6,10,15,7])',
  url: 'https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/',
  complexity: 'O(n log V) time and O(n) space for n elements up to V, since each gcd step is logarithmic. The visualization caps the input at 10 values up to 60; a value of 1 gives -1.',
  question: "Split an array into the fewest contiguous pieces so that every piece has a gcd greater than one.",
  approaches: [
    { name: "Greedy extension", intuition: "Keep extending the current piece while the running gcd stays above one, and cut when it would fall to one.", time: "O(n log V)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed', input: '[6,10,15,7,9]' },
    { label: 'Blocked by one', input: '[12,18,1,8]' },
    { label: 'Singletons', input: '[5,7,11]' },
    { label: 'Single value', input: '[42]' },
    { label: 'Equal values', input: '[12,12,12,12]' },
    { label: 'Largest values', input: '[60,1,60,1,60,1,60,1,60,1]' },
    { label: 'Long run: 10 items', input: '[25,37,1,17,13,4,16,11,31,17]' },
  ],
}

const renderVisualStep = ({ run, step }) => <SegmentView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumSubarraysGcd() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Greedy from the left is optimal here: if a subarray has gcd above one, every shorter piece inside it does too, so making each piece as long as possible never costs an extra cut.</p>
  </>} />
}
