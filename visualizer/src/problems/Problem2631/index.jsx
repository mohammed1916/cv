import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'
import GroupView from './GroupView'

const definition = {
  number: '2631',
  phases: [
    { id: 'start', label: 'Start', description: 'Empty result.' },
    { id: 'read', label: 'Read key', description: 'Read one item key value.' },
    { id: 'new', label: 'New group', description: 'Create a bucket when needed.' },
    { id: 'append', label: 'Append', description: 'Add the id to its bucket.' },
    { id: 'done', label: 'Result', description: 'The grouped object.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with items (objects with an integer id) and key (the property to group by)',
  url: 'https://leetcode.com/problems/group-by/',
  complexity: 'O(n) time for n items, O(n) extra space for the buckets.',
  question: "Given an array and a function that returns a key, group the items into an object with one array per key.",
  approaches: [
    { name: "Object buckets", intuition: "Compute each item's key and append the item to that key's array.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two groups', input: '{"items":[{"id":1,"g":"a"},{"id":2,"g":"b"},{"id":3,"g":"a"}],"key":"g"}' },
    { label: 'Single item', input: '{"items":[{"id":1,"g":"x"}],"key":"g"}' },
    { label: 'Equal groups tie', input: '{"items":[{"id":1,"g":"a"},{"id":2,"g":"a"}],"key":"g"}' },
    { label: 'Eight items alternating groups', input: '{"items":[{"id":1,"kind":"odd"},{"id":2,"kind":"even"},{"id":3,"kind":"odd"},{"id":4,"kind":"even"},{"id":5,"kind":"odd"},{"id":6,"kind":"even"},{"id":7,"kind":"odd"},{"id":8,"kind":"even"}],"key":"kind"}' },
    { label: 'Long run: eight items in three groups', input: '{"items":[{"id":1,"team":"blue"},{"id":2,"team":"green"},{"id":3,"team":"red"},{"id":4,"team":"blue"},{"id":5,"team":"green"},{"id":6,"team":"red"},{"id":7,"team":"blue"},{"id":8,"team":"green"}],"key":"team"}' },
  ],
}

const renderVisual = ({ step }) => <GroupView view={step.view} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function GroupBy() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>One pass over the items: the key value of each item picks its bucket, and the bucket is created the first time its name appears.</p>
    </>} />
}
