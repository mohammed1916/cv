import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import WordDistanceSweepView from './WordDistanceSweepView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "List of lowercase words (e.g. [\"sun\",\"moon\"])",
  url: "https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-ii/",
  complexity: "O(n) time and O(1) extra space: one pass after locating the first word unlike words[0]. Built for larger inputs than the first variant; the visualization caps the list at 12 words.",
  question: "Find the largest distance between two positions in an array whose words are unequal.",
  approaches: [
    { name: "Track the first differing index", intuition: "Track the first index that differs from words[0] and compare each position against it.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Early partner", input: "[\"sun\",\"sun\",\"moon\",\"sun\"]" },
    { label: "Alternating runs", input: "[\"a\",\"b\",\"b\",\"b\",\"a\",\"a\",\"b\"]" },
    { label: "Equal pair", input: "[\"fox\",\"fox\"]" },
    { label: 'Single word', input: '["owl"]' },
    { label: 'Repeated partners', input: '["ab","ab","cd","cd"]' },
    { label: 'Longest words', input: '["abcdefgh","abcdefgh","hgfedcba"]' },
    { label: 'Long run: 12 words', input: '["f","eb","dcd","cdef","befed","afefad","f","ed","def","cfab","babaf","abafcf"]' },
  ],
}

const renderVisual = ({ run, step }) => <WordDistanceSweepView run={run} step={step} />

const renderReasoning = ({ run, step }) => (
        <p>
          {step ? step.message : ''} {run ? `Result: ${JSON.stringify(run.result)}.` : ''}
        </p>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3706Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
  )
}
