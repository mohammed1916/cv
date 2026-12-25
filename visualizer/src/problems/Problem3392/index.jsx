import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Count zero', description: 'Start with no matching windows.' },
    { id: 'check', label: 'Check window', description: 'Test the three values at this start index.' },
    { id: 'done', label: 'Return', description: 'Return the number of matching windows.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON array of 3 to 12 integers from -100 to 100)',
  url: 'https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Count the subarrays of length three where the sum of the outer values equals half the middle value.",
  approaches: [
    { name: "Scan every window of three", intuition: "Check every window of three values with the given condition.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five mixed values', input: '[-7,12,3,-20,5]' },
    { label: 'Pair of equal values', input: '[50,50,-50]' },
    { label: 'Three ascending values', input: '[1,2,3]' },
    { label: 'Equal values', input: '[5,5,5,5]' },
    { label: 'Extreme values', input: '[-100,100,-100]' },
    { label: 'Long run: 12 values', input: '[42,17,4,-75,-19,-13,34,-15,94,69,-34,59]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.length} valueAt={i => run.input[i]}
      active={step.start >= 0 ? step.start + 1 : -1}
      roleAt={i => (step.start >= 0 && i >= step.start && i <= step.start + 2 ? 'in window' : '')} />
    <output aria-label="Window state">{`${step.message} Matches so far: ${step.count}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountWindows() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each subarray of length three is judged only by its first, middle and last values, so a window slides one index at a time.</p>
    <p>The condition is first plus third equals half the middle. Doubling both sides keeps the comparison in whole numbers.</p>
  </>} />
}
