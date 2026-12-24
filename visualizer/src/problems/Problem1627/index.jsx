import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { phases, parseInput, buildTrace, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1627',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Cities, threshold and queries (JSON)',
  url: 'https://leetcode.com/problems/graph-connectivity-with-threshold/',
  complexity: 'Union-find over divisor multiples. Near O(n log n) joins, with path walks in this teaching version. The visualization accepts n up to 30.',
  question: "Connect cities whose numbers share a common divisor above a threshold, and answer whether pairs of cities are connected.",
  intuition: "Each divisor above the threshold links all of its multiples into one group. Two cities that share such a divisor are both multiples of it, so they end up together. Each query then compares two group roots.",
  approaches: [
    { name: "Union over multiples", intuition: "For each divisor above the threshold, union its multiples, then answer queries with union-find.", time: "O(n log n) with union-find", space: "O(n)" },
  ],
  examples: [
    { label: 'Twelve cities, threshold 2', input: '{"n":12,"threshold":2,"queries":[[3,9],[5,10],[6,7],[4,11]]}' },
    { label: 'Twelve cities, threshold 3', input: '{"n":12,"threshold":3,"queries":[[6,8],[5,11],[9,12],[10,2]]}' },
    { label: 'Ten cities, one query', input: '{"n":10,"threshold":1,"queries":[[7,10]]}' },
    { label: 'Thirty cities, threshold 5', input: '{"n":30,"threshold":5,"queries":[[6,24],[7,21],[11,22],[14,20]]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
  <IndexedSequence label="Cities (value shows each city's group root)" length={run.input.n} indexOffset={1}
    valueAt={i => `root ${step.roots[i + 1]}`}
    roleAt={i => (step.pair?.includes(i + 1) ? 'pair' : '')} />
</>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function GraphConnectivityWithThreshold() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.answers?.length ? `Answers so far: ${step.answers.map(v => (v ? 'connected' : 'separate')).join(', ')}.` : 'Each query only compares two group roots after all links are made.'}</p>
    <p>Cities a and b are connected when they share a divisor above the threshold. Linking each such divisor with its multiples covers every shared divisor, so one group per component is enough.</p>
    <p><strong>Edge notes:</strong> a threshold at or above n removes every link, a threshold of zero links everything, and a city is always connected to itself.</p>
  </>} />
}
