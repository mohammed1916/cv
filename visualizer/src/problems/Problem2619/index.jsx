import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2619',
  phases: [
    { id: 'check', label: 'Check length', description: 'Is there any element?' },
    { id: 'read', label: 'Read last', description: 'Read the element at length minus one.' },
    { id: 'done', label: 'Result', description: 'Report the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with items (at most 10 values)',
  url: 'https://leetcode.com/problems/array-prototype-last/',
  complexity: 'O(1) time and O(1) extra space.',
  question: "Write a function that returns the last element of an array, or -1 if the array is empty, added to the array prototype.",
  approaches: [
    { name: "Index the last position", intuition: "Return the element at length minus one, or -1 when the length is zero.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"items":["a",2,null]}' },
    { label: 'Empty', input: '{"items":[]}' },
    { label: 'Single value', input: '{"items":[1]}' },
    { label: 'Equal values', input: '{"items":[1,1,1]}' },
    { label: 'Mixed kinds at the limit', input: '{"items":[null,true,false,0,"",[],{},1.5,"x",-1]}' },
    { label: 'Long run: ten values', input: '{"items":["b","a","c","a","d","b","e",1,2,3]}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const items = run.input.items
      const last = items.length - 1
      const answered = step.phase === 'done'
      return <section aria-label="Visual state">
        {items.length === 0
          ? <p className="algorithm-sequence__empty">The array is empty, so there is no index length minus one. The answer is -1.</p>
          : <IndexedSequence label="Array" length={items.length} active={last}
              valueAt={index => JSON.stringify(items[index])}
              roleAt={index => (index === last ? (answered ? 'answer' : 'last index') : '')} />}
        {answered && <output>{`Answer: ${JSON.stringify(run.result)}`}</output>}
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

export default function ArrayPrototypeLast() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The last position is always length minus one, so one read answers the question.</p>
      <p>An empty array has no such position, so the answer is the sentinel -1.</p>
    </>} />
}
