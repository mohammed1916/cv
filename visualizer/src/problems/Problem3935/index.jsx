import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem3935View from './Problem3935View'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3935,
  phases: [
    { id: 'start', label: 'Setup', description: 'Sort the starting elements.' },
    { id: 'insert', label: 'Insert', description: 'Place the new value in sorted order.' },
    { id: 'select', label: 'Select', description: 'Read the k-th largest element.' },
    { id: 'power', label: 'Power', description: 'Raise p to that element, modulo 1000000007.' },
    { id: 'done', label: 'Result', description: 'Report p after every query.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums, p and queries ([value, k] pairs)',
  url: 'https://leetcode.com/problems/power-update-after-k-th-largest-insertion-i/',
  complexity: 'O(q * n) time with sorted-list insertion and O(n) space. The statement adds that consecutive k values differ by less than 10; the parser rejects inputs that break this, and the visualization caps nums at 8 values and queries at 6. The rule does not change the algorithm.',
  question: "After each insertion into a list, raise p to the power of the k-th largest value, modulo 1000000007, and report the results.",
  approaches: [
    { name: "Sorted list with modular power", intuition: "Keep values sorted, read the k-th largest with duplicates counted, and apply fast modular exponentiation.", time: "O(q x n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Small run', input: '{"nums":[6,2],"p":5,"queries":[[1,2],[7,1],[4,3]]}' },
    { label: 'Repeated value', input: '{"nums":[0],"p":4,"queries":[[0,2],[9,1]]}' },
    { label: 'Empty list, one insert', input: '{"nums":[],"p":1,"queries":[[1,1]]}' },
    { label: 'Equal values', input: '{"nums":[3,3],"p":3,"queries":[[3,2],[3,1]]}' },
    { label: 'Full list and largest k', input: '{"nums":[9,9,9,9,9,9,9,9],"p":0,"queries":[[0,9]]}' },
    { label: 'Long run: 8 values, 6 queries', input: '{"nums":[1,5,9,3,9,3,5,0],"p":3,"queries":[[0,5],[3,8],[3,8],[8,6],[8,2],[1,5]]}' },
  ],
}

const renderTrace = ({ run, step }) => <Problem3935View run={run} step={step} />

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

export default function Problem3935Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each row is one query: insert, read the k-th largest by position, then raise p. The table keeps every step visible.</p>
  </>} />
}
