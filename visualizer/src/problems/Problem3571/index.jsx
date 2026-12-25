import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import OverlapView from './OverlapView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Compare', description: 'Check whether one word already contains the other.' },
    { id: 'candidate', label: 'Overlap', description: 'Try a shared overlap in one order.' },
    { id: 'done', label: 'Result', description: 'Pick the shortest chain, then the smallest.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with first and second (lowercase words)',
  url: 'https://leetcode.com/problems/find-the-shortest-superstring-ii/',
  complexity: 'O(L^2) character comparisons for words of length up to L, with O(L) candidates of length up to 2L. The visualization caps each word at 8 letters.',
  question: "Given two lowercase words, build the shortest string that contains both as substrings, breaking ties by the smaller string.",
  approaches: [
    { name: "Containment check", intuition: "If one word already sits inside the other, the longer word alone is the answer.", time: "O(L)", space: "O(L)" },
    { name: "Try every overlap", intuition: "Try each shared end-to-start overlap in both orders and keep the shortest joined string.", time: "O(L^2)", space: "O(L)" },
  ],
  examples: [
    { label: 'Shared end', input: '{"first":"cabad","second":"adbac"}' },
    { label: 'Contained', input: '{"first":"stone","second":"one"}' },
    { label: 'One letter each', input: '{"first":"a","second":"b"}' },
    { label: 'Equal words', input: '{"first":"abc","second":"abc"}' },
    { label: 'Longest words', input: '{"first":"abcdefgh","second":"hgfedcba"}' },
    { label: 'Long run: 8 letters each', input: '{"first":"fxlcfopo","second":"vceiqjcu"}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <OverlapView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function FindTheShortestSuperstringII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderStateVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Only an overlap that matches the end of one word with the start of the other can shorten the chain.</p>
    </>} />
}
