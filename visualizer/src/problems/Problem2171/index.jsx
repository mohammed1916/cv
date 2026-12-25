import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import BagsView from './BagsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2171',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Bag sizes as JSON, e.g. [4,1,6,5]',
  url: 'https://leetcode.com/problems/removing-minimum-number-of-magic-beans/',
  complexity: 'O(n log n) time for the sort and O(n) for the scan. The visualization caps the bags at 12, each from 1 to 20.',
  question: "Remove the fewest magic beans so that every remaining non-empty bag holds the same number of beans.",
  approaches: [
    { name: "Sort and try each bag as the target", intuition: "Sort the bags; if the target is a bag's count, remove the smaller bags entirely and trim the larger ones to match.", time: "O(n log n)", space: "O(1) extra" },
  ],
  examples: [
    { label: 'Single bag', input: '[7]' },
    { label: 'Equal bags', input: '[3,3,3]' },
    { label: 'One small bag', input: '[1,5,5]' },
    { label: 'One huge bag', input: '[1,1,1,20]' },
    { label: 'Pairs at two sizes', input: '[2,2,9,9]' },
    { label: 'Distinct sizes', input: '[1,2,3,4]' },
    { label: 'Twelve bags', input: '[1,1,1,1,1,1,1,1,1,1,1,20]' },
  ],
}

const renderVisual = ({ run, step }) => <BagsView run={run} step={step} />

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

export default function Problem2171Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} For a chosen target size, smaller bags are emptied and larger ones reduced; sorted counts give the cost of each target.</p>}
    />
  )
}
