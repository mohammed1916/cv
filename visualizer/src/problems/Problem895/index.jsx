import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OperationLog from '../../components/shared/OperationLog'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Create', description: 'Empty maps and maxfreq = 0.' },
    { id: 'push', label: 'Count value', description: 'Increase the pushed value frequency.' },
    { id: 'place', label: 'Place on level', description: 'Push onto the stack for its new frequency.' },
    { id: 'pop', label: 'Pop top level', description: 'Remove the top of the highest-frequency stack.' },
    { id: 'shrink', label: 'Update', description: 'Lower the frequency and maybe maxfreq.' },
    { id: 'done', label: 'Complete', description: 'All operations processed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Operations (LeetCode JSON: names, args)',
  url: 'https://leetcode.com/problems/maximum-frequency-stack/',
  complexity: 'O(1) per push and pop; O(n) space for the level stacks.',
  question: "Design a stack-like structure where pop removes the most frequent value, breaking ties by most recent push.",
  intuition: 'We apply each push or pop in order, and repeat until every operation has run.',
  approaches: [
    { name: "Frequency map and stack per frequency", intuition: "Track each value's count and keep a stack of values for each count level; pop from the highest level.", time: "O(1) per operation", space: "O(n)" },
  ],
  examples: [
    { label: 'Official', input: '[["FreqStack","push","push","push","push","push","push","pop","pop","pop","pop"],[[],[5],[7],[5],[7],[4],[5],[],[],[],[]]]' },
    { label: 'Tie by recency', input: '[["FreqStack","push","push","push","pop","pop","pop"],[[],[1],[2],[3],[],[],[]]]' },
    { label: 'Repeated value', input: '[["FreqStack","push","push","push","pop","push","pop"],[[],[9],[9],[3],[],[3],[]]]' },
    { label: 'Single push and pop', input: '[["FreqStack","push","pop"],[[],[4],[]]]' },
    { label: 'Largest value', input: '[["FreqStack","push","pop"],[[],[1000000000],[]]]' },
    { label: 'Equal counts, push then pop all', input: '[["FreqStack","push","push","push","pop","pop","pop"],[[],[2],[2],[2],[],[],[]]]' },
    { label: 'Long run: 58 operations', input: '[["FreqStack","push","pop","push","push","pop","push","push","pop","push","push","push","push","push","push","pop","pop","push","push","push","pop","push","push","pop","push","push","push","push","push","push","push","push","push","pop","pop","push","pop","pop","push","push","pop","pop","push","push","push","pop","push","push","pop","push","push","pop","push","push","pop","push","push","push","push"],[[],[2],[],[7],[5],[],[3],[9],[],[0],[6],[6],[2],[2],[2],[],[],[9],[0],[8],[],[8],[8],[],[2],[5],[9],[0],[7],[1],[9],[1],[5],[],[],[6],[],[],[0],[0],[],[],[2],[0],[1],[],[7],[5],[],[1],[9],[],[4],[9],[],[0],[9],[5],[1]]]' },
  ],
}

export default function MaximumFrequencyStack() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ step }) => <>
      <OperationLog title="Operations" ops={step.log} current={step.current >= 0 ? step.log.length - 1 : -1} />
      <IndexedSequence label="Frequency of each value (value → count)" length={step.freq.length} valueAt={i => `${step.freq[i][0]} → ${step.freq[i][1]}`} active={-1} />
      {step.groups.map(([f, items]) => <StackLane key={f} title={`Level ${f}`} items={items} note={f === step.maxfreq ? 'maxfreq' : undefined} />)}
      <output aria-label="Max frequency">maxfreq = {step.maxfreq}</output>
    </>}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p><strong>Why per-frequency stacks?</strong> A value pushed for the k-th time goes on level k, so level k is ordered by when values reached count k. The highest non-empty level holds exactly the most frequent values, and its top is the most recent of them.</p>
    </>} />
}
