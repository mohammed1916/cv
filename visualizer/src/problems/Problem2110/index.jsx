import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2110',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Prices as a JSON array (e.g. [3,2,1,4])',
  url: 'https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/',
  complexity: 'O(n) time and O(1) extra space; the visualization keeps the run length of every day.',
  question: "Count the contiguous periods in a price list where each day's price is exactly one less than the day before, or the period is a single day.",
  approaches: [
    { name: "Run length dynamic programming", intuition: "The run ending on day i extends the run ending on day i minus 1 when the price drops by exactly one; add up all run lengths.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'One long run', input: '[9,8,7,4,3]' },
    { label: 'Two runs', input: '[5,4,4,3,2]' },
    { label: 'Rise breaks it', input: '[6,5,7,6]' }, { label: "Single price", input: "[1]" }, { label: "Equal prices", input: "[5,5,5]" }, { label: "Extreme prices", input: "[100,1,100,1]" }, { label: "Long run: 40 prices", input: "[30,8,92,43,56,76,19,74,69,16,43,63,59,72,61,31,60,75,40,90,60,73,13,55,52,22,11,52,57,96,52,85,60,77,65,52,41,31,21,95]" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Prices" length={run.input.prices.length} valueAt={i => run.input.prices[i]} active={step.i} roleAt={i => (step.marks[i] ? 'today' : '')} />
          <IndexedSequence label="Run length ending on each day" length={step.runs.length} valueAt={i => step.runs[i]} active={step.runs.length - 1} roleAt={() => ''} />
          <p>Periods so far: {step.total}</p>
        </>
      )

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

export default function Problem2110Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"The run ending on day i extends the run ending on day i minus 1 when the price drops by exactly one; add up all run lengths."}</p>}
    />
  );
}
