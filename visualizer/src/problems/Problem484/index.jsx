import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-permutation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindPermutationScene from './FindPermutationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '484',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Pattern of I and D',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n): each position is reversed at most once, because the reversed runs do not overlap. Space is O(n) for the permutation.',
  question: 'Given a pattern of I (the next value is larger) and D (the next value is smaller), build the lexicographically smallest permutation of 1 to n+1 that follows it.',
  approaches: [
    { name: 'Identity, then reverse each D run', intuition: 'Start with 1..n+1. Each maximal run of D is a descent that must be reversed; reversing it places the smallest values first, while every I boundary keeps its order.', time: 'O(n)', space: 'O(n)' },
  ],
}

function FindPermutationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindPermutationScene run={run} step={step} />} />
}

export default withProblemStory(FindPermutationVisualizer, storyGuide);
