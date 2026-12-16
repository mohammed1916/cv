import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/next-permutation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NextPermutationScene from './NextPermutationScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '31',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array as JSON, e.g. [1,3,2]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) for n values: one right-to-left scan for the pivot, one for the successor, and one reversal. Space is O(1) because the array is changed in place.',
  question: 'Rearrange a list of integers into the next arrangement in dictionary order, in place. If the list is already the largest arrangement, wrap to the smallest one.',
  approaches: [
    { name: 'Pivot, successor, reverse', intuition: 'Find the rightmost ascent, swap its left value with the smallest larger value to its right, then reverse the descending suffix so it becomes ascending.', time: 'O(n)', space: 'O(1)' },
  ],
}

function NextPermutationVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <NextPermutationScene run={run} step={step} />} />
}

export default withProblemStory(NextPermutationVisualizer, storyGuide);
