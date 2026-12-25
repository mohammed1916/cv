import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2027',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String of X and O (JSON)',
  url: 'https://leetcode.com/problems/minimum-moves-to-convert-string/',
  complexity: 'O(n) time: each move skips three positions.',
  question: "Find the fewest moves that convert every X to O, where one move turns three consecutive characters into O.",
  approaches: [
    { name: "Greedy skip", intuition: "Scan from the left; when an X starts a block of three, convert it and skip the next two characters.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Scattered', input: '{"s":"XOXOXOX"}' },
    { label: 'Two blocks', input: '{"s":"XXXOXXX"}' },
    { label: 'All O', input: '{"s":"OOO"}' }, { label: "Single X", input: "{\"s\":\"X\"}" }, { label: "All X", input: "{\"s\":\"XXXXXXXXXX\"}" }, { label: "Longest alternating", input: "{\"s\":\"XOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXOXO\"}" }, { label: "Long run: 60 cells", input: "{\"s\":\"XOOXOOXXOOXOXXOOOXOXXOXXXOXXOXXXXXOXOOXXOXXXXOXOOOXXXXOXXXOO\"}" },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { s, l, r, moves } = step.snapshot
    return <>
      <IndexedSequence label="Characters" length={s.length} valueAt={i => s[i]} active={r >= 0 ? r : l}
        roleAt={i => (i === l && l >= 0 ? 'l' : '') + (i === r && r >= 0 && r !== l ? ' r' : '')} />
      <p>{l >= 0 && r >= 0 ? <>Window from <strong>l = {l}</strong> to <strong>r = {r}</strong> is converted in one move.</> : 'Scanning for the next X.'} Moves so far: <strong>{moves}</strong>.</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function MinimumMovesToConvertString() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>Each move covers three consecutive characters, so the leftmost unconverted X should start a window and the scan then resumes after that window.</p>}
    />
  )
}
