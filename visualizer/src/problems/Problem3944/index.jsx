import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem3944View from './Problem3944View'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3944,
  phases: [
    { id: 'start', label: 'Setup', description: 'Price every residue for each position group.' },
    { id: 'even', label: 'Even cost', description: 'Total cost of moving even-index values to a residue.' },
    { id: 'odd', label: 'Odd cost', description: 'Total cost of moving odd-index values to a residue.' },
    { id: 'pair', label: 'Pair', description: 'Try one even residue and one different odd residue.' },
    { id: 'done', label: 'Result', description: 'Report the cheapest pair.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers 0 to 20) and k (from 2 to 6)',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/',
  complexity: 'O(n * k + k^2) time and O(k) space: each value is priced against every residue, then every pair of distinct residues is compared. The visualization caps nums at 8 values and k at 6.',
  question: "Change array values with the fewest operations so that even and odd positions use different residues modulo k.",
  approaches: [
    { name: "Residue pricing with pair search", intuition: "Price each residue for even and odd positions, then compare every pair of distinct residues.", time: "O(n x k + k^2)", space: "O(k)" },
  ],
  examples: [
    { label: 'Six values', input: '{"nums":[5,8,2,9,4,7],"k":3}' },
    { label: 'All ones', input: '{"nums":[1,1,1,1],"k":2}' },
    { label: 'Single value', input: '{"nums":[4],"k":2}' },
    { label: 'Equal values', input: '{"nums":[7,7],"k":2}' },
    { label: 'Alternating extremes', input: '{"nums":[20,0,20,0,20,0,20,0],"k":6}' },
    { label: 'Long run: 8 values', input: '{"nums":[7,14,9,0,0,14,14,16],"k":5}' },
  ],
}

const renderTrace = ({ run, step }) => <Problem3944View run={run} step={step} />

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

export default function Problem3944Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A value moves to the nearest number in its target residue class, which costs the shorter way around the mod-k cycle.</p>
  </>} />
}
