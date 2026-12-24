import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IntervalView from '../../components/shared/IntervalView'
import { intervalView } from '../../components/shared/intervalModel.js'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Day numbers', description: 'Convert each of the four dates to a day of the year.' },
    { id: 'arrival', label: 'Latest arrival', description: 'The later of the two arrivals starts the shared stay.' },
    { id: 'departure', label: 'Earliest departure', description: 'The earlier of the two departures ends the shared stay.' },
    { id: 'done', label: 'Complete', description: 'Count the days from the latest arrival to the earliest departure.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arriveAlice, leaveAlice, arriveBob, leaveBob as MM-DD',
  url: 'https://leetcode.com/problems/count-days-spent-together/',
  complexity: 'O(1) time and space, using the fixed month lengths of a non-leap year.',
  question: "Given two people's stay dates in a non-leap year, count the days they are both there.",
  approaches: [
    { name: "Overlap of day numbers", intuition: "Convert the dates to day numbers and take the overlap of the two ranges.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Overlap', input: '{"arriveAlice":"08-15","leaveAlice":"08-18","arriveBob":"08-16","leaveBob":"08-19"}' },
    { label: 'No overlap', input: '{"arriveAlice":"10-01","leaveAlice":"10-31","arriveBob":"11-01","leaveBob":"12-31"}' },
    { label: 'Same single day', input: '{"arriveAlice":"06-10","leaveAlice":"06-10","arriveBob":"06-10","leaveBob":"06-10"}' },
    { label: 'Overlap on one day', input: '{"arriveAlice":"03-01","leaveAlice":"03-05","arriveBob":"03-05","leaveBob":"03-09"}' },
    { label: 'Whole year, both', input: '{"arriveAlice":"01-01","leaveAlice":"12-31","arriveBob":"01-01","leaveBob":"12-31"}' },
    { label: 'Long run: months of overlap', input: '{"arriveAlice":"02-03","leaveAlice":"11-20","arriveBob":"05-14","leaveBob":"09-30"}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { aa, la, ab, lb } = step.days
    return <>
      <table aria-label="Stays as day numbers">
        <thead><tr><th>Person</th><th>Arrives</th><th>Leaves</th></tr></thead>
        <tbody>
          <tr><td>Alice</td><td>{aa}</td><td>{la}</td></tr>
          <tr><td>Bob</td><td>{ab}</td><td>{lb}</td></tr>
        </tbody>
      </table>
      {(() => { const { interval } = intervalView({ title: 'Stays as day numbers (inclusive)', intervals: [
        { start: aa, end: la, label: 'Alice', group: 'Alice', role: 'pending' },
        { start: ab, end: lb, label: 'Bob', group: 'Bob', role: 'pending' },
      ], marker: step.latest, markerLabel: 'latest arrival', closed: true }); return interval ? <IntervalView {...interval} /> : null })()}
      <output aria-label="Current step">{step.message}</output>
      {step.phase === 'done' && <output aria-label="Result">{`Shared days: ${run.result}`}</output>}
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountDaysTogether() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Converting each date to its day of the year turns the question into comparing two intervals of integers.</p>
    <p>The shared days run from the later arrival to the earlier departure, so the count is that difference plus one, or zero when it is negative.</p>
  </>} />
}
