import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The waiting room is empty.' },
    { id: 'arrive', label: 'Arrive', description: 'Someone enters and may raise the peak.' },
    { id: 'leave', label: 'Leave', description: 'Someone leaves the waiting room.' },
    { id: 'done', label: 'Result', description: 'The peak is the chair count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON string of E (enter) and L (leave) letters, 1 to 50 long',
  url: 'https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Find the fewest chairs needed in a waiting room, given a sequence of arrivals and departures.",
  approaches: [
    { name: "Running peak count", intuition: "Each arrival raises the count and each departure lowers it, and the highest running value is the answer.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '"EEELLE"' },
    { label: 'Example 2', input: '"EELLEE"' },
    { label: 'Example 3', input: '"EELELL"' },
    { label: "Single E", input: "\"E\"" },
    { label: "Only L", input: "\"LLLLLLLL\"" },
    { label: "Long run: 50 letters", input: "\"LELELELELELELELELELELELELELELELELELELELELELELELELE\"" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="events" length={run.input.length} valueAt={i => run.input[i]} active={step.at} roleAt={i => (i === step.at ? 'event' : '')} />
    <div aria-label="Waiting count over time" style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 90 }}>
      {(step.history ?? []).map((value, i) => <div key={i} title={`after event ${i}: ${value}`} style={{ width: 14, height: `${(value / Math.max(1, step.best)) * 100}%`, background: 'var(--primary)' }} />)}
    </div>
    <output aria-label="Waiting count">{`waiting now ${step.current}, peak ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function WaitingRoomChairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Chairs must cover the largest number of people waiting at the same moment. Each E raises the count, each L lowers it, and the running peak is the answer.</p>
  </>} />
}
