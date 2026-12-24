import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No element has been counted yet.' },
    { id: 'pick', label: 'Pick x', description: 'Choose an element to test.' },
    { id: 'compare', label: 'Compare', description: 'Scan every element for a strictly larger one.' },
    { id: 'check', label: 'Check', description: 'Compare the greater count with k.' },
    { id: 'count', label: 'Count', description: 'The element qualifies.' },
    { id: 'done', label: 'Result', description: 'Report the number of qualifying elements.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers 0 to 99) and k',
  url: 'https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/',
  complexity: 'O(n^2) in this trace, which compares each element with every other element. Sorting would reduce it to O(n log n).',
  question: "Count the elements that have at least k other elements strictly greater than them.",
  approaches: [
    { name: "Compare every pair", intuition: "Compare each element with every other element and count the greater ones.", time: "O(n^2)", space: "O(1)" },
    { name: "Sort and read the k-th value", intuition: "Sort the values in descending order and check the position k from the top.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[1,2,3,4,5],"k":2}' },
    { label: 'k zero', input: '{"nums":[4,4,1],"k":0}' },
    { label: "Single value", input: "{\"nums\":[9],\"k\":1}" },
    { label: "Equal values", input: "{\"nums\":[3,3,3,3],\"k\":2}" },
    { label: "Largest values, k at maximum", input: "{\"nums\":[99,0,99,0,99,0,99,0,99,0,99,0,99,0],\"k\":14}" },
    { label: "Long run: 14 values", input: "{\"nums\":[56,6,80,81,66,92,86,60,8,13,44,31,52,12],\"k\":7}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at}
      roleAt={i => (step.at >= 0 && step.at !== undefined && i === step.at ? 'compared' : '')} />
    <output aria-label="Count state">{`qualifying so far ${step.total}, greater ${step.greater ?? 0}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountElementsAtLeastKGreater() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An element qualifies when the number of values strictly greater than it reaches k.</p>
    <p>The trace counts that directly for each element, which keeps the rule visible.</p>
  </>} />
}
