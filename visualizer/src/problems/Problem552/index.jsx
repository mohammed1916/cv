import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/student-attendance-record-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import StudentAttendanceRecordIIScene from './StudentAttendanceRecordIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '552',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Record length n (1–40 in this walkthrough)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.n })),
  complexity: 'Time is O(n) for n days with a fixed table of 2 × 3 states. Space is O(1) for the two tables.',
  question: 'Count the length-n attendance records over present, absent and late that have fewer than two absences and never three late days in a row, modulo 1e9+7.',
  intuition: 'We extend every record by one day and repeat that until the length reaches n, then add up the valid records.',
  approaches: [
    { name: 'Dynamic programming on (absences, trailing lates)', intuition: 'Each day extends every state by one symbol. Only the absence count and the current late run matter, so six states are enough.', time: 'O(n)', space: 'O(1)' },
  ],
}

function StudentAttendanceRecordIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <StudentAttendanceRecordIIScene run={run} step={step} />} />
}

export default withProblemStory(StudentAttendanceRecordIIVisualizer, storyGuide);
