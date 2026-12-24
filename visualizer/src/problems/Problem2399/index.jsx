import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import HashMapView from '../../components/shared/HashMapView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty map', description: 'No letter has been seen yet.' },
    { id: 'scan', label: 'First copy', description: 'Record where this letter first appears.' },
    { id: 'check', label: 'Second copy', description: 'Compare the gap with the letter’s distance entry.' },
    { id: 'fail', label: 'Mismatch', description: 'A gap differs from its distance, so the answer is false.' },
    { id: 'done', label: 'Result', description: 'Every gap matched.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String and distances as JSON: {"s": "...", "distance": [26 numbers]}',
  url: 'https://leetcode.com/problems/check-distances-between-same-letters/',
  complexity: 'O(n) time and O(1) extra space for the 26-letter table. The visualization caps input at 52 letters.',
  question: "Check that the two occurrences of each letter in a string are exactly the required distance apart.",
  approaches: [
    { name: "Compare index gaps", intuition: "Record the first position of each letter and check the gap at the second occurrence.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: m and n one apart', input: '{"s":"mnmnoo","distance":[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0]}' },
    { label: 'Three letters twice each', input: '{"s":"mqnqmn","distance":[3,1,4,1,5,9,2,6,5,3,5,8,9,7,9,3,2,3,8,4,6,2,6,4,3,3]}' },
    { label: 'Pair of z', input: '{"s":"zz","distance":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}' },
    { label: 'Equal distances', input: '{"s":"aabb","distance":[5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5]}' },
    { label: 'All 26 letters, maximum distances', input: '{"s":"abcdefghijklmnopqrstuvwxyzzyxwvutsrqponmlkjihgfedcba","distance":[50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50]}' },
    { label: 'Long run: 52 characters', input: '{"s":"qxrgwcvcyoivpjfeodhazdutbpzksnxjmrqwknbmsilyhglateuf","distance":[16,40,43,36,20,35,5,22,10,16,13,30,34,2,36,43,11,41,0,3,49,13,0,38,14,28]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index ?? -1} />
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Result so far">{step.result === null ? 'Still checking' : `Result: ${step.result}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SameLetterDistances() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the first copy’s index needs to be remembered. When the second copy arrives, the number of letters between them is a single subtraction.</p>
    <p>Letters that do not appear are not checked, so their distance entries are ignored.</p>
  </>} />
}
