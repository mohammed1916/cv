import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OperationLog from '../../components/shared/OperationLog'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The stack starts empty.' },
    { id: 'push', label: 'Push', description: 'Add a value if there is room.' },
    { id: 'pop', label: 'Pop', description: 'Remove the top and include its pending increments.' },
    { id: 'increment', label: 'Increment', description: 'Add to the bottom k values with a lazy add.' },
    { id: 'done', label: 'Complete', description: 'Report every pop result.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with max_size and operations such as ["push", 3] (JSON)',
  url: 'https://leetcode.com/problems/design-a-stack-with-increment-operation/',
  complexity: 'O(1) per operation, using one lazy add per stack slot.',
  question: "Design a stack that can add a value to the bottom k items in one operation.",
  approaches: [
    { name: "Lazy increment per slot", intuition: "Store pending increments on each slot and apply them when popping.", time: "O(1) per operation", space: "O(n)" },
  ],
  examples: [
    { label: 'Increment larger than the stack', input: '{"max_size":2,"operations":[["push",4],["increment",1,3],["push",6],["push",8],["pop"],["increment",2,10],["pop"],["pop"]]}' },
    { label: 'Increment covers the whole stack', input: '{"max_size":4,"operations":[["push",3],["push",5],["increment",4,2],["pop"],["push",1],["increment",1,100],["pop"],["pop"]]}' },
    { label: "Pop on empty stack", input: "{\"max_size\":1,\"operations\":[[\"pop\"]]}" },
    { label: "Full stack ignores push", input: "{\"max_size\":1,\"operations\":[[\"push\",1],[\"push\",9],[\"increment\",1,5],[\"pop\"]]}" },
    { label: "Largest stack, eight slots", input: "{\"max_size\":8,\"operations\":[[\"push\",1],[\"push\",2],[\"push\",3],[\"push\",4],[\"push\",5],[\"push\",6],[\"push\",7],[\"push\",8],[\"increment\",8,10],[\"increment\",10,1],[\"pop\"],[\"pop\"]]}" },
    { label: "Long run: 20 operations", input: "{\"max_size\":8,\"operations\":[[\"push\",55],[\"increment\",8,78],[\"pop\"],[\"push\",85],[\"pop\"],[\"push\",40],[\"increment\",7,35],[\"increment\",2,22],[\"increment\",8,29],[\"push\",81],[\"push\",28],[\"pop\"],[\"increment\",7,95],[\"push\",65],[\"push\",25],[\"push\",81],[\"push\",95],[\"push\",36],[\"push\",91],[\"push\",67]]}" },
  ],
}

export default function IncrementStack() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Stack (bottom to top)" length={step.stack.length} valueAt={i => step.stack[i]} active={step.stack.length - 1} />
    <OperationLog title="Operations" ops={run.ops} current={step.op} through={Math.min(step.op, run.ops.length - 1)} />
  </>} renderReasoning={() => <>
    <p>An increment touches only the bottom k values, so it is stored once at the highest affected slot and passed down when that slot is popped.</p>
  </>} />
}
