import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, sql, python, phases, sample } from './algorithm'
import { meta } from './meta'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, sql, python,
  inputLabel: 'Files as JSON',
  url: 'https://leetcode.com/problems/count-occurrences-in-text/',
  complexity: 'One substring check per file and per target word, so O(files × targets) checks on the file text.',
  question: "Given files with text content and a list of target words, count how many files contain each word.",
  approaches: [
    { name: "Substring check per file", intuition: "For each file and word, check whether the word occurs in the file content.", time: "O(files * targets)", space: "O(1)" },
  ],
  examples: [{ label: 'Sample tables', input: JSON.stringify(sample) }, { label: 'Single match', input: '{"files":[{"file_name":"x.txt","content":"bull"}]}' }, { label: 'No matches', input: '{"files":[{"file_name":"n.txt","content":"quiet day"}]}' }, { label: 'Equal counts tie', input: '{"files":[{"file_name":"a.txt","content":"bull bear"},{"file_name":"b.txt","content":"bear bull"}]}' }, { label: 'Long run: 12 files', input: '{"files":[{"file_name":"f0.txt","content":"market market market market"},{"file_name":"f1.txt","content":"bull bull bull bull"},{"file_name":"f2.txt","content":"bear bear bear bear"},{"file_name":"f3.txt","content":"stocks stocks stocks stocks"},{"file_name":"f4.txt","content":"market market market market"},{"file_name":"f5.txt","content":"bull bull bull bull"},{"file_name":"f6.txt","content":"bear bear bear bear"},{"file_name":"f7.txt","content":"stocks stocks stocks stocks"},{"file_name":"f8.txt","content":"market market market market"},{"file_name":"f9.txt","content":"bull bull bull bull"},{"file_name":"f10.txt","content":"bear bear bear bear"},{"file_name":"f11.txt","content":"stocks stocks stocks stocks"}]}' }],
}

function RowTable({ rows }) {
  if (!rows.length) return <p>No rows yet.</p>
  const columns = Object.keys(rows[0])
  return <table>
    <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
    <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => <td key={column}>{String(row[column] ?? '')}</td>)}</tr>)}</tbody>
  </table>
}

// One chip per SQL stage, in the order the query runs, with the current stage filled.
function StageStrip({ phases = [], current }) {
  const at = Math.max(0, phases.findIndex(p => p.id === current))
  return <ol aria-label="SQL stages" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: '0 0 12px' }}>
    {phases.map((p, i) => <li key={p.id} aria-current={p.id === current ? 'step' : undefined} style={{
      padding: '4px 10px', borderRadius: 6, fontSize: 13, color: 'var(--text)',
      border: p.id === current ? '2px solid var(--primary)' : '1px solid var(--border)',
      background: i <= at ? 'var(--primary-glow)' : 'var(--surface)', opacity: i <= at ? 1 : 0.6,
    }}>{p.label}</li>)}
  </ol>
}

const renderVisual = ({ step }) => <>
    <StageStrip phases={definition.phases} current={step.phase} />
    <h3>{meta.title}: working table</h3>
    <RowTable rows={step.rows} />
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CountOccurrences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A file counts for a word only when the word has a space on both sides, so “bulls”, “bullish” and a word followed by a period do not match.</p>
    <p>Each word is counted once per file that contains it, so the result is the number of files, not the number of matches inside a file.</p>
    <p>Both target words are returned, so a word that never appears still gets a zero row. The sample table is invented.</p>
  </>} />
}
