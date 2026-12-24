import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Suffix maxima', description: 'Find the largest value to the right of each index.' },
    { id: 'middle', label: 'Middle', description: 'Pair the largest earlier value with the middle value and the best later value.' },
    { id: 'done', label: 'Complete', description: 'Report the best triplet value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with an integer array nums (values 1 to 50)',
  url: 'https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-ii/',
  complexity: 'O(n) time and O(n) space. The visualization caps the array at twelve values.',
  question: "Find the largest value of (nums[i] minus nums[j]) times nums[k] for indices i less than j less than k, or 0 if all are negative.",
  approaches: [
    { name: "Prefix and suffix maxima", intuition: "For each middle index, use the largest value before it and the largest value after it.", time: "O(n)", space: "O(n)" },
    { name: "Check every middle pair", intuition: "Try each middle index with a scan on both sides.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[12,6,1,2,7]}' },
    { label: 'Example 2', input: '{"nums":[1,10,3,4,19]}' },
    { label: "Smallest length", input: "{\"nums\":[1,1,1]}" },
    { label: "Equal values", input: "{\"nums\":[2,2,2,2]}" },
    { label: "Largest values, 12 entries", input: "{\"nums\":[50,49,50,1,50,50,2,50,50,50,50,50]}" },
    { label: "Long run: 12 entries", input: "{\"nums\":[18,49,34,3,41,28,8,34,28,35,41,45]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} />
    <output aria-label="Triplet state">{`Largest before middle: ${step.before}, best: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumOrderedTriplet() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>For a fixed middle index j, the value is (largest before j minus nums[j]) times the largest after j.</p>
    <p>A negative gap can never help, so the answer never drops below zero.</p>
  </>} />
}
