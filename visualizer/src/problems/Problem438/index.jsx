import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-all-anagrams-in-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AnagramWindowScene from './AnagramWindowScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '438',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object: {"s": "text", "p": "pattern"} (lowercase letters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s, p: example.p }) })),
  complexity: 'Time is O(|s|) with a fixed 26-letter comparison per window. Space is O(1) for the letter counts plus the output.',
  question: 'Return the start indices of every substring of s that uses exactly the same letters, with the same counts, as the pattern p.',
  approaches: [
    { name: 'Fixed-size sliding window with counts', intuition: 'Slide a window of the pattern length, adding the entering letter and removing the leaving letter, and compare counts at each position.', time: 'O(|s|)', space: 'O(1)' },
  ],
}

function FindAllAnagramsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <AnagramWindowScene run={run} step={step} />} />
}

export default withProblemStory(FindAllAnagramsVisualizer, storyGuide);
