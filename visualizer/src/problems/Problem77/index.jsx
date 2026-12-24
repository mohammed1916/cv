import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/combinations.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CombinationsScene from './CombinationsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '77',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON {"n": ..., "k": ...}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ n: example.n, k: example.k }) })),
  complexity: 'Time is O(k * C(n, k)) because each group is copied when recorded. Space is O(k) for the path, plus the output.',
  question: 'Given integers n and k, return every group of k distinct numbers chosen from 1 to n. The order of groups and of values inside a group does not matter.',
  approaches: [
    { name: 'Backtracking with increasing values', intuition: 'Pick values in increasing order so each group is produced once. Stop a branch early when too few candidates remain for k values.', time: 'O(k * C(n, k))', space: 'O(k)' },
  ],
}

function CombinationsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CombinationsScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><CombinationsVisualizer /></StoryGuideContext.Provider>
}
