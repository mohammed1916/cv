import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Table', description: 'Precompute how many digit strings reach each digit sum.' },
    { id: 'count', label: 'Count', description: 'Count integers up to a bound by fixing one smaller digit at a time.' },
    { id: 'done', label: 'Combine', description: 'Subtract the lower count and add the lower bound back if it fits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with num1, num2, min_sum and max_sum',
  url: 'https://leetcode.com/problems/count-of-integers/',
  complexity: 'O(d * 9 * S) time for d digits and digit sums up to S. The visualization caps num2 at 4 digits.',
  question: "Count integers between two numeric strings whose digit sum lies within a range, modulo a fixed number.",
  approaches: [
    { name: "Digit DP", intuition: "Count numbers with a bounded digit sum using a digit-by-digit table.", time: "O(d * 9 * S)", space: "O(d * S)" },
  ],
  examples: [
    { label: 'Three-digit range', input: '{"num1":"105","num2":"312","min_sum":4,"max_sum":8}' },
    { label: 'Example 2', input: '{"num1":"1","num2":"5","min_sum":2,"max_sum":3}' },
    { label: 'Single sum', input: '{"num1":"5","num2":"5","min_sum":5,"max_sum":5}' },
    { label: 'Zero-ending value', input: '{"num1":"10","num2":"10","min_sum":1,"max_sum":1}' },
    { label: 'Largest bounds', input: '{"num1":"1000","num2":"9999","min_sum":1,"max_sum":36}' },
    { label: 'Long run: 1 to 9999', input: '{"num1":"1","num2":"9999","min_sum":20,"max_sum":30}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <output aria-label="Range">{`Range: ${run.input.num1} to ${run.input.num2}, digit sum ${run.input.min_sum} to ${run.input.max_sum}`}</output>
    <output aria-label="Running count">{`Count so far: ${step.total}${step.bound ? ` (bound ${step.bound})` : ''}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CountOfIntegers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Counting integers up to a bound is a digit walk: at each position, a smaller digit leaves every completion free, and those completions are read from the digit-sum table.</p>
    <p>The count for the range is the count up to num2 minus the count up to num1, plus num1 itself when its digit sum fits.</p>
  </>} />
}
