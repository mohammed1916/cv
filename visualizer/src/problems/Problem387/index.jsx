import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--387.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FirstUniqueCharScene from './FirstUniqueCharScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '387',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String of lowercase letters',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n): one pass to count and one pass to scan. Space is O(k), where k is the number of distinct letters (at most 26).',
  question: 'Return the index of the first letter that appears exactly once in the string, or -1 if none does.',
  intuition: 'We do this step and repeat it until we find a letter with count 1 or run out of letters: count everything first, then scan from the left.',
  approaches: [
    { name: 'Count, then scan', intuition: 'Record how often each letter occurs, then return the first index whose letter has count 1.', time: 'O(n)', space: 'O(k)' },
  ],
}

function FirstUniqueCharVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FirstUniqueCharScene run={run} step={step} />} />
}

export default withProblemStory(FirstUniqueCharVisualizer, storyGuide);
