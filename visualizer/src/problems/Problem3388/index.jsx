import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no beautiful splits.' },
    { id: 'split', label: 'Split', description: 'Cut the array at two positions.' },
    { id: 'beautiful', label: 'Beautiful', description: 'One part is a prefix of the next.' },
    { id: 'done', label: 'Result', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (3 to 10 integers from 0 to 3)',
  url: 'https://leetcode.com/problems/count-beautiful-splits-in-an-array/',
  complexity: 'O(n^3) time in this direct version, O(n) extra space. The visualization caps nums at 10 values.',
  question: "Count the beautiful splits of an array, where each split compares the values before and after it.",
  approaches: [
    { name: "Check every split", intuition: "For each split point, check the required condition on both sides.", time: "O(n^3)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[1,1,2,1]}' },
    { label: 'None', input: '{"nums":[1,2,3,0]}' },
    { label: 'Smallest length, zeros', input: '{"nums":[0,0,0]}' },
    { label: 'All equal values', input: '{"nums":[2,2,2,2]}' },
    { label: 'Largest length and value', input: '{"nums":[3,3,3,3,3,3,3,3,3,3]}' },
    { label: 'Long run: ten values', input: '{"nums":[3,1,2,2,3,2,0,0,0,3]}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
    <>
      <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.j >= 0 ? step.j : -1}
        roleAt={i => (step.i < 0 ? '' : i < step.i ? 'first' : i < step.j ? 'second' : 'third')} />
      <output aria-label="Split">{step.i < 0 ? `Beautiful splits: ${step.count}` : `Cuts at ${step.i} and ${step.j}: ${step.reason}. Count ${step.count}`}</output>
    </>
  )


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountBeautifulSplits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A split into three parts is beautiful when the first part is a prefix of the second, or the second is a prefix of the third.</p>
    <p>Both conditions are checked for every pair of cuts, and a split satisfying either one is counted once.</p>
  </>} />
}
