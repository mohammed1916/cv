import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/search-in-rotated-sorted-array-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import SearchRotatedArrayIIScene from './SearchRotatedArrayIIScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '81',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums and target',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: `Time is O(log n) on average and O(n) in the worst case, when duplicates hide the pivot and force one-step shrinks. Space is O(1). The visual shows at most ${VISUAL_LIMIT} values.`,
  question: 'Given a non-decreasing array that was rotated at an unknown pivot and may contain repeated values, decide whether a target value is present.',
  approaches: [
    { name: 'Binary search with a sorted-half test', intuition: 'At each midpoint, one half is always in order. Check whether the target lies in that sorted half; if not, search the other half. Equal ends hide the order, so shrink them by one first.', time: 'O(log n) average, O(n) worst', space: 'O(1)' },
  ],
}

function SearchRotatedArrayIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <SearchRotatedArrayIIScene run={run} step={step} />} />
}

export default withProblemStory(SearchRotatedArrayIIVisualizer, storyGuide);
