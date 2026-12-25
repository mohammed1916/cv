import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty output list.' },
    { id: 'enter', label: 'Open array', description: 'Walk into a nested array before its siblings.' },
    { id: 'yield', label: 'Yield value', description: 'Emit a plain value in order.' },
    { id: 'done', label: 'Complete', description: 'All values have been yielded.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Nested array as JSON: {"arr": [...]}',
  url: 'https://leetcode.com/problems/nested-array-generator/',
  complexity: 'O(m) time for m values, plus the recursion depth. The visualization caps input at 30 values and 5 levels.',
  question: "Write a generator that walks a nested array and yields each non-array value in order, including nested ones.",
  approaches: [
    { name: "Recursive generator", intuition: "Recurse into each nested array and yield each value as it is reached.", time: "O(m)", space: "O(depth)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"arr":[1,2,3]}' },
    { label: 'Nested', input: '{"arr":[[1,2],3,[[4]]]}' },
    { label: 'Empty array', input: '{"arr":[]}' },
    { label: 'Smallest value nested', input: '{"arr":[[[-1000]]]}' },
    { label: 'Five levels deep', input: '{"arr":[[[[[1000]]]]]}' },
    { label: 'Long run: 16 items, 21 values', input: '{"arr":[[-552],[[-698,698]],-196,[614],[[-664,664]],-885,[788],[[-521,521]],-75,[-413],[[-44,44]],650,[-829],[[806,-806]],365,[421]]}' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label="Yielded values" length={step.output.length} valueAt={i => step.output[i]}
      active={step.output.length - 1} />
    <output aria-label="Current position">{`Depth ${step.depth}, path ${step.path}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function NestedArrayGenerator() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A generator with yield* hands control to each nested array in turn, so the values come out in the order they appear when read left to right.</p>
    <p>This visualization uses the same recursion but collects the values in a list so every yield can be inspected.</p>
  </>} />
}
