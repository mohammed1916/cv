import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'setup', label: 'Setup', description: 'Every unit starts free.' },
    { id: 'scan', label: 'Scan', description: 'Grow the free run from l to r.' },
    { id: 'fill', label: 'Fill', description: 'Mark the first run long enough.' },
    { id: 'miss', label: 'No room', description: 'Return -1.' },
    { id: 'free', label: 'Free', description: 'Clear every unit of one owner.' },
    { id: 'done', label: 'Result', description: 'All operations processed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n": 10, "ops": [["allocate", 1, 1], ["free", 1]]}',
  url: 'https://leetcode.com/problems/design-memory-allocator/',
  complexity: 'Each allocate scans the memory once and each free scans it once, so each operation is O(n). The visualization keeps the plain array form, so memory is O(n).',
  question: "Design a memory allocator that gives the leftmost free block of a size and frees blocks by ID.",
  approaches: [
    { name: "Linear scan of memory", intuition: "Each allocate scans for the first run of free cells, and each free clears the cells with that ID.", time: "O(n) per operation", space: "O(n)" },
  ],
  examples: [
    { label: 'Reuse a freed gap', input: '{"n":6,"ops":[["allocate",2,5],["allocate",2,6],["allocate",2,7],["free",6],["allocate",2,8]]}' },
    { label: 'Fragmented', input: '{"n":5,"ops":[["allocate",2,1],["allocate",2,2],["free",1],["allocate",3,3]]}' },
    { label: 'One unit', input: '{"n":1,"ops":[["allocate",1,1]]}' },
    { label: 'Freed neighbours merge', input: '{"n":4,"ops":[["allocate",2,1],["allocate",2,2],["free",1],["free",2]]}' },
    { label: 'Whole memory', input: '{"n":16,"ops":[["allocate",16,1],["free",1],["allocate",16,2]]}' },
    { label: 'Long run: 12 operations', input: '{"n":16,"ops":[["allocate",2,1],["allocate",3,2],["allocate",2,3],["free",2],["allocate",1,4],["free",1],["allocate",4,5],["free",3],["allocate",2,6],["free",5],["allocate",3,7],["allocate",2,8]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Memory units" length={run.input.n} active={step.r ?? -1}
    valueAt={i => (step.memory[i] === 0 ? 'free' : `id ${step.memory[i]}`)}
    roleAt={i => (i === step.l ? 'l' : i === step.r ? 'r' : step.memory[i] !== 0 ? 'owned' : '')} />
  <output aria-label="Operation result">{step.result === null ? `${run.result.length} operations` : `Result ${step.result}`}</output>
  <p role="status">{step.message}</p>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DesignMemoryAllocator() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An allocation needs a contiguous block, so the scan keeps a free run from l to r and stops at the first run long enough. Freeing needs no search of the blocks, only a sweep for the owner.</p>
  </>} />
}
