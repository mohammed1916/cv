import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/252.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MeetingRoomsScene from './MeetingRoomsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '252',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Meetings (JSON array of [start, end] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n log n) for the sort, then O(n) for the neighbour check. Space is O(n) for the sorted copy (or O(log n) if the sort is in place).',
  question: 'Given meeting time intervals, decide whether one person can attend every meeting without any two overlapping. Meetings that only touch at an endpoint do not overlap.',
  approaches: [
    { name: 'Sort then compare neighbours', intuition: 'After sorting by start, any overlap shows up between two adjacent meetings, so one pass is enough.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function MeetingRoomsVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <MeetingRoomsScene run={run} step={step} />} />
}

export default withProblemStory(MeetingRoomsVisualizer, storyGuide);
