import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2355',
  phases: [
    { id: 'end', label: 'End here', description: 'Start a section at shelf r, taking as many books as it holds.' },
    { id: 'extend', label: 'Extend left', description: 'Move left, taking one fewer book than the shelf to the right.' },
    { id: 'stop', label: 'Stop', description: 'A shelf cannot give a positive count, so the section ends.' },
    { id: 'record', label: 'Record', description: 'Keep the best section total.' },
    { id: 'done', label: 'Result', description: 'Return the best total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"books": [4, 2, 6, 3]}',
  url: 'https://leetcode.com/problems/maximum-number-of-books-you-can-take/',
  complexity: 'O(n^2) time in this walk and O(1) extra space. Each r walks left until the count reaches zero.',
  question: "Choose a contiguous set of books, taking the most books possible while the count on each shelf steps down.",
  approaches: [
    { name: "Walk left from each end", intuition: "For each right end, walk left while the book count is valid and record the total.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed shelves', input: '{"books":[4,2,6,3]}' },
    { label: 'Single shelf', input: '{"books":[5]}' },
    { label: 'Zero shelves break the run', input: '{"books":[0,0,4,0]}' },
    { label: 'Equal shelves', input: '{"books":[3,3,3]}' },
    { label: 'Rising shelves', input: '{"books":[1,2,3,4]}' },
    { label: 'Falling shelves', input: '{"books":[6,4,2]}' },
    { label: 'Twelve shelves', input: '{"books":[11,2,9,4,12,3,8,1,7,10,5,6]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const b = run.input.books
    return <>
      <IndexedSequence label="books per shelf" length={b.length} valueAt={i => b[i]} active={step.r}
        roleAt={i => (i === step.r ? 'r' : step.l >= 0 && i === step.l ? 'l' : step.l >= 0 && i >= step.l && i <= step.r ? 'window' : '')} />
      <table aria-label="Books taken">
        <tbody><tr>{b.map((_, i) => <td key={i}>{step.taken && step.taken[i] !== null && step.taken[i] !== undefined ? step.taken[i] : (step.l >= 0 && i >= step.l && i <= step.r ? '·' : '')}</td>)}</tr></tbody>
      </table>
      <output aria-label="Section total">{`section total ${step.sum}, best ${step.best}`}</output>
      <p role="status">{step.message}</p>
    </>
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
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaxBooks() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Books taken from consecutive shelves must strictly rise from left to right. For a section ending at shelf r, take as many as possible at r, then go left taking one less than the shelf to its right, or the shelf's own count if that is smaller.</p>
    <p>The section stops when a shelf cannot give a positive count.</p>
  </>} />
}
