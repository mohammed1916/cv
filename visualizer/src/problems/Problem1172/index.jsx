import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No plates yet; every stack has the same capacity.' },
    { id: 'push', label: 'Push', description: 'Put the value on the lowest stack that has room.' },
    { id: 'pop', label: 'Pop', description: 'Take the top plate from the rightmost non-empty stack.' },
    { id: 'popAtStack', label: 'Pop at stack', description: 'Take the top plate from the given stack.' },
    { id: 'done', label: 'Complete', description: 'Every operation has been answered.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"capacity": n, "operations": [push | pop | popAtStack], "arguments": [...]}',
  url: 'https://leetcode.com/problems/dinner-plate-stacks/',
  complexity: 'O(log n) per push and popAtStack with a min heap of stacks that have room. The visualization caps input at 15 operations.',
  question: "Design a set of stacks with a fixed capacity that can push to the leftmost non-full stack and pop from a chosen index.",
  intuition: "We put each plate on the lowest stack with room, and we answer each operation in turn until every operation has been answered.",
  approaches: [
    { name: "Min-heap of non-full stacks", intuition: "Track stacks that still have room in a min-heap so pushes go to the leftmost open one.", time: "O(log n) per operation", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"capacity":3,"operations":["push","push","push","push","popAtStack","pop","push","popAtStack","pop","pop"],"arguments":[[4],[6],[8],[9],[1],[],[7],[0],[],[]]}' },
    { label: 'Pop from empty stacks', input: '{"capacity":1,"operations":["pop"],"arguments":[[]]}' },
    { label: 'Single push then pop', input: '{"capacity":2,"operations":["push","pop"],"arguments":[[7],[]]}' },
    { label: 'Index beyond the stacks', input: '{"capacity":1,"operations":["popAtStack"],"arguments":[[5]]}' },
    { label: 'Long run: 15 operations', input: '{"capacity":3,"operations":["popAtStack","push","push","push","pop","push","push","push","push","popAtStack","pop","pop","push","popAtStack","push"],"arguments":[[4],[25],[12],[10],[],[13],[1],[23],[28],[3],[],[],[16],[2],[10]]}' },
  ],
}

export default function DinnerPlates() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <table aria-label="Plate stacks">
      <thead><tr><th scope="col">Stack</th><th scope="col">Plates (bottom to top)</th></tr></thead>
      <tbody>{step.stacks.length === 0 ? <tr><td colSpan={2}>No stacks yet</td></tr> : step.stacks.map((s, i) => (
        <tr key={i} className={i === step.picked ? 'is-active' : undefined}><th scope="row">{i}</th><td>{s.length ? s.join(', ') : 'empty'}</td></tr>
      ))}</tbody>
    </table>
    <p>{step.message}</p>
    <p>{`Capacity per stack: ${run.input.capacity}.`}</p>
  </>} renderReasoning={() => <>
    <p>Pushes go to the lowest-numbered stack with room, so a min heap of non-full stack indices answers that in logarithmic time.</p>
    <p>Pops take from the rightmost non-empty stack, so trailing empty stacks are removed first.</p>
  </>} />
}
