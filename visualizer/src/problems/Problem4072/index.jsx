import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'index', label: 'Index', description: 'Extend the plus and minus states ending at this index.' },
    { id: 'done', label: 'Complete', description: 'Report the largest alternating sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums)',
  url: 'https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 12 numbers.',
  question: "Find the maximum alternating sum of a subarray when exactly one element may be deleted.",
  approaches: [
    { name: "Two-state DP with one deletion", intuition: "Track alternating sums ending on a plus or minus sign, with and without one skipped element, so later signs shift correctly.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[5,-5,1]}' },
    { label: 'Example 2', input: '{"nums":[10,-5,-100]}' },
    { label: 'Single element', input: '{"nums":[-7]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4]}' },
    { label: 'Value limits', input: '{"nums":[1000,-1000,1000,-1000,1000]}' },
    { label: 'Long run: 12 numbers', input: '{"nums":[465,166,-274,463,-860,821,-624,742,344,-456,-314,793]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} />
    <output aria-label="Best">{`Best alternating sum so far ${step.best}`}</output>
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

export default function AlternatingSumOneDeletion() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each subarray is scored with signs that start at plus. Deleting an element flips the signs after it, so the states track which sign the next element takes.</p>
    <p>The state with one deletion can skip one element, which is why it looks two indices back.</p>
  </>} />
}
