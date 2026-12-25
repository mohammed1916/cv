import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, PREDICATES } from './algorithm'

const definition = {
  number: '2634',
  phases: [
    { id: 'start', label: 'Start', description: 'Create an empty result list.' },
    { id: 'check', label: 'Check', description: 'Test the element with its index.' },
    { id: 'keep', label: 'Keep', description: 'The test holds, so the element is kept.' },
    { id: 'skip', label: 'Skip', description: 'The test fails, so the element is dropped.' },
    { id: 'done', label: 'Result', description: 'The kept elements in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with arr (up to 10 whole numbers) and fn ("aboveIndex", "positive" or "even")',
  url: 'https://leetcode.com/problems/filter-elements-from-array/',
  complexity: 'O(n) time and O(n) space for the kept list.',
  question: "Given an array and a filter function, return only the elements for which the filter returns a truthy value.",
  approaches: [
    { name: "Filter loop", intuition: "Keep each element when the predicate accepts it, preserving order.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Above index', input: '{"arr":[4,1,9,0,12]}' },
    { label: 'Positive', input: '{"arr":[3,-2,0,7],"fn":"positive"}' },
    { label: 'Dropped', input: '{"arr":[0,1,2]}' },
    { label: 'Single zero', input: '{"arr":[0]}' },
    { label: 'Equal values', input: '{"arr":[2,2,2]}' },
    { label: 'Extreme values with positive rule', input: '{"arr":[30,-5,30,-5,30,-5,30,-5,30,-5],"fn":"positive"}' },
    { label: 'Long run: ten values', input: '{"arr":[28,7,10,13,8,23,26,1,4,19]}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const { arr } = run.input
      const kept = new Set(step.view.keptIndices)
      const checked = step.view.focus
      const roleAt = index => {
        if (kept.has(index)) return 'kept'
        if (index < checked || (checked === -1 && step.phase === 'done')) return 'dropped'
        return ''
      }
      return <section aria-label="Filter state">
        <p className="algorithm-sequence__note">{`Test: ${PREDICATES[run.input.fn].label}. The index is the position in the input.`}</p>
        <IndexedSequence label="Input" length={arr.length} active={checked} valueAt={index => arr[index]} roleAt={roleAt} />
        <IndexedSequence label="Kept" length={step.view.keptIndices.length} active={-1} valueAt={index => arr[step.view.keptIndices[index]]} roleAt={index => `index ${step.view.keptIndices[index]}`} />
      </section>
    }

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FilterElementsFromArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>The callback is called once per element with that element and its index. A truthy answer keeps the element; a falsy answer drops it.</p>
      <p>{step.view.verdict === false ? 'This test failed, so nothing is added.' : step.view.verdict ? 'This test passed, so the element joins the kept list.' : 'The kept list keeps the original order.'}</p>
    </>} />
}
