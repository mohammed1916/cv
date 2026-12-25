import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RunsView from './RunsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2213',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with s, queryCharacters and queryIndices, e.g. {"s":"aabbb","queryCharacters":"ab","queryIndices":[0,2]}',
  url: 'https://leetcode.com/problems/longest-substring-of-one-repeating-character/',
  complexity: 'O(q * n) time in this rescan version, where q is the number of queries. The efficient version uses a segment tree in O(log n) per query. The page caps s at 12 letters and queries at 4.',
  question: "After each single-character update to a string, report the length of the longest run of one repeated character.",
  approaches: [
    { name: "Segment tree of runs", intuition: "Each segment stores its best run, its prefix run, and its suffix run, so one update recomputes the answer from the path to the root.", time: "O((n + q) log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Runs grow', input: '{"s":"aabbb","queryCharacters":"ab","queryIndices":[0,2]}' },
    { label: 'Single letter', input: '{"s":"x","queryCharacters":"x","queryIndices":[0]}' },
    { label: 'Split a run', input: '{"s":"aaaaa","queryCharacters":"bb","queryIndices":[2,3]}' },
    { label: 'Longest string, four queries', input: '{"s":"abcdefghijkl","queryCharacters":"mnop","queryIndices":[0,4,8,11]}' },
    { label: 'Same letters repeated', input: '{"s":"aaaa","queryCharacters":"aa","queryIndices":[1,1]}' },
    { label: 'Long run: one letter string', input: '{"s":"zzzzzzzzzzzz","queryCharacters":"yxzw","queryIndices":[0,5,6,11]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <RunsView run={run} step={step} />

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

export default function Problem2213Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
