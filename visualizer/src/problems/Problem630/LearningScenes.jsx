// Scenes for the guided story. Every beat is one real trace frame from buildTrace, so the picture always matches the run.
import HeapView from '../../components/shared/HeapView'
import { buildTrace } from './algorithm'

// A small authored schedule for when no run is supplied. It is written for this visualizer, not copied from a statement.
const fallbackInput = [[3, 4], [2, 5], [4, 6]]

// Maps each story scene to the trace phase it draws.
const scenePhase = { start: 'start', take: 'take', drop: 'drop', done: 'done' }

const cell = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const focusCell = { ...cell, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, borderColor: 'var(--primary)' }

// The durations taken so far, as chips. The course this frame concerns is highlighted once.
function TakenChips({ taken, highlight }) {
  if (!taken.length) return <em>no courses taken yet</em>
  let marked = false
  return <div aria-label="Courses taken" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {taken.map((duration, index) => {
      const isFocus = !marked && duration === highlight
      if (isFocus) marked = true
      return <span key={index} style={isFocus ? focusCell : cell}>{duration}</span>
    })}
  </div>
}

// The finish time against the deadline for one frame, with the verdict from the trace.
function DeadlineCheck({ compare }) {
  if (!compare) return null
  return <div aria-label="Deadline check" style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
    <output>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}</output>
    <small>{compare.verdict}</small>
  </div>
}

// Turns one trace frame into a short, plain-language narration built from its numbers.
function narrate(frame) {
  if (frame.phase === 'start') return 'Put the courses in order of their last day. The finish time starts at zero and nothing is taken yet.'
  if (frame.phase === 'take') {
    const { duration, last } = frame.course
    return `Take the course with duration ${duration} and last day ${last}. The finish time is now ${frame.time}, and it must not pass ${last}.`
  }
  if (frame.phase === 'drop') {
    return `The finish time went past the deadline, so drop the longest course taken so far (duration ${frame.course.duration}). That brings the finish time back to ${frame.time}.`
  }
  return `Every course has been checked in deadline order. ${frame.result} course${frame.result === 1 ? '' : 's'} can be kept.`
}

const titles = { start: 'Sort by deadline', take: 'Take a course', drop: 'Drop the longest course', done: 'Count the kept courses' }

// Builds one beat per trace frame of the scene's phase. Each beat carries the real frame, so the drawing reads the run's own state.
export function getLearningSteps({ scene, run }) {
  const phase = scenePhase[scene?.id ?? scene?.phase]
  const frames = (run?.frames ?? buildTrace(fallbackInput).frames).filter(frame => frame.phase === phase)
  return frames.map(frame => ({ title: titles[phase], narration: narrate(frame), frame }))
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? getLearningSteps({ scene, run })[0]?.frame
  if (!frame) return <p>No trace frame is available for this scene.</p>

  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p><strong>{frame.message}</strong></p>
    {frame.heapState && <HeapView {...frame.heapState} />}
    <TakenChips taken={frame.taken} highlight={frame.course?.duration} />
    <p>Finish time {frame.time}</p>
    <DeadlineCheck compare={frame.compare} />
    {frame.phase === 'done' && <output aria-label="Courses kept">Courses kept: {frame.result}</output>}
  </div>
}
