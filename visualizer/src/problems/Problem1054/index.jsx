import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Count each barcode and order the counts in a max heap.' },
    { id: 'place', label: 'Place', description: 'Place the most frequent barcode that differs from the last one.' },
    { id: 'swap', label: 'Swap', description: 'The top barcode would repeat, so place the next one instead.' },
    { id: 'done', label: 'Complete', description: 'No two neighbours match.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"barcodes": [...]} with values 1 to 6',
  url: 'https://leetcode.com/problems/distant-barcodes/',
  complexity: 'O(n log k) time for n barcodes and k distinct values. The visualization caps input at 12 barcodes.',
  question: "Rearrange barcodes so that no two adjacent barcodes are equal.",
  approaches: [
    { name: "Max heap by frequency", intuition: "Always place the most frequent remaining code that differs from the last one placed.", time: "O(n log k)", space: "O(n)" },
    { name: "Sort by frequency then interleave", intuition: "Sort codes by frequency and fill even positions first, then odd positions.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"barcodes":[1,1,1,2,2,2]}' },
    { label: 'Example 2', input: '{"barcodes":[1,1,1,1,2,2,3,3]}' },
    { label: 'Single barcode', input: '{"barcodes":[1]}' },
    { label: 'Two different barcodes', input: '{"barcodes":[1,2]}' },
    { label: 'Largest input: all pairs', input: '{"barcodes":[1,1,2,2,3,3,4,4,5,5,6,6]}' },
    { label: 'Long run: 12 barcodes', input: '{"barcodes":[6,6,2,5,1,2,6,1,5,2,1,4]}' },
  ],
}

export default function DistantBarcodes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => {
    const queue = [...step.heap].sort((a, b) => b.c - a.c || a.v - b.v)
    return <>
      <IndexedSequence label="Arrangement so far" length={step.result.length} valueAt={i => step.result[i]} active={step.result.length - 1}
        roleAt={i => (i === step.result.length - 1 ? 'l' : '')} />
      <IndexedSequence label="Heap of remaining counts, top first (value x count)" length={queue.length || 1}
        valueAt={i => (queue[i] ? `${queue[i].v} x${queue[i].c}` : 'empty')} active={0} roleAt={i => (i === 0 && queue.length ? 'current' : '')} />
      <p>{step.message}</p>
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The most frequent barcode must be spread out first, so the heap always offers the largest remaining count.</p>
    <p>If the barcode on top equals the last one placed, the next most frequent barcode goes in its place and the top is put back.</p>
  </>} />
}
