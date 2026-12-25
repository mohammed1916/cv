import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty window and no substrings counted.' },
    { id: 'extend', label: 'Extend', description: 'Add the character at the right end of the window.' },
    { id: 'shrink', label: 'Shrink', description: 'Drop characters from the left while both counts exceed k.' },
    { id: 'count', label: 'Count', description: 'Every start from left to right ends at this right edge and is valid.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of valid substrings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a binary string s and k, for example {"s":"10101","k":1}',
  url: 'https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps s at 40 characters.',
  question: "Count substrings where the count of zeros is at most k or the count of ones is at most k.",
  approaches: [
    { name: "Sliding window", intuition: "Grow the right end and move the left end while both counts are above k; each left end adds every valid right end at once.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: six bits, k 2', input: '{"s":"110010","k":2}' },
    { label: 'Own: seven bits, k 3', input: '{"s":"0110111","k":3}' },
    { label: 'Single zero', input: '{"s":"0","k":0}' },
    { label: 'Zero limit', input: '{"s":"1111","k":0}' },
    { label: 'Largest string, k at its length', input: '{"s":"1010101010101010101010101010101010101010","k":40}' },
    { label: 'Long run: 40 generated bits', input: '{"s":"1010101010101010101010101010101010101010","k":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Binary string" length={run.input.s.length} valueAt={index => run.input.s[index]} active={step.right}
      roleAt={index => (step.right >= 0 && step.left <= index && index <= step.right ? 'window' : '')} />
    <output aria-label="Window counts">{`Window zeros ${step.window.zeros}, ones ${step.window.ones}, k = ${run.input.k}. Valid substrings so far: ${step.count}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountKConstraintSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A substring is valid when it has at most k zeros or at most k ones. Shrinking a valid substring keeps it valid, so the valid starts for each end form a block that ends at that end.</p>
    <p>A left pointer that only moves forward finds the first valid start for each right edge, and the block size is added to the count.</p>
  </>} />
}
