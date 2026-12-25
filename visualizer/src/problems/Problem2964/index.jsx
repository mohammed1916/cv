import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ResidueTableView from './ResidueTableView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Only the empty subsequence exists.' },
    { id: 'element', label: 'Element', description: 'Fold one number into every size and remainder.' },
    { id: 'done', label: 'Result', description: 'Report the size-3 count for remainder 0.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and d, e.g. {"nums":[1,2,3,4,5],"d":3}',
  url: 'https://leetcode.com/problems/number-of-divisible-triplet-sums/',
  complexity: 'O(n d) time and O(d) extra space for the remainder table, since each number updates three sizes across d remainders. The visualization caps the list at 10 entries and d at 10.',
  question: "Count the triples of positions whose values sum to a multiple of d.",
  approaches: [
    { name: "Residue DP", intuition: "Track counts of chosen values by residue mod d and by how many values have been picked, up to three.", time: "O(n\u00b7d)", space: "O(d)" },
    { name: "Brute force triples", intuition: "Check every triple of positions directly.", time: "O(n^3)", space: "O(1)" },
  ],
  examples: [
    { label: 'Counting five', input: '{"nums":[1,2,3,4,5],"d":3}' },
    { label: 'Equal values', input: '{"nums":[1,1,1,1],"d":3}' },
    { label: 'Three zeros', input: '{"nums":[0,0,0],"d":1}' },
    { label: 'Equal values', input: '{"nums":[3,3,3,3],"d":3}' },
    { label: 'Upper value and d', input: '{"nums":[20,20,20,20,20,20,20,20,20,20],"d":10}' },
    { label: 'Long run: 10 values', input: '{"nums":[19,5,5,13,16,17,18,17,19,10],"d":7}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <ResidueTableView run={run} step={step} />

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

export default function NumberOfDivisibleTripletSums() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Subsequences are tracked by size and remainder, so equal values at different indices are counted separately, as the problem requires.</p>
    </>} />
}
