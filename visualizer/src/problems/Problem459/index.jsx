import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/repeated-substring-pattern.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import RepeatedSubstringScene from './RepeatedSubstringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '459',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Lowercase letters (up to ${VISUAL_LIMIT} drawn)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n^2) in the worst case (one rebuild and comparison per divisor). Space is O(n) for the rebuilt candidate.',
  question: 'Decide whether a lowercase string can be built by writing one shorter block several times in a row, with at least two copies.',
  approaches: [
    { name: 'Try divisor lengths and rebuild', intuition: 'Only lengths that divide n can tile the string. Rebuild the prefix repeated and compare.', time: 'O(n^2)', space: 'O(n)' },
    { name: 'Rotation check', intuition: 'The string is repeated exactly when it appears inside s + s with the outer characters removed. Used as the test oracle.', time: 'O(n^2) with a naive search', space: 'O(n)' },
  ],
}

function RepeatedSubstringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RepeatedSubstringScene run={run} step={step} />} />
}

export default withProblemStory(RepeatedSubstringVisualizer, storyGuide);
