import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/find-first-occurrence.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindFirstOccurrenceScene from './FindFirstOccurrenceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '28',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object with "haystack" and "needle" (lowercase)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ haystack: example.haystack, needle: example.needle }) })),
  complexity: 'Time is O(n·m) in the worst case, because each of the n − m + 1 windows can compare up to m characters. Space is O(1).',
  question: 'Given two lowercase strings, return the index of the first place where the needle appears in the haystack as a contiguous block, or -1 if it never appears.',
  approaches: [
    { name: 'Check every window in order', intuition: 'Try each start index from left to right. Compare the needle against the window one character at a time, stop at the first mismatch, and return the first start index that matches completely.', time: 'O(n·m)', space: 'O(1)' },
  ],
}

function FindFirstOccurrenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindFirstOccurrenceScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><FindFirstOccurrenceVisualizer /></StoryGuideContext.Provider>
}
