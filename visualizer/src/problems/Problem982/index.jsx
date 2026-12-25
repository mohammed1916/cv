import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import HashMapView from '../../components/shared/HashMapView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  intuition: 'We count the AND of every pair once, then for each number add the pairs whose AND shares no bit with it, until every number has been used.',
  phases: [
    { id: 'start', label: 'Pairs', description: 'Count the AND of every ordered pair.' },
    { id: 'pairs', label: 'Pair counts', description: 'Group the pairs by their AND value.' },
    { id: 'match', label: 'Match a value', description: 'Count the pairs that share no bit with this value.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON array)',
  url: 'https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/',
  complexity: 'O(n^2 + n * distinct pair values) time. The visualization caps input at 12 numbers.',
  question: "Count triples of array indices whose bitwise AND is zero.",
  approaches: [
    { name: "Pair AND counts", intuition: "Count how often each AND of two values occurs, then for each value count pairs whose AND with it is zero.", time: "O(n^2 + n * V)", space: "O(V)" },
  ],
  examples: [
    { label: 'Five small values', input: '[7,3,5,6,2]' },
    { label: 'All zero', input: '[0,0,0]' },
    { label: 'Single value', input: '[7]' },
    { label: 'Equal values pair up', input: '[5,5]' },
    { label: 'Largest 16-bit values', input: '[65535,0,65535,32768,1]' },
    { label: 'Long run: 12 numbers', input: '[56425,33689,64398,38809,39929,46728,16741,24542,59376,2088,62908,7718]' },
  ],
}

export default function TriplesAndZero() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Pair AND values (value : count)" length={step.pairs.length}
      valueAt={i => `${step.pairs[i][0]} : ${step.pairs[i][1]}`} />
    <HashMapView maps={[{ name: 'pairs', isSet: false, keyLabel: 'pair AND', valueLabel: 'ordered pairs', entries: step.pairs }]} />
    <output aria-label="Total">{`Running total: ${step.total}${step.value === null ? '' : `, matching value ${step.value}`}`}</output>
  </>} renderReasoning={() => <>
    <p>Looping over every triple is cubic. Instead, count the AND of each pair once; a triple is zero exactly when the pair’s AND shares no bit with the third number.</p>
    <p>Each third number then checks each distinct pair value once.</p>
  </>} />
}
