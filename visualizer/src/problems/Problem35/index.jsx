import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/search-insert-position.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SearchInsertPositionScene from './SearchInsertPositionScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '35',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with strictly increasing "nums" and a "target" integer',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, target: example.target }) })),
  complexity: 'Time is O(log n) because the window halves each step. Space is O(1).',
  question: 'Given a sorted list of distinct integers and a target, return the index of the target, or the index where it would be inserted to keep the order.',
  approaches: [
    { name: 'Binary search with a shrinking window', intuition: 'Compare the midpoint with the target and discard the half that cannot hold the answer. When the window closes, lo is the insertion index.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function SearchInsertPositionVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <SearchInsertPositionScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each comparison uses the sorted order, so the half that cannot hold the answer is discarded.</p>
  </>} />
}

export default withProblemStory(SearchInsertPositionVisualizer, storyGuide);
