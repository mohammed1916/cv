import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import DigitWordScanView from './DigitWordScanView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON string of lowercase letters (e.g. \"xfourtwoy\")",
  url: "https://leetcode.com/problems/convert-number-words-to-digits/",
  complexity: "O(n) time for a fixed list of ten digit words, since each position checks at most ten short words, and O(n) output space. The visualization caps the string at 40 letters.",
  question: "Replace each spelled-out digit word in a string with its digit, leaving other letters unchanged.",
  approaches: [
    { name: "Left-to-right scan with jumps", intuition: "When a digit word starts at the current position, output its digit and skip past the whole word.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: "Two words", input: "\"xfourtwoy\"" },
    { label: "Overlap is not revisited", input: "\"oneight\"" },
    { label: "Two in reverse order", input: "\"stwoone\"" },
    { label: "Single word", input: "\"one\"" },
    { label: "Repeated word", input: "\"twotwo\"" },
    { label: "Longest allowed string", input: "\"onetwoonetwoonetwoonetwoonetwoonetwofour\"" },
    { label: "Long run: 40 letters", input: "\"oreniersrhhftsirgexwwifvoovwfvnrgssnvesh\"" },
  ],
}

const renderVisualStep = ({ run, step }) => <DigitWordScanView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem3758Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step ? step.message : ''} {run ? `Result: ${JSON.stringify(run.result)}.` : ''}
        </p>
      )}
    />
  )
}
