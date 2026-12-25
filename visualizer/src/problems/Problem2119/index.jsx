import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2119',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Whole number from 0 to 1000000',
  url: 'https://leetcode.com/problems/a-number-after-a-double-reversal/',
  complexity: 'O(d) time for d digits; O(1) extra space.',
  question: "Decide whether reversing a number twice gives back the original number.",
  approaches: [
    { name: "Trailing zero check", intuition: "Reversing drops the trailing zeros of a number, so a double reversal changes it only when the number ends in zero.", time: "O(digits)", space: "O(1)" },
  ],
  examples: [
    { label: 'No trailing zero', input: '1234' },
    { label: 'Trailing zero lost', input: '4090' },
    { label: 'Internal zeros', input: '9009' }, { label: "Smallest number", input: "0" }, { label: "Largest allowed", input: "1000000" }, { label: "Trailing zeros", input: "700700" }, { label: "Long run: six digits", input: "987600" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => (
        <>
          <RecordStateTable label="Reversal stages" columns={['stage', 'input', 'output', 'digits read']} rows={[{ stage: 'original', input: step.stage === 'first' || step.stage === 'second' || step.stage === 'compare' || step.stage === 'done' ? step.input : '', output: '', 'digits read': '' }, { stage: 'reversed once', input: step.stage === 'second' || step.stage === 'compare' || step.stage === 'done' ? step.input : step.stage === 'first' ? step.input : '', output: step.stage === 'second' || step.stage === 'compare' || step.stage === 'done' ? step.input : step.output, 'digits read': step.steps.map(s => s.digit).join(' ') }]} />
          <p>Compare: {step.output} with the original {step.input}</p>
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

export default function Problem2119Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Reversing drops the trailing zeros of a number, so a double reversal changes it only when the number ends in zero."}</p>}
    />
  );
}
