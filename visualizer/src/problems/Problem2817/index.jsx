import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Start with an empty set of values that are far enough behind.' },
    { id: 'scan', label: 'Scan', description: 'Add the value x positions back, then check the current value against its neighbours.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest gap found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: {"nums": [...], "x": distance}',
  url: 'https://leetcode.com/problems/minimum-absolute-difference-between-elements-with-constraint/',
  complexity: 'Sorted-set insertions and binary searches: O(n log n). The visualization caps input at 8 numbers.',
  question: "Find the smallest absolute difference between two values whose positions are at least x apart.",
  approaches: [
    { name: "Sorted set with predecessor and successor lookup", intuition: "As the right side slides, insert the value that just became eligible and look up its nearest neighbours in sorted order.", time: "O(n log n)", space: "O(n)" },
    { name: "Check all pairs", intuition: "Compare every eligible pair of values directly.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five values, x of two', input: '{"nums":[7,2,9,4,8],"x":2}' },
    { label: 'Repeated maximum 20', input: '{"nums":[1,20,3,20,5,20,7],"x":5}' },
    { label: "Smallest pair", input: "{\"nums\":[1,1],\"x\":0}" },
    { label: "Equal values", input: "{\"nums\":[6,6,6,6],\"x\":3}" },
    { label: "Largest values", input: "{\"nums\":[20,20,20,20,20,20,20,20],\"x\":7}" },
    { label: "Long run: 8 seeded values", input: "{\"nums\":[15,20,1,14,7,4,9,6],\"x\":4}" },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.j ?? -1} />
    <IndexedSequence label="Eligible values (sorted)" length={step.seen.length} valueAt={i => step.seen[i]} />
    <output aria-label="Best">{`Best gap so far: ${step.best ?? '-'}`}</output>
  </>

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

export default function MinimumAbsoluteDifferenceConstraint() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Only values at least x positions behind the current index are eligible partners, and they are added as the scan moves right.</p>
    <p>In a sorted set, the closest value to the current number is one of its two neighbours, so two checks per index are enough.</p>
  </>} />
}
