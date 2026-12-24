import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'extend', label: 'Extend', description: 'Add the next element and its new distinct primes.' },
    { id: 'shrink', label: 'Shrink', description: 'Drop the left element while more than k primes remain.' },
    { id: 'record', label: 'Record', description: 'Keep the longest window seen so far.' },
    { id: 'done', label: 'Complete', description: 'Report the longest valid subarray.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers and k (JSON object with nums and k)',
  url: 'https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/',
  complexity: 'O(n · √M) time for distinct prime factors, plus O(n) window moves, and O(number of primes) space. The visualization caps input at 12 numbers.',
  question: "Find the longest subarray that contains at most k distinct prime factors.",
  approaches: [
    { name: "Sliding window on prime counts", intuition: "Slide a window, and shrink whenever more than k distinct primes appear.", time: "O(n x sqrt(M)) for factoring", space: "O(number of primes)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[7,6,10,12,11],"k":3}' },
    { label: 'Example 2', input: '{"nums":[4,6,9,18],"k":4}' },
    { label: "One number", input: "{\"nums\":[2],\"k\":1}" },
    { label: "Equal values", input: "{\"nums\":[6,6,6,6],\"k\":2}" },
    { label: "Largest values", input: "{\"nums\":[1000,2,1000,2],\"k\":4}" },
    { label: "Long run: 12 numbers", input: "{\"nums\":[92,851,655,977,798,830,384,771,39,843,58,493],\"k\":6}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.right}
      roleAt={i => (i >= step.left && i <= step.right ? 'window' : '')} />
    <output aria-label="Window">{`Distinct primes ${step.distinct} of at most ${run.input.k}; best ${step.best}`}</output>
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

export default function LongestKPrimeSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Only the union of distinct primes in a window matters, so the window tracks how many windows each prime appears in.</p>
    <p>When the union grows past k, the left end moves right until the union is back within k.</p>
  </>} />
}
