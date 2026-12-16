import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/student-attendance-record-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import StudentAttendanceScene from './StudentAttendanceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '551',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Number of days n (trace up to ${VISUAL_LIMIT})`,
  examples: authoredExamples.map(example => ({ label: example.label, input: example.n })),
  complexity: 'Time is O(n) with six constant-size states per day. Space is O(1).',
  question: 'Count the attendance records of length n over present, absent and late, where a valid record has at most one absence and no three consecutive lates. Return the count modulo 10^9 + 7.',
  intuition: 'We add one day at a time and repeat the same three choices until the record has n days, then add up the valid records.',
  approaches: [
    { name: 'Day-by-day state DP', intuition: 'Track how many valid records end in each state: the absence count (0 or 1) and the trailing late run (0, 1 or 2). Each day applies three transitions.', time: 'O(n)', space: 'O(1)' },
  ],
}

function StudentAttendanceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <StudentAttendanceScene run={run} step={step} />} />
}

export default withProblemStory(StudentAttendanceVisualizer, storyGuide);
