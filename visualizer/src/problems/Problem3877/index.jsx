import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3877,
  phases: [
    { id: 'start', label: 'Empty subset', description: 'Start with XOR 0 from keeping nothing.' },
    { id: 'add', label: 'Add value', description: 'Each XOR value can extend by this element.' },
    { id: 'done', label: 'Complete', description: 'Report the removals, or -1 if the target is unreachable.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array and target (JSON object with nums and target)',
  url: 'https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/',
  complexity: 'O(n * X) time where X is the number of distinct XOR values reached. The visualization caps input at 14 values.',
  question: "Remove the fewest elements so that the XOR of the remaining elements equals a target.",
  approaches: [
    { name: "Largest kept subset per XOR", intuition: "Keep, for each XOR value reached, the largest subset that produces it.", time: "O(n * X)", space: "O(X)" },
  ],
  examples: [
    { label: 'Five values, target thirteen', input: '{"nums":[7,2,9,4,6],"target":13}' },
    { label: 'Unreachable', input: '{"nums":[2,4],"target":1}' },
    { label: 'Already equal', input: '{"nums":[7],"target":7}' },
    { label: 'Single zero', input: '{"nums":[0],"target":0}' },
    { label: 'Equal values', input: '{"nums":[3,3,3],"target":3}' },
    { label: 'Largest values', input: '{"nums":[10000,0],"target":10000}' },
    { label: 'Long run: 14 values', input: '{"nums":[7955,9436,6516,8792,4307,705,8266,5704,3044,2775,8916,1601,5451,2244],"target":5000}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1} />
    <output aria-label="Reach">{`Adding ${step.value ?? '-'}, reachable XOR values ${step.size}, target ${run.input.target}, result ${step.result ?? 'pending'}`}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function MinimumRemovalsTargetXor() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The table keeps, for each XOR value, the largest subset that reaches it. Removals are the array length minus that largest kept size.</p>
  </>} />
}
