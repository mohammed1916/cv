import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/permutation-in-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PermutationInStringScene from './PermutationInStringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '567',
  intuition: "We slide a window of s1's length across s2, and we repeat until a window matches or the end of s2 is reached.",
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object with s1 and s2 (JSON, lowercase letters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s1: example.s1, s2: example.s2 }) })),
  complexity: 'Time is O(n * 26) for s2 of length n, because each slide compares letter counts over the alphabet. Space is O(26) for the two count tables.',
  question: 'Return true if some contiguous substring of s2 is a rearrangement of s1, otherwise false.',
  approaches: [
    { name: 'Fixed-size sliding window with letter counts', intuition: 'Keep counts for a window of length |s1|. Each slide adds one letter and removes one, so the counts can be compared in constant time per slide.', time: 'O(n)', space: 'O(1)' },
    { name: 'Try every window and sort', intuition: 'Compare sorted letters of each window with sorted s1.', time: 'O(n * k log k)', space: 'O(k)' },
  ],
}

function PermutationInStringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PermutationInStringScene run={run} step={step} />} />
}

export default withProblemStory(PermutationInStringVisualizer, storyGuide);
