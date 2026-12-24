import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'rotate', label: 'Rotation', description: 'Try one rotation and price each mirror pair.' },
    { id: 'done', label: 'Complete', description: 'Report the cheapest rotation.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String (JSON object with s)',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/',
  complexity: 'O(n²) time and O(n) space for each rotation. The visualization caps s at 12 letters.',
  question: "Find the cheapest rotation of a string into a palindrome, where mismatched mirror pairs cost forward increments.",
  approaches: [
    { name: "Try every rotation", intuition: "Price the mismatched mirror pairs for each rotation and keep the best total.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"abc"}' },
    { label: 'Example 2', input: '{"s":"yb"}' },
    { label: "Two equal letters", input: "{\"s\":\"aa\"}" },
    { label: "Longest repeated run", input: "{\"s\":\"zzzzzzzzzzzz\"}" },
    { label: "Mirror pattern", input: "{\"s\":\"abcba\"}" },
    { label: "Long run: 12 letters", input: "{\"s\":\"cxbedtskdrbi\"}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label={`Rotation ${step.r >= 0 ? step.r : '-'}: ${step.text} (l and r are the mirror pair being priced)`} length={step.text.length}
      active={step.pair ? step.pair[0] : -1} valueAt={i => step.text[i]}
      roleAt={i => (step.pair && i === step.pair[0] ? 'l' : step.pair && i === step.pair[1] ? 'r' : '')} />
    <table aria-label="Cost per rotation">
      <thead><tr><th>rotation</th><th>string</th><th>cost</th></tr></thead>
      <tbody>{step.table.map(row => <tr key={row.r} data-current={row.r === step.r ? 'yes' : undefined}>
        <td>{row.r}</td><td>{row.text}</td><td>{row.cost}</td></tr>)}</tbody>
    </table>
    <output aria-label="Best">{`Original ${run.input.s}; best so far ${step.best ?? '(none)'}. ${step.message}`}</output>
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

export default function RotatedPalindromeOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A left rotation costs one operation, and a letter can only move forward through the alphabet, so each mirror pair costs the smaller of the two forward distances.</p>
    <p>The answer is the cheapest total over all rotations.</p>
  </>} />
}
