import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'The empty prefix has one split.' },
    { id: 'piece', label: 'Last piece', description: 'A last number no larger than k, with no leading zero, adds the ways before it.' },
    { id: 'done', label: 'Complete', description: 'Report the ways for the whole string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (digits) and k (JSON)',
  url: 'https://leetcode.com/problems/restore-the-array/',
  complexity: 'O(n^2) time and O(n) space. The visualization caps s at 12 digits and k at 10000.',
  question: "Count the ways to split a digit string into numbers no larger than k with no leading zeros.",
  approaches: [
    { name: "Dynamic programming on split points", intuition: "Count splits ending at each position from the valid shorter lengths.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: digits 2468, k 5', input: '{"s":"2468","k":5}' },
    { label: 'Five digits, cap 300', input: '{"s":"90817","k":300}' },
    { label: 'Single digit', input: '{"s":"1","k":1}' },
    { label: 'Repeated digit', input: '{"s":"1111","k":3}' },
    { label: 'Largest allowed', input: '{"s":"999999999999","k":10000}' },
    { label: 'Long run: 12 digits', input: '{"s":"081279472724","k":7777}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Ways to split each prefix" length={step.ways.length} valueAt={i => step.ways[i]} active={step.end}
      roleAt={i => (step.start >= 0 && i >= step.start && i < step.end ? 'window' : '')} />
    <RecordStateTable label="Prefixes and ways to split them" columns={['prefix end', 'prefix', 'ways']}
      activeRow={step.end}
      rows={step.ways.map((w, i) => ({ 'prefix end': i, prefix: run.input.s.slice(0, i) || '(empty)', ways: w }))} />
    <output aria-label="Piece">{step.start >= 0 ? `Piece ${run.input.s.slice(step.start, step.end)}` : `Digits ${run.input.s}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RestoreTheArray() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every number in the split must be between 1 and k and cannot start with a zero, so each cut is checked against the piece before it.</p>
    <p>The ways to split a prefix add up over every valid last piece, which is why a single table over prefix length is enough.</p>
  </>} />
}
