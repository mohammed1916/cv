import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefixes', description: 'Fill the first row and column with running ASCII sums.' },
    { id: 'match', label: 'Match', description: 'Equal characters are kept without cost.' },
    { id: 'choose', label: 'Choose delete', description: 'Pay for the cheaper of the two deletions.' },
    { id: 'done', label: 'Complete', description: 'The bottom-right cell is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Two strings (JSON object with s1 and s2)',
  url: 'https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/',
  complexity: 'O(m * n) time and O(m * n) space for the table.',
  intuition: 'We do this step and repeat it for every pair of prefixes until the full strings are compared, then read the bottom-right cell.',
  question: "Find the lowest total ASCII value of characters deleted to make two strings equal.",
  approaches: [
    { name: "LCS-style DP", intuition: "Compare prefixes of both strings and pay the ASCII value of any character that is skipped.", time: "O(mn)", space: "O(mn)" },
  ],
  examples: [
    { label: 'Gap', input: '{"s1":"tree","s2":"tea"}' },
    { label: 'Swap', input: '{"s1":"cab","s2":"abc"}' },
    { label: 'Equal single letters', input: '{"s1":"a","s2":"a"}' },
    { label: 'No shared letter', input: '{"s1":"a","s2":"b"}' },
    { label: 'Longest allowed, identical', input: '{"s1":"abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij","s2":"abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij"}' },
    { label: 'Long run: 60 and 55 letters', input: '{"s1":"nwiaxzgysmwidpojtdzaphphpvsubrsmgdxqmlrxtnaccntsjqbjvzmjqlov","s2":"vqvbpyscytepeagzffolmtzgotqcdwsglakywvrfqbaexsvmcfofuzl"}' },
  ],
}

export default function MinimumAsciiDeleteSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="s1 (rows)" length={run.input.s1.length} valueAt={k => run.input.s1[k]} active={step.phase === 'done' ? -1 : step.row - 1} />
    <IndexedSequence label="s2 (columns)" length={run.input.s2.length} valueAt={k => run.input.s2[k]} active={step.phase === 'done' ? -1 : step.column - 1} />
    <MatrixGrid label="dp table: rows follow s1, columns follow s2" matrix={step.table}
      activeCell={step.row ? { row: step.row, col: step.column } : null}
      highlightedCells={step.sources.map(([row, col]) => ({ row, col }))} />
    <p><strong>Characters now:</strong> s1[{step.row - 1 >= 0 ? step.row - 1 : '–'}] = {step.row ? `'${run.input.s1[step.row - 1]}'` : '–'}, s2[{step.column - 1 >= 0 ? step.column - 1 : '–'}] = {step.column ? `'${run.input.s2[step.column - 1]}'` : '–'}</p>
    <output aria-label="Result">{step.phase === 'done' ? `Answer: ${step.result}` : `Cell [${step.row}, ${step.column}] = ${step.table[step.row]?.[step.column] ?? 0}`}</output>
  </>} renderReasoning={({ step }) => <>
    <p>Row i and column j describe the prefixes s1[0..i) and s2[0..j). Each cell is the cheapest total of deleted ASCII codes that makes those prefixes equal.</p>
    <p>Highlighted cells are the ones this cell reads. A matching pair copies the diagonal; a mismatch pays the cheaper of the two deletions.</p>
    {step.phase === 'done' && <p>The answer sits in the bottom-right cell, after both prefixes are complete.</p>}
  </>} />
}
