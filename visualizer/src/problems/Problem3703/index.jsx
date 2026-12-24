import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'push', label: 'Push', description: 'Add the next character to the stack.' },
    { id: 'remove', label: 'Remove', description: 'Delete a k-balanced block at the top.' },
    { id: 'done', label: 'Result', description: 'The stack after all characters.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (parentheses) and k',
  url: 'https://leetcode.com/problems/remove-k-balanced-substrings/',
  complexity: 'O(n * k) time: each push compares the top 2k symbols.',
  question: "Remove k-balanced substrings from a parenthesis string, repeatedly.",
  approaches: [
    { name: "Stack of symbols", intuition: "Push symbols onto a stack and remove a group whenever k matching pairs appear at the top.", time: "O(n * k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"(()())((","k":1}' },
    { label: 'Nested', input: '{"s":"(((())))","k":2}' },
    { label: 'Single parenthesis', input: '{"s":"(","k":1}' },
    { label: 'Repeated pairs', input: '{"s":"()()()","k":1}' },
    { label: 'Longest string, k 5', input: '{"s":"()()()()()()()()()()()()()()()","k":5}' },
    { label: 'Long run: 30 characters', input: '{"s":"()()()()()()()()()()()()()()()","k":3}' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label="stack" length={step.stack.length} valueAt={i => step.stack[i]} active={step.stack.length - 1}
      roleAt={() => ''} />
    <output aria-label="Stack contents">{`stack: ${step.stack.join('') || '(empty)'}`}</output>
  </>

const renderReasoning = () => <>
    <p>A k-balanced block can only be completed when its last closing parenthesis arrives. So checking the top of the stack after each push finds every block that forms.</p>
    <p>Removing a block exposes an earlier stack state that already had no block, so the stack stays clean.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function RemoveKBalancedSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
