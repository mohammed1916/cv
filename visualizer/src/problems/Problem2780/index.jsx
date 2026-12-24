import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Dominant', description: 'Find the value that appears more than half the time.' },
    { id: 'scan', label: 'Scan splits', description: 'Move the split right and track the dominant count on the left.' },
    { id: 'found', label: 'Valid split', description: 'Both sides keep a majority of the dominant value.' },
    { id: 'done', label: 'Complete', description: 'No valid split exists.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array nums with a dominant value (JSON object)',
  url: 'https://leetcode.com/problems/minimum-index-of-a-valid-split/',
  complexity: 'O(n) time and O(n) space for the value counts. The visualization caps the array at 30 values.',
  question: "Find the smallest split index where both sides have the same dominant value, meaning it appears more than half the time in each part.",
  approaches: [
    { name: "Count once, then prefix counts", intuition: "The only candidate for dominance is the overall majority value; track its prefix count and check each split.", time: "O(n)", space: "O(n)" },
    { name: "Recount each side", intuition: "For each split, count the candidate value on both sides directly.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Split at 2', input: '{"nums":[1,2,2,2]}' },
    { label: 'Split at 4', input: '{"nums":[2,1,3,1,1,1,7,1,2,1]}' },
    { label: 'Two equal values', input: '{"nums":[7,7]}' },
    { label: 'All values equal', input: '{"nums":[3,3,3,3,3]}' },
    { label: 'Boundary: 30 values, 16 of them 1000', input: '{"nums":[1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,805,118,889,466,830,423,772,791,3,588,672,123,930,254]}' },
    { label: 'Long run: 30 values, dominant 1000', input: '{"nums":[1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,906,447,231,9,556,19,147,931,902,177,735,404,735,519]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const { nums } = run.input
    const split = step.index
    return <>
      <IndexedSequence label="Array" length={nums.length} valueAt={i => nums[i]} active={split}
        roleAt={i => (split < 0 ? '' : i <= split ? 'left' : 'right')} />
      <output aria-label="Current step">{`Dominant value ${step.dominant}. ${step.message}`}</output>
    </>
  }

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ValidSplit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A valid split must leave the dominant value as a majority on both sides, and the whole array has only one such candidate.</p>
    <p>Moving the split one step right updates the left count in constant time, so one pass finds the smallest valid index.</p>
  </>} />
}
