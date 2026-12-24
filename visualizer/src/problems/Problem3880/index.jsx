import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import NearestOppositeView from './NearestOppositeView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3880,
  phases: [
    { id: 'start', label: 'Start', description: 'No pair has been seen yet.' },
    { id: 'scan', label: 'Scan', description: 'Visit the next index.' },
    { id: 'skip', label: 'Skip', description: 'Zeros never form a pair.' },
    { id: 'other', label: 'Other', description: 'Look up the last index of the other value.' },
    { id: 'pair', label: 'Pair', description: 'The opposite value was seen earlier.' },
    { id: 'best', label: 'Best', description: 'This gap is the smallest so far.' },
    { id: 'remember', label: 'Remember', description: 'Store this index for its value.' },
    { id: 'done', label: 'Result', description: 'Report the smallest gap or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (entries are 0, 1 or 2)',
  url: 'https://leetcode.com/problems/minimum-absolute-difference-between-two-values/',
  complexity: 'O(n) time and O(1) space. The official length is up to 100; the visualization caps nums at 20 entries.',
  question: "Find the smallest index distance between a 1 and a 2 in an array of ones and twos, or -1 when one is missing.",
  approaches: [
    { name: "Track the last index of each value", intuition: "Scan once and record the last index of 1 and of 2; each new index gives a candidate distance.", time: "O(n)", space: "O(1)" },
    { name: "Compare every pair", intuition: "Check the distance of every 1 and 2 pair.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[0,1,2,0,1]}' },
    { label: 'No pair', input: '{"nums":[2,0,0,1]}' },
    { label: 'Single zero', input: '{"nums":[0]}' },
    { label: 'Single two', input: '{"nums":[2]}' },
    { label: 'Equal ones', input: '{"nums":[1,1,1]}' },
    { label: 'Alternating extremes, 20 entries', input: '{"nums":[0,2,0,2,0,2,0,2,0,2,0,2,0,2,0,2,0,2,0,2]}' },
    { label: 'Long run: 20 entries', input: '{"nums":[1,1,1,1,2,2,2,0,2,1,2,0,0,0,2,1,0,0,2,0]}' },
  ],
}

const renderTrace = ({ run, step }) => <NearestOppositeView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function MinimumAbsoluteDifferenceBetweenTwoValues() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>A 1 and a 2 form a pair with the nearest opposite value seen before them, so only the latest index of each value needs to be remembered.</p>
    <p>Each index is checked once against the other value, giving a linear scan.</p>
  </>} />
}
