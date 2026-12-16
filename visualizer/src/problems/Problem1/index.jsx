import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/two-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TwoSumScene from './TwoSumScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '1',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"nums": [...], "target": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: 'Time is O(n) with one pass and O(1) lookups on average. Space is O(n) for the map of values already seen.',
  question: 'Given an array of integers and a target, return the indices of two different positions whose values add up to the target.',
  approaches: [
    { name: 'Hash map of seen values', intuition: 'For each value, look up target minus value among earlier values, then store the current value.', time: 'O(n)', space: 'O(n)' },
  ],
}

function TwoSum() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <TwoSumScene run={run} step={step} />} />
}

export default withProblemStory(TwoSum, storyGuide);
