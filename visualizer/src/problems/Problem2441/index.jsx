import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import HashMapView from '../../components/shared/HashMapView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Set', description: 'Put every number in a hash set.' },
    { id: 'check', label: 'Check negative', description: 'Look up the negative of a positive number.' },
    { id: 'match', label: 'Pair found', description: 'Both k and -k are present; keep the larger k.' },
    { id: 'skip', label: 'Skip', description: 'Negative numbers are not candidates.' },
    { id: 'done', label: 'Answer', description: 'Report the largest qualifying k, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Distinct nonzero integers as JSON: {"nums": [...]}',
  url: 'https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/',
  complexity: 'O(n) time and O(n) space for the set. The visualization caps input at 30 numbers.',
  question: "Find the largest positive value k such that both k and -k appear in the array, or return -1.",
  approaches: [
    { name: "Hash set lookup", intuition: "Store every value, then check whether each positive value has its negative in the set.", time: "O(n)", space: "O(n)" },
    { name: "Sort and two pointers", intuition: "After sorting, match the smallest and largest values inward until they cancel.", time: "O(n log n)", space: "O(1) extra" },
  ],
  examples: [
    { label: 'Own: three signed values', input: '{"nums":[4,-2,7]}' },
    { label: 'Own: four signed values', input: '{"nums":[9,-9,2,-4]}' },
    { label: 'Own: four mixed values', input: '{"nums":[3,-5,11,-8]}' },
    { label: 'Single number', input: '{"nums":[-5]}' },
    { label: 'Opposite values', input: '{"nums":[-3,3]}' },
    { label: 'Largest values', input: '{"nums":[1000,-1000,999,-999,998,-998,997,-997,996,-996,995,-995,994,-994,993,-993,992,-992,991,-991,990,-990,989,-989,988,-988,987,-987,986,-986]}' },
    { label: 'Long run: 30 numbers', input: '{"nums":[50,-719,539,-324,600,-67,-537,428,-983,498,817,-687,995,-163,81,-686,-813,526,-429,-304,-989,97,-412,345,856,440,555,-755,281,150]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index ?? -1} />
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Best so far">{`Largest k so far: ${step.result === -1 ? 'none' : step.result}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PositiveWithNegative() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The set turns “is -k present?” into a single lookup, so each positive number is checked without scanning the list.</p>
    <p>Only positive numbers are candidates, and the answer is the largest of them that has a partner.</p>
  </>} />
}
