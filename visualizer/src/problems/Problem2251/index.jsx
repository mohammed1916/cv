import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Sort the start times and the end times separately.' },
    { id: 'person', label: 'Arrival', description: 'Count starts at or before the arrival and ends strictly before it.' },
    { id: 'done', label: 'Complete', description: 'Return the count for each person.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Flowers [start, end] and arrival times (JSON)',
  url: 'https://leetcode.com/problems/number-of-flowers-in-full-bloom/',
  complexity: 'O((F + P) log F) time with binary search. The visualization caps input at 10 flowers and 10 arrivals.',
  question: "For each person arriving at a given time, count the flowers that are in bloom at that moment.",
  approaches: [
    { name: "Sorted starts and ends with binary search", intuition: "Count the flowers that have started minus the flowers that have already finished, using two sorted arrays.", time: "O(n log n + m log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three bloom intervals', input: '{"flowers":[[1,6],[3,9],[8,15]],"people":[2,10,16]}' },
    { label: 'One flower, four people', input: '{"flowers":[[5,5]],"people":[5,6,1,20]}' },
    { label: 'Single flower', input: '{"flowers":[[5,5]],"people":[5]}' },
    { label: 'Equal arrival tie', input: '{"flowers":[[1,20],[1,20]],"people":[10,10]}' },
    { label: 'Long run: ten people', input: '{"flowers":[[1,4],[2,9],[5,5],[6,14],[8,20],[11,12],[13,16],[15,15],[17,20],[3,18]],"people":[1,6,2,9,12,4,25,15,7,20]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Arrival times (people)" length={run.input.people.length} active={step.person}
      valueAt={i => (step.answer[i] === undefined ? `t = ${run.input.people[i]}` : step.answer[i])} />
    <output aria-label="Starts and ends">{`Started: ${step.started}, ended before arrival: ${step.ended}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FlowersInBloom() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Flowers that started by time t minus flowers that ended before t gives the flowers in bloom, because every flower that has ended before t has also started by t.</p>
  </>} />
}
