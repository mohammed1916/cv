import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Index 0 is reached with no jumps.' },
    { id: 'index', label: 'Best arrival', description: 'Take the best earlier index that can jump here.' },
    { id: 'done', label: 'Complete', description: 'Report the jumps to the last index.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers) and target',
  url: 'https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/',
  complexity: 'O(n^2) time and O(n) space. The visualization caps input at 10 numbers.',
  question: "Find the most jumps from index 0 to the last index, where each jump moves forward to a value within a target difference.",
  approaches: [
    { name: "Dynamic programming over indices", intuition: "Let jumps[i] be the best count reaching i; for each i try every earlier reachable j.", time: "O(n^2)", space: "O(n)" },
    { name: "Forward relaxation from each reachable index", intuition: "From each reached index push the improvement to the later indices it can reach.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Target 2', input: '{"nums":[1,3,6,4,1,2],"target":2}' },
    { label: 'Target 0', input: '{"nums":[1,3,6,4,1,2],"target":0}' },
    { label: 'Single value hits target', input: '{"nums":[5],"target":5}' },
    { label: 'Equal values', input: '{"nums":[2,2,2,2],"target":4}' },
    { label: 'Boundary: alternating -20 and 20', input: '{"nums":[-20,20,-20,20,-20,20,-20,20,-20,20],"target":0}' },
    { label: 'Long run: 10 values', input: '{"nums":[-19,18,-6,11,9,8,-14,-11,-17,11],"target":25}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.i} />
    <IndexedSequence label="Most jumps to reach each index (-1 means unreached)" length={step.jumps.length} valueAt={index => step.jumps[index]} active={step.i} />
    <output aria-label="Step">{step.message}</output>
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

export default function MaxJumps() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A jump from j to i is legal when the values differ by at most the target, and it can only go forward.</p>
    <p>Each index is reached in the best way from an earlier reachable index, so the table fills left to right.</p>
  </>} />
}
