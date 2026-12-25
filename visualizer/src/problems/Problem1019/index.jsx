import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem1019Scene from './Problem1019Scene'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Every answer starts at zero and the waiting stack is empty.' },
    { id: 'read', label: 'Read node', description: 'Take the next node in list order.' },
    { id: 'pop', label: 'Answer found', description: 'A waiting node meets a larger value, so that value becomes its answer.' },
    { id: 'push', label: 'Wait', description: 'The node waits for a larger value to its right.' },
    { id: 'done', label: 'Result', description: 'Nodes still waiting keep zero.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of 1 to 14 values, each from 1 to 99',
  url: 'https://leetcode.com/problems/next-greater-node-in-linked-list/',
  complexity: 'O(n) time and O(n) space with a stack. The visualization caps the list at 14 nodes with values up to 99.',
  question: 'For each node in a list, what is the value of the first later node that is larger?',
  intuition: 'Keep a stack of nodes still waiting for a larger value. Each new value settles every waiting node it beats, and then starts waiting itself.',
  approaches: [
    { name: 'Monotonic waiting stack', intuition: 'One pass; the stack stays in decreasing value order.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Rising then falling', input: '[2,1,5]' },
    { label: 'Mixed', input: '[2,7,4,3,5]' },
    { label: 'Descending', input: '[9,7,3]' },
    { label: 'Equal values', input: '[4,4,4,6]' },
  ],
}

export default function Problem1019Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem1019Scene step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A waiting node only needs the first larger value after it, so popping as soon as a larger value arrives is enough.</p>
  </>} />
}
