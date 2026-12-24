import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'extend', label: 'Extend', description: 'Add the next element to the residue tables.' },
    { id: 'done', label: 'Complete', description: 'Report the longest valid subarray.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers and k (JSON object with nums and k)',
  url: 'https://leetcode.doocs.org/en/lc/4063/',
  complexity: 'O(n · k) time and O(k) space with the residue tables. The visualization caps input at 12 numbers.',
  question: "Find the longest subarray whose sum is divisible by k when at most one element may be negated.",
  approaches: [
    { name: "Prefix remainders with earliest index", intuition: "Track for each remainder the earliest prefix position, separately for states with and without one negation, so each end is handled in constant time.", time: "O(n + k)", space: "O(k)" },
    { name: "Brute force over subarrays", intuition: "Check every subarray and every negation choice.", time: "O(n^3)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,1,2],"k":3}' },
    { label: 'Example 2', input: '{"nums":[5,3,4],"k":7}' },
    { label: "One number", input: "{\"nums\":[7],\"k\":1}" },
    { label: "Equal values", input: "{\"nums\":[2,2,2,2],\"k\":2}" },
    { label: "Extreme values, large k", input: "{\"nums\":[-1000,1000,-1000,1000],\"k\":1000}" },
    { label: "Long run: twelve numbers", input: "{\"nums\":[-818,-26,-409,233,608,419,-307,-784,-625,783,666,729],\"k\":6}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} />
    <output aria-label="Best">{`Best valid length so far ${step.best}`}</output>
  </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function DivisibleOneNegation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>For every remainder, the table keeps the earliest start of a subarray that has that remainder, with no negation and with exactly one negation.</p>
    <p>A subarray is valid when either table has remainder 0 for it, and a longer window always comes from an earlier start.</p>
  </>} />
}
