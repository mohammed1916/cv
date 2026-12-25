import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'List the lines and gaps.' },
    { id: 'try', label: 'Try side', description: 'Is it also a vertical gap?' },
    { id: 'found', label: 'Found', description: 'This is the largest common side.' },
    { id: 'done', label: 'Complete', description: 'Return the area modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "m", "n", "h_fences" and "v_fences", JSON',
  url: 'https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/',
  complexity: 'O(h squared + v squared) time for the gap sets. The visualization caps each side at 10 and four fences per direction.',
  question: "Find the largest square field that can be formed by removing some fences from a rectangular field.",
  approaches: [
    { name: "Common gap sets", intuition: "Collect every distance between fences (including borders) in both directions, and take the largest distance in common.", time: "O(h^2 + v^2)", space: "O(h^2 + v^2)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"m":4,"n":3,"h_fences":[2,3],"v_fences":[2]}' },
    { label: 'Example 2', input: '{"m":6,"n":7,"h_fences":[2],"v_fences":[4]}' },
    { label: "Smallest grid, no fences", input: '{"m":3,"n":3,"h_fences":[],"v_fences":[]}' },
    { label: "Single horizontal fence", input: '{"m":3,"n":5,"h_fences":[2],"v_fences":[]}' },
    { label: "Largest grid", input: '{"m":10,"n":10,"h_fences":[9],"v_fences":[2,5,8]}' },
    { label: "Long run: four fences each way", input: '{"m":10,"n":10,"h_fences":[2,4,6,8],"v_fences":[3,5,7,9]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label='Candidate sides (largest first)' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MaximumSquareAreaByRemovingFencesFromAField() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A square is possible when one side length is a gap between two horizontal lines and also a gap between two vertical lines.</p>
    <p>Removing fences only deletes gaps, so using every fence gives the largest possible set of sides.</p>
  </>} />
}
