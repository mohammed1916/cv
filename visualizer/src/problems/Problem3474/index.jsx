import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Fill the word with a.' },
    { id: 'force', label: 'T windows', description: 'Write str2 where the pattern says T.' },
    { id: 'check', label: 'F windows', description: 'Find windows that equal str2.' },
    { id: 'fix', label: 'Break', description: 'Change one free letter to b.' },
    { id: 'fail', label: 'Fail', description: 'No valid word exists.' },
    { id: 'done', label: 'Result', description: 'Report the smallest word.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with str1 (T and F letters) and str2 (lowercase letters)',
  url: 'https://leetcode.com/problems/lexicographically-smallest-generated-string/',
  complexity: 'Roughly O(n * m) time for the constraint sweeps. The visualization caps str1 at 8 letters and str2 at 4.',
  question: "Build the lexicographically smallest string that satisfies a pattern of match and mismatch constraints.",
  approaches: [
    { name: "Greedy fill then fix", intuition: "Fill positions greedily, then repair the positions that break a constraint.", time: "O(n m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"str1":"TFTF","str2":"ab"}' },
    { label: 'Impossible', input: '{"str1":"TTF","str2":"ab"}' },
    { label: 'Single letter each', input: '{"str1":"T","str2":"a"}' },
    { label: 'Repeated flags', input: '{"str1":"TTTT","str2":"ab"}' },
    { label: 'Largest inputs', input: '{"str1":"TFTFTFTF","str2":"abcd"}' },
    { label: 'Only F flags', input: '{"str1":"FFFF","str2":"q"}' },
    { label: 'Long run: 8 flags', input: '{"str1":"FTFTFFTT","str2":"mnop"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Word" length={step.word.length} valueAt={i => step.word[i]}
      active={step.at !== undefined && step.at >= 0 ? step.at : -1}
      roleAt={i => (step.window >= 0 && i === step.window ? 'l' : step.window >= 0 && i === step.window + run.input.str2.length - 1 ? 'r' : step.window >= 0 && i > step.window && i < step.window + run.input.str2.length - 1 ? 'window' : step.fixed[i] ? 'fixed' : '')} />
    <output aria-label="Window status">{`window ${step.window >= 0 ? step.window : 'none'} ${step.kind || ''}, ${step.ok === false ? 'impossible' : step.ok ? 'done' : 'working'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LexicographicallySmallestGeneratedString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Positions forced by a T must hold str2 exactly, so they are written first and marked as fixed.</p>
    <p>Free positions stay a. An F window that equals str2 is broken by changing its rightmost free letter to b, which keeps the word as small as possible.</p>
  </>} />
}
