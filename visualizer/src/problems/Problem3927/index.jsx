import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DivisorView from './DivisorView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3927',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of 1 to 12 positive integers up to 100',
  url: 'https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/',
  complexity: 'O(n * d) time for n values and d distinct values, after sorting the distinct values. The visualization caps the array at 12 values.',
  question: "Replace each array value by the smallest present value that divides it, and return the minimum possible sum.",
  approaches: [
    { name: "Smallest present divisor scan", intuition: "Sort the distinct values; for each value pick the smallest present value that divides it.", time: "O(n x d) after sorting", space: "O(d)" },
  ],
  examples: [
    { label: 'Shared divisors', input: '[6, 9, 4, 3]' },
    { label: 'Chain of multiples', input: '[10, 5, 2, 15]' },
    { label: 'Single value', input: '[9]' },
    { label: 'Equal values', input: '[12,12,12]' },
    { label: 'Largest values alternating', input: '[100,1,100,1]' },
    { label: 'Long run: 12 items', input: '[97,26,30,100,99,50,18,56,94,50,31,67]' },
  ],
}

const renderTrace = ({ run, step }) => <DivisorView run={run} step={step} />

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

export default function Problem3927Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} template={template} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
