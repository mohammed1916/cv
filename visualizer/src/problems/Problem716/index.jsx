import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'Start with an empty stack.' },
    { id: 'push', label: 'Push', description: 'Add a value to the top.' },
    { id: 'pop', label: 'Pop', description: 'Remove the top value.' },
    { id: 'top', label: 'Top', description: 'Read the top value without removing it.' },
    { id: 'peekMax', label: 'Peek max', description: 'Find the largest value without removing it.' },
    { id: 'popMax', label: 'Pop max', description: 'Remove the largest value, the most recent if tied.' },
    { id: 'done', label: 'Complete', description: 'All operations are done.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Operations (JSON array)',
  url: 'https://leetcode.com/problems/max-stack/',
  complexity: 'O(n) per popMax with a plain array, which the visualization uses. The visualization caps input at 30 operations.',
  question: "Implement a stack that can also report and remove its largest value.",
  approaches: [
    { name: "Stack with ordered backup", intuition: "Keep values in a stack and a sorted structure of the largest, preferring the most recent of equal values.", time: "O(log n) per operation", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed', input: '[["push",4],["push",9],["push",2],["peekMax"],["popMax"],["top"],["pop"],["peekMax"]]' },
    { label: 'Tied maxima', input: '[["push",2],["push",2],["popMax"],["top"]]' },
    { label: 'Single value', input: '[["push",7],["top"],["peekMax"]]' },
    { label: 'Equal maxima', input: '[["push",5],["push",5],["popMax"],["top"],["peekMax"]]' },
    { label: 'Extreme values', input: '[["push",-1000],["push",1000],["peekMax"],["popMax"],["pop"]]' },
    { label: 'Long run: 30 operations', input: '[["push",27],["push",-859],["push",148],["popMax"],["pop"],["pop"],["push",-874],["push",-227],["push",-522],["push",-610],["push",159],["push",54],["push",182],["push",204],["push",676],["push",-742],["push",-821],["push",108],["peekMax"],["pop"],["push",-57],["top"],["push",-362],["push",53],["push",332],["top"],["popMax"],["push",-797],["popMax"],["push",379]]' },
  ],
}

export default function MaxStack() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <StackLane title="Stack (bottom to top)" items={step.stack.map(String)} note={step.index === null ? undefined : `removing index ${step.index}`} />
    <output aria-label="Result">{step.result === null ? step.message : `Result: ${step.result}`}</output>
  </>} renderReasoning={() => <>
    <p>A plain stack cannot find its largest value quickly. Here popMax scans the stack for the maximum and removes the most recent one, so the stack keeps its order.</p>
    <p>The visualization uses this simple scan. Production solutions keep a second sorted structure for faster popMax.</p>
  </>} />
}
