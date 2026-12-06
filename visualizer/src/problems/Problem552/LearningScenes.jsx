// Guided story scenes for Problem 552. Every beat is one real trace frame from buildTrace(n),
// so the table shown is the table the solver actually held at that step.
import StudentAttendanceRecordIIScene from './StudentAttendanceRecordIIScene'

const PHASE_TITLE = {
  init: 'Empty record',
  day: 'Start a day',
  present: 'Mark present',
  absent: 'Mark absent',
  late: 'Mark late',
  commit: 'Keep the new table',
  sum: 'Add the final table',
  done: 'Answer',
  error: 'Invalid input',
}

function sumTable(table) {
  return table.reduce((total, row) => total + row.reduce((rowTotal, value) => rowTotal + value, 0), 0)
}

// Narration written from the frame's own numbers: which cell changed and what it now holds.
function narrate(frame) {
  const { phase, n, day, dp, nxt, changed = [] } = frame
  const [a, l] = changed[0] ?? [0, 0]
  switch (phase) {
    case 'init':
      return `The record has ${n} days to build. Before day 1 the only record is the empty one, so the table has a single 1 at no absences and no trailing lates.`
    case 'day':
      if (changed.length === 0) {
        return `Day ${day} of ${n}. The table for the next day starts with every cell at zero.`
      }
      return `Look at the cell with ${a} absence(s) and a late run of ${l}. It holds ${dp[a][l]} record(s), so each of the three day types can extend it.`
    case 'present':
      return `Present keeps the absence count and resets the late run. ${dp[a][l]} record(s) move into the cell with ${a} absence(s) and no trailing lates.`
    case 'absent':
      return `Absent is allowed because there are fewer than two absences so far. The records move up one absence and reset the late run to zero.`
    case 'late':
      return `Late is allowed because the trailing late run is below three. The late run grows by one and the absence count stays at ${a}.`
    case 'commit':
      return day === n
        ? `Day ${day} is the last day, so this table is the answer table. The day loop ends after this step.`
        : `Day ${day} is complete. The new table replaces the old one and day ${day + 1} starts from it.`
    case 'sum':
      return `All ${n} days are processed. Add the six cells of the final table to count every rewardable record.`
    case 'done':
      return `The sum is ${frame.result}, reduced modulo 1000000007. That is the number of valid records of length ${n}.`
    default:
      return `Total in this table: ${sumTable(nxt ?? dp)}.`
  }
}

// One beat per trace frame. The title names the operation; the frame carries the table state.
export function getLearningSteps({ scene, run } = {}) {
  if (!scene || !run?.frames?.length) return []
  return run.frames.map(frame => ({
    title: PHASE_TITLE[frame.phase] ?? scene.title,
    narration: narrate(frame),
    frame,
  }))
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames.at(-1)
  if (!frame) return <p>Nothing to show for this step.</p>
  return <>
    <StudentAttendanceRecordIIScene run={run} step={frame} />
    <p role="status">{beat?.narration ?? scene?.title ?? ''}</p>
  </>
}
