import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--389.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import XorDifferenceScene from './XorDifferenceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '389',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Strings s (line 1) and t (line 2), with t one letter longer',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.s}\n${example.t}` })),
  complexity: 'Time is O(n) where n = length of t. Space is O(1) for the accumulator.',
  intuition: 'We do this step and repeat it for every character of s and t until none are left: XOR each code into one number, so matching pairs cancel and only the extra letter remains.',
  question: 'Given lowercase strings s and t, where t is a shuffle of s with one extra letter, return that extra letter.',
  approaches: [
    { name: 'XOR of all characters', intuition: 'XOR every character of s and t into one accumulator. Each letter that appears in both strings cancels to 0, so only the extra letter remains.', time: 'O(n)', space: 'O(1)' },
  ],
}

function FindDifferenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <XorDifferenceScene run={run} step={step} />} />
}

export default withProblemStory(FindDifferenceVisualizer, storyGuide);
