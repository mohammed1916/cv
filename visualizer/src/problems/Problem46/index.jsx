import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/permutations.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PermutationsScene from './PermutationsScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '46',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Distinct integers (JSON array)',
  // Presets with values outside the official range are left out of the picker; config/examples keeps them.
  examples: authoredExamples
    .map(example => ({ label: example.label, input: JSON.stringify(example.nums) }))
    .filter(example => { try { parseInput(example.input); return true } catch { return false } }),
  complexity: 'Time is O(n × n!) and space is O(n × n!) for the output, plus O(n) for the recursion path. The trace view uses the official size limit of six values.',
  question: 'Given distinct integers, return every ordering that uses each integer exactly once.',
  approaches: [
    { name: 'Backtracking with a used flag per position', intuition: 'Choose one unused position at each depth, recurse, and undo the choice before trying the next position.', time: 'O(n × n!)', space: 'O(n)' },
  ],
}

function PermutationsVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <PermutationsScene run={run} step={step} />} />
}

export default withProblemStory(PermutationsVisualizer, storyGuide);
