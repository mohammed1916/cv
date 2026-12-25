import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the first letter with an empty result.' },
    { id: 'chunk', label: 'Write run', description: 'Count the copies of one letter, at most nine, and write the count then the letter.' },
    { id: 'done', label: 'Complete', description: 'Return the compressed word.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Word (JSON object with word)',
  url: 'https://leetcode.com/problems/string-compression-iii/',
  complexity: 'O(n) time and O(n) output space. The visualization caps input at 40 letters.',
  question: "Compress a string by writing each run of a letter as the letter and its count, cutting runs longer than nine.",
  approaches: [
    { name: "Run-length scan", intuition: "Read runs left to right, write each letter with its count, and cut the run at nine.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word":"abcde"}' },
    { label: 'Long run', input: '{"word":"aaaaaaaaaaaaaaabc"}' },
    { label: "Single letter", input: "{\"word\":\"q\"}" },
    { label: "Longest allowed word", input: "{\"word\":\"abcdefghijklmnopqrstuvwxyzabcdefghijklmn\"}" },
    { label: "Long run: 40 letters, repeats", input: "{\"word\":\"aabbbaacccbbbcaabbbacccaabbcbacaabbcbbac\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Word" length={run.input.word.length} valueAt={i => run.input.word[i]} active={step.start}
      roleAt={i => (i >= step.start && i < step.start + step.length ? 'read' : '')} />
    <output aria-label="Result so far">{`Result so far: ${step.result || '(empty)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function StringCompressionIII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Runs are cut at nine letters, so a longer run is written as several chunks, each with its own count.</p>
  </>} />
}
