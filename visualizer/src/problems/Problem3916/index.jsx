import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem3916View from './Problem3916View'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3916,
  phases: [
    { id: 'start', label: 'Length 1', description: 'Every single value is a valid start.' },
    { id: 'length', label: 'Length 2', description: 'Two values with unequal neighbours.' },
    { id: 'up', label: 'Rise', description: 'Count prefixes whose last step went up.' },
    { id: 'down', label: 'Fall', description: 'Count prefixes whose last step went down.' },
    { id: 'done', label: 'Total', description: 'Sum all prefix counts of length n.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (array length), l and r (value range); r - l at most 5',
  url: 'https://leetcode.com/problems/number-of-zigzag-arrays-iii/',
  complexity: 'O(n * m^2) time with direct sums, or O(n * m) with running prefix sums, and O(m) space for m = r - l + 1 values. Results are taken modulo 1000000007. The visualization caps n at 8 and m at 6.',
  question: "Count arrays of length n with values from l to r where neighbouring values differ and the steps alternate up and down.",
  approaches: [
    { name: "Last-step DP with prefix sums", intuition: "Track counts per value and last step direction, extending one position at a time with running sums.", time: "O(n x m) with prefix sums", space: "O(m)" },
  ],
  examples: [
    { label: 'Three values', input: '{"n":3,"l":1,"r":3}' },
    { label: 'Four long', input: '{"n":4,"l":1,"r":4}' },
    { label: 'Single value', input: '{"n":1,"l":1,"r":1}' },
    { label: 'Equal start and end', input: '{"n":2,"l":2,"r":2}' },
    { label: 'Widest range', input: '{"n":8,"l":1,"r":6}' },
    { label: 'Long run: n = 8, range 3 to 8', input: '{"n":8,"l":3,"r":8}' },
  ],
}

const renderTrace = ({ run, step }) => <Problem3916View run={run} step={step} />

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

export default function Problem3916Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A zigzag array alternates up and down steps, so the next step must reverse the last one; the two count rows encode exactly that.</p>
  </>} />
}
