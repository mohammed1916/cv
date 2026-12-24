import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no squares found.' },
    { id: 'check', label: 'Check choice', description: 'Test four distinct words at the corners.' },
    { id: 'done', label: 'Complete', description: 'Report every word square in sorted order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Words (JSON object with words)',
  url: 'https://leetcode.com/problems/word-squares-ii/',
  complexity: 'O(n^4) time for trying every choice of four words. The visualization caps the list at 8 words.',
  question: "Choose four distinct words whose first and last letters meet at the four corners of a square.",
  approaches: [
    { name: "Try every group of four words", intuition: "Test each choice of four words against the corner rule.", time: "O(n^4)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two squares', input: '{"words":["able","area","echo","also"]}' },
    { label: 'None', input: '{"words":["code","cafe","eden","edge"]}' },
    { label: 'Four words, no pair', input: '{"words":["abcd","efgh","ijkl","mnop"]}' },
    { label: 'Shared letters form a square', input: '{"words":["able","bale","acne","lace"]}' },
    { label: 'Eight words, dense pairs', input: '{"words":["abab","baba","cdcd","dcdc","abcd","badc","cbad","dabc"]}' },
    { label: 'Long run: 8 words', input: '{"words":["jfge","ahhb","dbjh","ggba","bgbb","cjbd","fifh","aefd"]}' },
  ],
}

const ROLES = ['top', 'left', 'right', 'bottom']

const renderVisualStep = ({ run, step }) => {
    const { words } = run.input
    const roleAt = i => {
      if (!step.tuple) return ''
      const at = step.tuple.indexOf(i)
      return at >= 0 ? ROLES[at] : ''
    }
    return <IndexedSequence label="Words" length={words.length} valueAt={i => words[i]} active={-1} roleAt={roleAt} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function WordSquaresII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The top word starts the square, its last letter must start the right word, and the bottom word must match the left word's last letter and the right word's last letter.</p>
  </>} />
}
