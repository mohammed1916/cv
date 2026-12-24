import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import LinkedListLane from '../../components/shared/LinkedListLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Lists', description: 'Read list1 and list2.' },
    { id: 'locate', label: 'Locate', description: 'Find the node before index a and the node at index b.' },
    { id: 'splice', label: 'Splice', description: 'Link list2 in and reconnect the tail past the removed nodes.' },
    { id: 'done', label: 'Complete', description: 'Report the merged list.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with list1, a, b and list2',
  url: 'https://leetcode.com/problems/merge-in-between-linked-lists/',
  complexity: 'O(a + (b - a) + length of list2) time with O(1) extra pointers. The visualization caps list1 at 10 nodes.',
  question: "Remove nodes from index a to b of one linked list and insert a second list in their place.",
  approaches: [
    { name: "Pointer splice", intuition: "Walk to the node before a and the node after b, then splice the second list in between.", time: "O(a + (b - a) + length of list2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"list1":[0,1,2,3,4,5],"a":3,"b":4,"list2":[10,11,12]}' },
    { label: 'Example 2', input: '{"list1":[0,1,2,3,4,5,6],"a":2,"b":5,"list2":[10,11,12,13,14]}' },
    { label: 'Shortest list', input: '{"list1":[1,2,3],"a":1,"b":1,"list2":[9]}' },
    { label: 'Equal values', input: '{"list1":[4,4,4,4,4],"a":1,"b":3,"list2":[4,4]}' },
    { label: 'Widest range', input: '{"list1":[0,99,0,99,0,99,0,99,0,99],"a":1,"b":8,"list2":[0,99,50,1,2]}' },
    { label: 'Long run: 10 values', input: '{"list1":[7,52,25,78,72,83,99,53,53,86],"a":2,"b":5,"list2":[9,49,48,33,94]}' },
  ],
}

const renderVisualStep = ({ step }) => {
    const roles = {}
    step.removed.forEach(id => { roles[id] = 'removed' })
    return <LinkedListLane title="list1 after splicing" nodes={step.nodes} pointers={step.pointers} roles={roles} note={step.removed.length ? 'shaded nodes are removed' : undefined} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MergeLinkedLists() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The merge touches only two nodes of list1 and the tail of list2. Everything between index a and index b falls away when left points at list2.</p>
    <p>Keeping the node after b in a separate pointer before relinking means the rest of list1 is never lost.</p>
  </>} />
}
