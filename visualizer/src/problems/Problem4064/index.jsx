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
  url: 'https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/',
  complexity: 'O(n · k) time and O(k) space with the residue tables. The visualization caps input at 12 numbers.',
  question: "Find the longest subarray whose sum is divisible by k when at most one element may be negated, for larger inputs.",
  approaches: [
    { name: "Prefix remainders with earliest index", intuition: "Keep the earliest start for each remainder with and without one negation, so each position is processed in one pass.", time: "O(n + k)", space: "O(k)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,1,2],"k":3}' },
    { label: 'Example 2', input: '{"nums":[5,3,4],"k":7}' },
    { label: "One negative", input: "{\"nums\":[-5],\"k\":1}" },
    { label: "Equal zeros", input: "{\"nums\":[0,0,0],\"k\":3}" },
    { label: "Extreme values, large k", input: "{\"nums\":[1000,-1000,1000,-1000],\"k\":1000}" },
    { label: "Long run: twelve numbers", input: "{\"nums\":[-818,144,794,16,544,799,724,12,-99,269,845,-151],\"k\":5}" },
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

export default function DivisibleOneNegationII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>For every remainder, the tables keep the earliest start of a subarray with that remainder, with no negation and with exactly one negation.</p>
    <p>A subarray is valid when either table has remainder 0 for it, and an earlier start always gives a longer window.</p>
  </>} />
}
