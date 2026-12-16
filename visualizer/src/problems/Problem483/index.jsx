import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/smallest-good-base.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SmallestGoodBaseScene from './SmallestGoodBaseScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '483',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (decimal string)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.n })),
  complexity: 'About O(log^3 n) big-integer steps: roughly log n digit counts, each with a binary search of about log n probes that sums at most log n powers. Space is O(log n) for the digits.',
  question: 'Given n, find the smallest base k at least 2 in which n is written using only the digit 1. Return the base as a string.',
  approaches: [
    { name: 'Digit count, then binary search', intuition: 'Try the largest digit count first, because more digits force a smaller base. For each count, binary search the base whose all-ones sum equals n. Fall back to n - 1 when no longer form fits.', time: 'O(log^3 n)', space: 'O(log n)' },
  ],
}

function SmallestGoodBaseVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SmallestGoodBaseScene run={run} step={step} />} />
}

export default withProblemStory(SmallestGoodBaseVisualizer, storyGuide);
