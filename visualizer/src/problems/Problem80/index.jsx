import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/local--80.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import RemoveDuplicatesIIScene from './RemoveDuplicatesIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '80',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (sorted JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: `Time is O(n) for n values: read visits each value once and write never passes read. Space is O(1) beyond the array. The visual shows at most ${VISUAL_LIMIT} values.`,
  question: 'Given a sorted array, remove the extra copies in place so each value appears at most twice, and report the new length k. Only the first k entries matter.',
  approaches: [
    { name: 'Two pointers with a write boundary', intuition: 'Compare each value with the value two slots back in the accepted prefix. Keep it if it differs from that value, because at most two copies may remain.', time: 'O(n)', space: 'O(1)' },
  ],
}

function RemoveDuplicatesIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveDuplicatesIIScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Two copies of a value may stay, so a value is kept only when it is larger than the value two slots back in the accepted prefix.</p>
  </>} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><RemoveDuplicatesIIVisualizer /></StoryGuideContext.Provider>
}
