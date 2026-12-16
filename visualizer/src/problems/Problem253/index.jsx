import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/253.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MeetingRoomsIIScene from './MeetingRoomsIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '253',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Meetings (JSON array of [start, end] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n log n) for the sort plus O(log n) per heap operation, so O(n log n) overall. Space is O(n) for the heap.',
  question: 'Given meeting time intervals, find the minimum number of rooms needed so that no two meetings that overlap share a room. A room can be reused when a meeting ends exactly as the next begins.',
  approaches: [
    { name: 'Min-heap of end times', intuition: 'Process meetings by start time. The heap holds the end time of every room in use; reuse the room that frees earliest when it is free, otherwise open a new one.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function MeetingRoomsIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MeetingRoomsIIScene run={run} step={step} />} />
}

export default withProblemStory(MeetingRoomsIIVisualizer, storyGuide);
