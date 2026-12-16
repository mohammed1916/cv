import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/merge-intervals.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MergeIntervalsScene from './MergeIntervalsScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '56',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'intervals (JSON array of [start, end] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.intervals) })),
  complexity: 'Time is O(n log n) for the sort, then O(n) for the merge pass. Space is O(n) for the output (plus the sort\'s own working space).',
  question: 'Given a list of [start, end] intervals, combine every group that overlaps or touches into one interval, and return the non-overlapping result.',
  approaches: [
    { name: 'Sort by start, then sweep', intuition: 'After sorting by start, an interval can only overlap the most recent merged block, so one pass with a single running end is enough.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function MergeIntervalsVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <MergeIntervalsScene run={run} step={step} />} />
}

export default withProblemStory(MergeIntervalsVisualizer, storyGuide);
