import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'extend', label: 'Extend', description: 'Add the next element to the valid window.' },
    { id: 'shrink', label: 'Shrink', description: 'Drop the left element while the new value would complete a triple.' },
    { id: 'done', label: 'Complete', description: 'Report the longest valid subarray.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums)',
  url: 'https://www.talentd.in/fleetcode/problems/longest-subarray-with-restricted-pair-sums',
  complexity: 'O(n · w) time for window width w, and O(w) space. The visualization caps input at 12 numbers.',
  question: "Find the longest subarray in which no three distinct positions form a pair sum that breaks the restriction.",
  approaches: [
    { name: "Sliding window", intuition: "Grow the window to the right while the restriction holds; when a new element breaks it, shrink from the left.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,3,5,3,2,1]}' },
    { label: 'Example 2', input: '{"nums":[3,4,5,6]}' },
    { label: "Single value", input: "{\"nums\":[1]}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4]}" },
    { label: "Largest value", input: "{\"nums\":[500,1,500,1,500]}" },
    { label: "Long run: twelve values", input: "{\"nums\":[46,414,351,92,338,235,204,351,120,433,96,53]}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.right}
      roleAt={i => (i >= step.left && i <= step.right ? 'window' : '')} />
    <output aria-label="Best">{`Window [${step.left}..${step.right}], best ${step.best}`}</output>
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

export default function RestrictedPairSums() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A window is valid when no three distinct positions have nums[i] + nums[j] = nums[k]. Making a window longer never removes a conflict, so the window only moves forward.</p>
    <p>Each new element is checked against the window: it may be the sum, or one addend whose partner is already present.</p>
  </>} />
}
