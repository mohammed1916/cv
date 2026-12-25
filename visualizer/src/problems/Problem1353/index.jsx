import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import IntervalView from '../../components/shared/IntervalView'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Order events by start day and walk the days in order.' },
    { id: 'attend', label: 'Attend', description: 'Attend the waiting event that ends soonest.' },
    { id: 'done', label: 'Complete', description: 'Report how many events were attended.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with events: an array of [startDay, endDay] pairs (days 1 to 30)',
  url: 'https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/',
  complexity: 'O(n log n) time with a heap for the waiting events. The visualization caps input at 8 events.',
  question: "Attend as many events as possible, one per day.",
  approaches: [
    { name: "Greedy with min-heap", intuition: "Each day take the event that ends soonest among those open.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Staggered starts', input: '{"events":[[2,5],[1,3],[4,4],[6,6]]}' },
    { label: 'Two events on one day', input: '{"events":[[1,4],[2,2],[2,2],[4,5]]}' },
    { label: "Single day", input: "{\"events\":[[5,5]]}" },
    { label: "Equal events", input: "{\"events\":[[1,3],[1,3]]}" },
    { label: "Eight events across the month", input: "{\"events\":[[1,30],[1,30],[30,30],[1,1],[15,16],[2,29],[29,30],[3,4]]}" },
    { label: "Long run: eight random events", input: "{\"events\":[[28,28],[8,22],[13,26],[12,28],[30,30],[20,28],[14,27],[29,29]]}" },
  ],
}

export default function MaxEvents() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const sorted = run.input.events.map((e, i) => i).sort((a, b) => run.input.events[a][0] - run.input.events[b][0] || run.input.events[a][1] - run.input.events[b][1])
    return <>
      <IndexedSequence label="Events in start-day order" length={sorted.length} valueAt={i => JSON.stringify(run.input.events[sorted[i]])} active={sorted.indexOf(step.index)} roleAt={i => (step.attendedIdx.includes(sorted[i]) ? 'attended' : '')} />
      <IntervalView title="Events on the day line" closed marker={step.day} markerLabel={`day ${step.day}`}
        intervals={run.input.events.map(([s, e], i) => ({ start: s, end: e, label: `event ${i}`, role: step.attendedIdx.includes(i) ? 'kept' : 'pending' }))} />
      <output aria-label="Attended">{`Day ${step.day}. Attended: ${step.attended}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>Each day can host one event. Among the events open that day, attending the one that ends soonest never blocks a better choice later.</p>
    <p>A heap keeps the open events ordered by end day, so each day costs logarithmic time.</p>
  </>} />
}
