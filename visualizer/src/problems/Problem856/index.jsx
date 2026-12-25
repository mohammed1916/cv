import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Outer level', description: 'The whole string starts at score 0.' },
    { id: 'open', label: 'Open', description: 'A new pair starts with score 0.' },
    { id: 'bare', label: 'Bare pair', description: '"()" is worth 1.' },
    { id: 'nested', label: 'Nested pair', description: '"(A)" is worth twice A.' },
    { id: 'done', label: 'Complete', description: 'The outer score is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  intuition: 'We do this step and repeat it for each character until the string ends. An open bracket starts a level, and a close bracket folds that level into the one outside it.',
  inputLabel: 'Balanced parentheses (JSON string)',
  url: 'https://leetcode.com/problems/score-of-parentheses/',
  complexity: 'O(n) time and O(n) space for the stack.',
  question: "Compute the score of a balanced parentheses string where () scores 1, AB adds the scores, and (A) doubles the score of A.",
  approaches: [
    { name: "Stack of running scores", intuition: "Push a zero when a pair opens; on close, combine the inner score into the outer one.", time: "O(n)", space: "O(n)" },
    { name: "Depth counting", intuition: "Each () adds 2 to the power of its depth.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Nested', input: '"(()(()))"' },
    { label: 'Pairs', input: '"()()()"' },
    { label: 'Deep', input: '"((()))"' },
    { label: 'Single pair', input: '"()"' },
    { label: 'Equal pairs side by side', input: '"()()"' },
    { label: 'Longest allowed (50 characters)', input: '"((((((((((((((((((((((((()))))))))))))))))))))))))"' },
    { label: 'Long run: random 50 characters', input: '"((())()())(())()((((())(()()(((())((((()))))))))))"' },
  ],
}

export default function ScoreOfParentheses() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <RecordStateTable label="Stack of open levels (top is the last row)" columns={['level', 'score']}
      rows={step.stack.map((score, level) => ({ level, score }))} activeRow={step.stack.length - 1} />
    <output aria-label="Step">{`Position ${step.pos}: ${step.message}`}</output>
  </>} renderReasoning={() => <>
    <p>A pair that contains a score A is worth 2A, and a bare pair is worth 1. Summing at each level gives the total.</p>
  </>} />
}
