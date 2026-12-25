import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Order the values so a kept set is a run of neighbours.' },
    { id: 'window', label: 'Minimum', description: 'Pick the smallest kept value.' },
    { id: 'grow', label: 'Grow', description: 'Extend the run while the next value still fits the limit.' },
    { id: 'record', label: 'Record', description: 'Keep the longest run seen so far.' },
    { id: 'done', label: 'Result', description: 'Removals are the values outside the best run.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (positive integers) and k',
  url: 'https://leetcode.com/problems/minimum-removals-to-balance-array/',
  complexity: 'O(n log n) time for the sort, then O(n) for the two pointers. The visualization caps nums at 20 values.',
  question: "Find the fewest removals from an array so that the remaining values fall within a spread of k.",
  approaches: [
    { name: "Sort and two pointers", intuition: "Sort the values and slide a window whose spread stays within k.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Spread out', input: '{"nums":[1,3,6,9],"k":2}' },
    { label: 'Tight limit', input: '{"nums":[4,4,9,10,30],"k":1}' },
    { label: 'Single value', input: '{"nums":[5],"k":1}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7],"k":2}' },
    { label: 'Largest values and k', input: '{"nums":[1000,1,1000,1],"k":20}' },
    { label: 'Long run: 20 items', input: '{"nums":[800,217,719,500,950,757,976,885,957,703,807,980,107,986,165,624,203,882,1000,482],"k":10}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => {
  const [from, to] = step.phase === 'done' ? run.keep : [step.i, step.j]
  return <>
    <IndexedSequence label="sorted nums" length={run.sorted.length} valueAt={i => run.sorted[i]} active={step.i >= 0 ? step.i : 0}
      roleAt={i => (step.i >= 0 && i === from ? 'l' : step.i >= 0 && i === to - 1 ? 'r' : step.i >= 0 && i > from && i < to - 1 ? (step.phase === 'done' ? 'keep' : 'window') : '')} />
    <output aria-label="Balance check">{`minimum ${step.i >= 0 ? run.sorted[step.i] : 'none'}, top of run ${step.i >= 0 ? run.input.k * run.sorted[step.i] + run.sorted[step.i] : 'none'}, best run ${step.best ?? 0}`}</output>
  </>
}

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumRemovalsToBalanceArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>After sorting, a run is balanced exactly when the spread between its largest and smallest value stays within k times the smallest, so the largest value may reach (k + 1) times the smallest. The smallest value is the left end, so the right end only moves forward.</p>
    <p>Each value is passed by the right pointer at most once, so the whole scan is linear after the sort.</p>
  </>} />
}
