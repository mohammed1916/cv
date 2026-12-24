import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'No values kept yet for groups 1, 2 and 3.' },
    { id: 'value', label: 'Extend run', description: 'Each value extends the longest kept run that ends at or below it.' },
    { id: 'done', label: 'Complete', description: 'Delete every value outside the kept run.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums, values 1 to 3 (JSON)',
  url: 'https://leetcode.com/problems/sorting-three-groups/',
  complexity: 'O(n) time and O(1) space. The visualization caps n at 12.',
  question: "Find the fewest deletions so that the array becomes sorted, given values from 1 to 3.",
  approaches: [
    { name: "Longest non-decreasing subsequence over three values", intuition: "Keep the longest valid chain that ends in each value, updating it as each element is read.", time: "O(n)", space: "O(1)" },
    { name: "Try split points", intuition: "Try every pair of boundaries between the 1, 2 and 3 groups.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,1,3,2,1]}' },
    { label: 'Example 2', input: '{"nums":[1,3,2,1,3,3]}' },
    { label: "Single value", input: "{\"nums\":[2]}" },
    { label: "All equal", input: "{\"nums\":[3,3,3,3,3,3,3,3,3,3,3,3]}" },
    { label: "Twelve in a cycle", input: "{\"nums\":[1,2,3,1,2,3,1,2,3,1,2,3]}" },
    { label: "Long run: 12 seeded values", input: "{\"nums\":[1,3,2,1,3,1,1,1,3,2,2,2]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <DPTable title="Longest kept run ending at each value" values={[step.best.slice(1)]} rowLabels={['kept']}
      columnLabels={['1', '2', '3']} activeCell={step.value ? { row: 0, column: step.value - 1 } : null} />
    <output aria-label="Values">{`Values: ${run.input.nums.join(', ')}${step.value ? `; current ${step.value}` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function SortingThreeGroups() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>The values left after deletions must be non-decreasing, so the task is to keep the longest such subsequence and delete the rest.</p>
    <p>Only three values exist, so the best kept run is tracked for each value, and each new value extends the best run among values at or below it.</p>
  </>} />
}
