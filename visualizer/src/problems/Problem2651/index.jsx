import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Read the arrival hour and the delay.' },
    { id: 'sum', label: 'Add', description: 'Add the delay to the arrival hour.' },
    { id: 'wrap', label: 'Wrap', description: 'Reduce the hour modulo 24.' },
    { id: 'done', label: 'Result', description: 'Report the arrival hour on a 24-hour clock.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arrivalTime (1 to 23) and delayedTime (1 to 24)',
  url: 'https://leetcode.com/problems/calculate-delayed-arrival-time/',
  complexity: 'O(1) time and O(1) space.',
  question: "Given an arrival time and a delay, return the time the arrival is delayed to, wrapping past 24 hours.",
  approaches: [
    { name: "Add and wrap", intuition: "Add the delay to the hour and reduce modulo 24.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Before midnight', input: '{"arrivalTime":9,"delayedTime":4}' },
    { label: 'Wraps', input: '{"arrivalTime":21,"delayedTime":6}' },
    { label: 'Smallest values', input: '{"arrivalTime":1,"delayedTime":1}' },
    { label: 'Largest values', input: '{"arrivalTime":23,"delayedTime":24}' },
    { label: 'Exactly 24 hours later', input: '{"arrivalTime":12,"delayedTime":12}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const { arrivalTime, delayedTime } = run.input
    const reached = step.total
    const roleAt = hour => {
      if (hour === arrivalTime) return 'arrival'
      if (step.phase === 'wrap' || step.phase === 'done') return hour === reached && reached !== arrivalTime ? 'arrives' : ''
      return ''
    }
    return <section aria-label="24-hour clock">
      <IndexedSequence label="24-hour clock" length={24} active={reached ?? arrivalTime} valueAt={hour => `${hour}:00`} roleAt={roleAt} />
      <output aria-label="Clock reading">{`arrival ${arrivalTime} + delay ${delayedTime} = ${arrivalTime + delayedTime}${arrivalTime + delayedTime >= 24 ? `, wrapped to ${reached}` : ''}`}</output>
    </section>
  }

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CalculateDelayedArrivalTime() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The train arrives at the station after adding the delay to the arrival hour.</p>
    <p>A time past 23 wraps around midnight, so the answer is the sum taken modulo 24.</p>
  </>} />
}
