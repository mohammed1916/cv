import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty stack.' },
    { id: 'push', label: 'Push', description: 'Add the next letter to the top of the stack.' },
    { id: 'remove', label: 'Remove pair', description: 'The top two letters form AB or CD and are removed.' },
    { id: 'done', label: 'Complete', description: 'Report the length of the stack.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with string s of uppercase letters (JSON)',
  url: 'https://leetcode.com/problems/minimum-string-length-after-removing-substrings/',
  complexity: 'O(n) time and O(n) space.',
  question: "Given a string, repeatedly remove the substrings AB or CD, and return the shortest length possible.",
  approaches: [
    { name: "Stack removal", intuition: "Push letters on a stack, and remove a pair whenever the top two complete AB or CD.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"ABFCACDB"}' },
    { label: 'Example 2', input: '{"s":"ACBBD"}' },
    { label: 'Single letter', input: '{"s":"A"}' },
    { label: 'Equal letters', input: '{"s":"AAAA"}' },
    { label: 'Maximum length: 30 same letters', input: '{"s":"ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ"}' },
    { label: 'Long run: 30 letters', input: '{"s":"BYDWRIXUJYDONMNEBOHCRYFGXARIHY"}' },
    { label: 'Single letter', input: '{"s":"A"}' },
    { label: 'Equal letters', input: '{"s":"AAAA"}' },
    { label: 'Maximum length: 30 same letters', input: '{"s":"ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ"}' },
    { label: 'Long run: 30 letters', input: '{"s":"BYDWRIXUJYDONMNEBOHCRYFGXARIHY"}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.i} roleAt={i => (i < step.i ? 'seen' : '')} />
    <IndexedSequence label="Stack" length={step.stack.length} valueAt={i => step.stack[i]} active={step.stack.length - 1} />
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumStringLength() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Removing AB or CD never creates a new pattern that conflicts with another, so a stack that removes pairs as they form gives the final length.</p>
  </>} />
}
