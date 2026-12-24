import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import JumpZigzagView from './JumpZigzagView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "List of block heights (e.g. [3,10,4,1])",
  url: "https://leetcode.com/problems/maximum-calories-burnt-from-jumps/",
  complexity: "O(n log n) time for the sort and O(n) for the alternating pass; O(n) space for the sorted copy. Reading used: the route starts on the ground at height zero and alternates highest and lowest. The visualization caps the list at 10 blocks of height 0 to 50.",
  question: "Find the maximum calories burnt from jumps across blocks of given heights.",
  approaches: [
    { name: "Alternate highest and lowest", intuition: "Sort the heights and alternately take the highest and lowest remaining values.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: "Tall first", input: "[3,10,4,1]" },
    { label: "Repeated heights", input: "[0,7,7,2,5]" },
    { label: "Single block", input: "[6]" },
    { label: 'Single zero block', input: '[0]' },
    { label: 'Equal heights', input: '[7,7,7,7]' },
    { label: 'Extreme heights', input: '[50,0,50,0,50,0,50,0,50,0]' },
    { label: 'Long run: 10 blocks', input: '[8,40,14,31,33,9,36,3,29,33]' },
  ],
}

const renderVisual = ({ run, step }) => <><IndexedSequence label="sorted heights" length={run.input.length} valueAt={i => [...run.input].sort((a, b) => a - b)[i]} roleAt={i => i === step.lo ? 'lo' : i === step.hi ? 'hi' : ''} /><JumpZigzagView run={run} step={step} /></>

const renderReasoning = ({ run, step }) => (
        <p>
          {step ? step.message : ''} {run ? `Result: ${JSON.stringify(run.result)}.` : ''}
        </p>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3730Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
  )
}
