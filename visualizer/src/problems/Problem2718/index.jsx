import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the total to zero.' },
    { id: 'row', label: 'Row query', description: 'Count its free cells.' },
    { id: 'column', label: 'Column query', description: 'Count its free cells.' },
    { id: 'skip', label: 'Overwritten', description: 'A later query already set this line.' },
    { id: 'done', label: 'Complete', description: 'Return the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "n", "m" and "queries" ([type, index, value] rows), JSON',
  url: 'https://leetcode.com/problems/sum-of-matrix-after-queries/',
  complexity: 'O(q) time for q queries with hash sets. The visualization caps the grid at 6 by 6 and 10 queries.',
  question: "Given a matrix size and queries that set rows or columns, return the sum of all values after the queries.",
  approaches: [
    { name: "Track distinct rows and columns", intuition: "Only the first set of each row or column adds to the total, so keep hash sets of seen rows and columns.", time: "O(q)", space: "O(q)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":3,"m":3,"queries":[[0,0,1],[1,2,2],[0,2,3],[1,0,4]]}' },
    { label: 'Small', input: '{"n":2,"m":2,"queries":[[0,0,5],[1,1,1]]}' },
    { label: 'Single cell', input: '{"n":1,"m":1,"queries":[[0,0,7]]}' },
    { label: 'Same value twice', input: '{"n":2,"m":2,"queries":[[0,1,4],[1,1,4]]}' },
    { label: 'Zero values', input: '{"n":3,"m":1,"queries":[[1,0,0],[0,2,0]]}' },
    { label: 'Long run: 6 by 6, 10 queries', input: '{"n":6,"m":6,"queries":[[1,1,14],[0,2,14],[1,5,12],[0,0,12],[1,3,10],[0,4,10],[1,1,8],[0,2,8],[1,5,6],[0,0,6]]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label='Queries (oldest first)' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SumOfMatrixAfterQueries() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A cell is set by its last write, so working backwards means the first query seen for a row or column is the one that survives.</p>
    <p>A surviving row query fills only the columns that no later column query has already set.</p>
  </>} />
}
