import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1944',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of distinct heights (e.g. [7,3,9,1,4])',
  url: 'https://leetcode.com/problems/number-of-visible-people-in-a-queue/',
  complexity: 'O(n) time: each person is pushed and popped at most once. The stack is the set of people still able to be seen from the left.',
  question: "For each person in a queue, count how many people to their right they can see, given that shorter people between them do not block the view.",
  approaches: [
    { name: "Monotonic stack from the right", intuition: "Scan from the right with a stack of heights that could still be seen; each popped person is visible once.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed heights', input: '[7,3,9,1,4]' },
    { label: 'Increasing', input: '[2,4,6,8]' },
    { label: 'Decreasing', input: '[8,6,4,2]' },
    { label: 'Single person', input: '[5]' },
    { label: 'Two people', input: '[1,3]' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <IndexedSequence label="Heights (left to right)" length={run.input.heights.length} valueAt={i => run.input.heights[i]}
        active={step.i} roleAt={i => (i === step.popped ? 'window' : i === step.i ? 'l' : '')} />
      <div aria-label="Stack, bottom to top" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
        <strong>Stack (top at right):</strong>
        {step.stack.length === 0 && <em>empty</em>}
        {step.stack.map((idx, k) => <span key={k} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', background: 'var(--surface2)' }}>
          [{idx}] h={run.input.heights[idx]}
        </span>)}
      </div>
      <IndexedSequence label="Visible to the right (so far)" length={step.answer.length} valueAt={i => step.answer[i]} active={step.i} roleAt={i => (i === step.i ? 'l' : '')} />
    </>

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

export default function Problem1944Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
