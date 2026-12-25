import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  intuition: 'We repeatedly add the letter with the most copies left, skipping it when it would make three in a row, until no letter can be added.',
  phases: [
    { id: 'start', label: 'Counts', description: 'Start with the given numbers of a, b and c.' },
    { id: 'add', label: 'Add a letter', description: 'Choose the most plentiful letter that is allowed next.' },
    { id: 'stuck', label: 'Stuck', description: 'No allowed letter remains.' },
    { id: 'done', label: 'Complete', description: 'Every letter is used.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'a, b and c (JSON)',
  url: 'https://leetcode.com/problems/longest-happy-string/',
  complexity: 'O(a + b + c) steps with a constant number of letters to compare. The visualization caps each count at 100.',
  question: "Build the longest string using at most a copies of a, b copies of b and c copies of c, without three equal letters in a row.",
  approaches: [
    { name: "Greedy with a run check", intuition: "Add the letter with the most copies left unless it would create three in a row, in which case add the next one.", time: "O(a + b + c)", space: "O(a + b + c)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"a":1,"b":1,"c":7}' },
    { label: 'Impossible', input: '{"a":0,"b":0,"c":3}' },
    { label: 'Single letter', input: '{"a":1,"b":0,"c":0}' },
    { label: 'Equal counts', input: '{"a":2,"b":2,"c":2}' },
    { label: 'Largest counts', input: '{"a":100,"b":100,"c":100}' },
    { label: 'Long run: 137 letters', input: '{"a":61,"b":29,"c":47}' },
  ],
}

export default function StringWithoutTriples() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Letters so far" length={step.s.length} valueAt={k => step.s[k]} active={step.s.length - 1} />
    <StackLane title="String so far" items={[...step.s]} note={`a ${step.left.a} · b ${step.left.b} · c ${step.left.c} left`} />
    <output aria-label="Message">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>Taking the most plentiful letter keeps the counts balanced, so no letter runs out early and leaves a long block of one letter.</p>
    <p>The only exception is a run of two equal letters, which forces the next choice to a different letter.</p>
  </>} />
}
