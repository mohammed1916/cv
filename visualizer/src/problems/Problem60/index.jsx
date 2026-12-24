import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/permutation-sequence.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PermutationSequenceScene from './PermutationSequenceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '60',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with n and k',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ n: example.n, k: example.k }) })),
  complexity: 'Time is O(n²) for building the answer from a pool of n digits, plus O(n) factorial work. Space is O(n).',
  question: 'Given n and a one-based rank k, return the k-th arrangement of the digits 1 to n when all arrangements are listed in order.',
  approaches: [
    { name: 'Factorial blocks', intuition: 'Each position splits the remaining ranks into blocks of (n-1-position)! arrangements. The block index picks the digit, and the remainder carries on inside that block.', time: 'O(n²)', space: 'O(n)' },
  ],
}

function PermutationSequenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PermutationSequenceScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><PermutationSequenceVisualizer /></StoryGuideContext.Provider>
}
