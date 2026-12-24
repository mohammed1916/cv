import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ArrangementView from './ArrangementView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3942',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array holding each value from 0 to n minus 1 once (n up to 8)',
  url: 'https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/',
  complexity: 'O(n) states per breadth-first level in this direct form, with at most 2n reachable arrangements. The visualization caps the permutation at 8 values.',
  question: "Using whole-array reversal and left rotation, find the fewest operations that sort a permutation.",
  approaches: [
    { name: "Breadth-first search over arrangements", intuition: "Explore arrangements reachable by reversing or rotating, level by level, until sorted order appears.", time: "O(n) states per level, at most 2n reachable", space: "O(n)" },
  ],
  examples: [
    { label: 'Rotated', input: '[2, 3, 0, 1]' },
    { label: 'Impossible', input: '[0, 2, 1, 3]' },
    { label: 'Single value', input: '[0]' },
    { label: 'Two values swapped', input: '[1,0]' },
    { label: 'Reversed largest', input: '[7,6,5,4,3,2,1,0]' },
    { label: 'Long run: 8 values', input: '[1,4,7,6,0,3,5,2]' },
  ],
}

const renderTrace = ({ run, step }) => <ArrangementView run={run} step={step} />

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

export default function Problem3942Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
