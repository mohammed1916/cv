import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/search-in-rotated-sorted-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SearchInRotatedSortedArrayScene from './SearchInRotatedSortedArrayScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '33',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON: {"nums": [...], "target": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: 'Time is O(log n): every step discards half of the window. Space is O(1).',
  question: 'A distinct ascending array has been rotated at an unknown pivot. Return the index of the target, or -1 when it is absent, in logarithmic time.',
  approaches: [
    { name: 'Linear scan', intuition: 'Compare every value with the target. Simple, but it ignores the sorted structure.', time: 'O(n)', space: 'O(1)' },
    { name: 'Binary search with the sorted half', intuition: 'At each middle index one half is sorted. If the target lies in that sorted range, keep that half; otherwise keep the other.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function SearchInRotatedSortedArrayVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <SearchInRotatedSortedArrayScene run={run} step={step} />} />
}

export default withProblemStory(SearchInRotatedSortedArrayVisualizer, storyGuide);
