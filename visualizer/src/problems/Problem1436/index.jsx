import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1436',
  inputLabel: 'Roads as a JSON array of [from, to] pairs',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  question: 'Find the city that has no outgoing trip.',
  intuition: 'A city that has a road leaving it cannot be the final stop. Mark every departure first, then the one arrival that was never marked is the answer.',
  approaches: [
    { name: 'Set of departures', intuition: 'Collect the departure cities, then return the first arrival city missing from that set.', time: 'O(n)', space: 'O(n)' },
    { name: 'Brute force scan', intuition: 'For each arrival, scan all roads to see whether that city departs somewhere.', time: 'O(n²)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Shuffled chain', input: '[["Dakar","Lagos"],["Hanoi","Dakar"],["Lagos","Accra"]]' },
    { label: 'Three-stop trip', input: '[["Hanoi","Kyoto"],["Kyoto","Porto"],["Porto","Quito"]]' },
    { label: 'Single road', input: '[["Turin","Nairobi"]]' },
    { label: 'Branching trips', input: '[["Turin","Osaka"],["Turin","Rimini"],["Osaka","Hilo"],["Rimini","Hilo"]]' },
    { label: 'Twenty roads in a chain', input: '[["Stop0","Stop1"],["Stop1","Stop2"],["Stop2","Stop3"],["Stop3","Stop4"],["Stop4","Stop5"],["Stop5","Stop6"],["Stop6","Stop7"],["Stop7","Stop8"],["Stop8","Stop9"],["Stop9","Stop10"],["Stop10","Stop11"],["Stop11","Stop12"],["Stop12","Stop13"],["Stop13","Stop14"],["Stop14","Stop15"],["Stop15","Stop16"],["Stop16","Stop17"],["Stop17","Stop18"],["Stop18","Stop19"],["Stop19","Stop20"]]' },
  ],
  complexity: 'Time O(n) · Space O(n) for the set of departing cities.',
  url: 'https://leetcode.com/problems/destination-city/',
}

const chip = (active, tone) => ({
  display: 'inline-block', margin: '2px 4px', padding: '2px 8px', borderRadius: 6,
  border: '1px solid currentColor', opacity: active ? 1 : 0.55,
  background: tone ? 'rgba(8,145,178,0.18)' : 'transparent',
})

function DestinationVisual({ step }) {
  const { roads, outgoing, checking, answer } = step.snapshot
  return <div style={{ padding: 8 }}>
    <h4>Roads</h4>
    <div>{roads.map(([from, to], i) => <span key={i} style={chip(i === checking, i === checking)}>
      {from} → {to}
    </span>)}</div>
    <h4>Cities marked as departing</h4>
    <div>{outgoing.length ? outgoing.map(city => <span key={city} style={chip(true, true)}>{city}</span>)
      : <em>none yet</em>}</div>
    {answer && <p><strong>Destination: {answer}</strong></p>}
  </div>
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => <DestinationVisual step={run.frames.at(-1)} />,
}

export default function DestinationCity() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    renderVisual={({ step }) => <DestinationVisual step={step} />}
    renderReasoning={({ step }) => <>
      <p>{step.snapshot.answer ? `Answer so far: ${step.snapshot.answer}.` : 'Each city that starts a road is marked; the first arrival city never marked is the answer.'}</p>
      <p>The destination is the one arrival that never departs, so every road marks its departure city and the single unmarked arrival is reported. Checking the departures first keeps the answer independent of the road order.</p>
    </>} />
}
