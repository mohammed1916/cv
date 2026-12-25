import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import DPDependencyView from '../../components/shared/DPDependencyView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Single columns', description: 'Each column alone is a chain of length 1.' },
    { id: 'fill', label: 'Extend chains', description: 'Attach this column to an earlier one when every row stays sorted.' },
    { id: 'done', label: 'Best chain', description: 'The longest chain gives the columns to keep.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Strings (JSON array)',
  url: 'https://leetcode.com/problems/delete-columns-to-make-sorted-iii/',
  complexity: 'O(rows * columns^2) time. The visualization caps the grid at 6 rows and 10 columns.',
  question: "Remove the fewest columns from a string array so that the remaining rows are in lexicographic order.",
  intuition: "We extend chains of kept columns one column at a time, and repeat until every column has been tried as the end of a chain; the longest chain tells us which columns to keep.",
  approaches: [
    { name: "Longest chain of kept columns", intuition: "Find the longest sequence of columns that stay sorted for every row, using a DP over pairs of columns.", time: "O(m^2 * n)", space: "O(m)" },
  ],
  examples: [
    { label: 'Two rows, four columns', input: '["cbad","adcb"]' },
    { label: 'Descending', input: '["edcba"]' },
    { label: 'Single letter', input: '["a"]' },
    { label: 'Equal strings', input: '["aaaa","aaaa"]' },
    { label: 'Longest width, six strings', input: '["zyxwvutsrq","abcdefghij","qqqqqqqqqq","mmmmmmmmmm","tttttttttt","kkkkkkkkkk"]' },
    { label: 'Long run: 6 strings of 10 letters', input: '["ivaethfrlq","lohfyfzpbb","ryjdyrnduv","mbyljnecin","cmlrkgptvb","gymsgwhhwk"]' },
  ],
}

export default function DeleteColumnsIII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Columns" length={run.cols} active={step.column ?? -1} valueAt={i => `col ${i}`} />
    <IndexedSequence label="Longest kept chain ending at each column" length={run.cols} active={step.column ?? -1} valueAt={i => step.dp[i]} />
    {step.column !== null && <DPDependencyView title="Chain ending at this column" shape="linear" values={step.dp} target={step.column}
      sources={step.from !== null && step.from !== undefined && step.from >= 0 ? [{ cell: step.from, note: 'kept before this column', chosen: true }] : []} />}
    <output aria-label="Result">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>Keeping columns in order is valid only if every row is sorted across the kept columns. That condition is checked between consecutive kept columns, so a longest-chain DP over columns finds the answer.</p>
    <p>The number of deletions is the number of columns minus the longest chain.</p>
  </>} />
}
