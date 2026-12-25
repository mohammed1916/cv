import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'Both tables start with the empty prefix counted once.' },
    { id: 'zeros', label: 'Ends in 0', description: 'Append a run of zeros of length at most limit after a run of ones.' },
    { id: 'ones', label: 'Ends in 1', description: 'Append a run of ones of length at most limit after a run of zeros.' },
    { id: 'done', label: 'Complete', description: 'Add the two tables at the final cell.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with zero, one, and limit (JSON)',
  url: 'https://leetcode.com/problems/find-all-possible-stable-binary-arrays-i/',
  complexity: 'O(zero * one * limit) time and O(zero * one) space. The visualization caps each input at 8.',
  question: "Count stable binary arrays with a given number of zeros and ones, where no run may be longer than a limit.",
  approaches: [
    { name: "Dynamic programming on the last run", intuition: "Each state adds the arrays that end in the other symbol, with run lengths from one up to the limit.", time: "O(zero * one * limit)", space: "O(zero * one)" },
  ],
  examples: [
    { label: 'Uneven counts, limit four', input: '{"zero":3,"one":5,"limit":4}' },
    { label: 'Limit one, many zeros', input: '{"zero":6,"one":3,"limit":1}' },
    { label: 'Equal counts, limit five', input: '{"zero":5,"one":5,"limit":5}' },
    { label: "Smallest counts", input: "{\"zero\":1,\"one\":1,\"limit\":1}" },
    { label: "Equal counts", input: "{\"zero\":2,\"one\":2,\"limit\":2}" },
    { label: "Largest counts", input: "{\"zero\":8,\"one\":8,\"limit\":8}" },
    { label: "Long run: 8 zeros, 7 ones", input: "{\"zero\":8,\"one\":7,\"limit\":3}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const active = step.cell ? { row: step.cell[0], column: step.cell[1] } : null
    return <>
      <DPTable title="Ends in 0 (rows: zeros, columns: ones)" values={step.ends0} activeCell={active} />
      <DPTable title="Ends in 1 (rows: zeros, columns: ones)" values={step.ends1} activeCell={active} />
      <output aria-label="Result">{step.phase === 'done' ? `Answer: ${run.result}` : `Counting arrays with ${run.input.zero} zeros, ${run.input.one} ones, limit ${run.input.limit}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function StableBinaryArraysOne() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A stable array never has a run longer than limit, because such a run would be a window with only one symbol.</p>
    <p>Each cell adds up the arrays whose last run is the other symbol, with run lengths from 1 to limit.</p>
  </>} />
}
