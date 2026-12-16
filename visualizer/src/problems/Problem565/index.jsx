import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/array-nesting.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ArrayNestingScene from './ArrayNestingScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '565',
  intuition: "We walk each unvisited cycle, and we repeat until every index has been visited and the longest cycle is known.",
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Permutation of 0 to n-1 (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.array) })),
  complexity: 'Time is O(n): every index is marked once and every pointer is followed once. Space is O(n) for the visited flags.',
  question: 'Given a permutation nums of 0 to n-1, treat each index as a pointer to nums[index]. Find the longest cycle of pointers.',
  approaches: [
    { name: 'Walk each cycle with visited flags', intuition: 'Start a walk at every unvisited index, mark each index as it is reached, and stop when the walk reaches a visited index: that walk was one whole cycle.', time: 'O(n)', space: 'O(n)' },
    { name: 'Walk and count without flags', intuition: 'Follow each cycle from its start and count steps until returning to the start; this costs O(n^2) in the worst case.', time: 'O(n^2)', space: 'O(1)' },
  ],
}

function ArrayNestingVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ArrayNestingScene run={run} step={step} />} />
}

export default withProblemStory(ArrayNestingVisualizer, storyGuide);
