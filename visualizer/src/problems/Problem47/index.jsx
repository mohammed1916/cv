import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/permutations-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PermutationsIIScene from './PermutationsIIScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '47',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integers that may repeat (JSON array)',
  // Presets with values outside the official range are left out of the picker; config/examples keeps them.
  examples: authoredExamples
    .map(example => ({ label: example.label, input: JSON.stringify(example.nums) }))
    .filter(example => { try { parseInput(example.input); return true } catch { return false } }),
  complexity: 'Time is O(n × n!) in the worst case and space is O(n) for the path, plus the output. The trace view uses six values at most.',
  question: 'Given integers that may repeat, return every distinct ordering that uses each element once.',
  approaches: [
    { name: 'Sorted backtracking with a duplicate-skip rule', intuition: 'Sort the values. At each depth, skip a copy when the equal copy before it is unused, so each distinct ordering is built along exactly one branch.', time: 'O(n × n!)', space: 'O(n)' },
  ],
}

function PermutationsIIVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <PermutationsIIScene run={run} step={step} />} />
}

export default withProblemStory(PermutationsIIVisualizer, storyGuide);
