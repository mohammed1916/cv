import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/subsets.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SubsetsScene from './SubsetsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '78',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Values (JSON array of distinct integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n * 2^n) because there are 2^n subsets and each is copied in O(n). Space is O(n) for the recursion path, plus the output.',
  question: 'Given an array of distinct integers, return every possible subset. The answer may list the subsets in any order.',
  approaches: [
    { name: 'Include or skip, recursively', intuition: 'At each index, branch into a subset that includes the value and one that skips it. Each leaf is one subset.', time: 'O(n * 2^n)', space: 'O(n)' },
    { name: 'Bitmask enumeration', intuition: 'Each number from 0 to 2^n - 1 selects a subset through its set bits. Same output, no recursion.', time: 'O(n * 2^n)', space: 'O(n)' },
  ],
}

function SubsetsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SubsetsScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><SubsetsVisualizer /></StoryGuideContext.Provider>
}
