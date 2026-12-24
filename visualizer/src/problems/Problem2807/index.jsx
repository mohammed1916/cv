import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import LinkedListLane from '../../components/shared/LinkedListLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Head', description: 'Start at the head of the list.' },
    { id: 'pair', label: 'Neighbours', description: 'Take the gcd of a node and the node after it.' },
    { id: 'insert', label: 'Insert', description: 'Splice the gcd between the two neighbours.' },
    { id: 'done', label: 'Complete', description: 'Return the list with every gcd inserted.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with head (JSON list of positive integers)',
  url: 'https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/',
  complexity: 'O(n) time for n nodes, with constant extra pointers. The visualization caps the list at 12 values.',
  question: "Between each pair of neighbouring nodes in a linked list, insert a node holding the greatest common divisor of their values.",
  approaches: [
    { name: "Single pass insertion", intuition: "Walk the list, and insert the gcd between each node and its successor.", time: "O(n log V)", space: "O(1) extra" },
    { name: "Build a new list", intuition: "Create a fresh list with gcd nodes between the originals.", time: "O(n log V)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"head":[18,6,10,3]}' },
    { label: 'Two nodes', input: '{"head":[7,5]}' },
    { label: "Single node", input: "{\"head\":[5]}" },
    { label: "Equal values", input: "{\"head\":[6,6,6]}" },
    { label: "Largest values", input: "{\"head\":[1000,999,1000]}" },
    { label: "Long run: 12 seeded values", input: "{\"head\":[645,798,11,836,401,290,455,184,45,78,75,388]}" },
  ],
}

const renderVisual = ({ step }) => {
    const roles = Object.fromEntries(step.active.map(id => [id, 'active']))
    return <LinkedListLane title="Linked list" nodes={step.nodes} roles={roles} />
  }

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function InsertGreatestCommonDivisors() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each pair of neighbouring nodes gets one new node holding their gcd, so every original node is visited once.</p>
    <p>The new node is spliced in before moving on, so the walk continues from the original next node.</p>
  </>} />
}
