import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No word counts yet.' },
    { id: 'message', label: 'Add message', description: 'Add this message’s words to its sender.' },
    { id: 'done', label: 'Complete', description: 'Pick the sender with the largest total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: { "messages": [...], "senders": [...] }',
  url: 'https://leetcode.com/problems/sender-with-largest-word-count/',
  complexity: 'O(total characters) time and O(senders) space.',
  question: "Given messages and their senders, find the sender who has written the most words, breaking ties by the larger name.",
  approaches: [
    { name: "Hash map of totals", intuition: "Add each message's word count to its sender's total, then pick the best sender with the tie-break.", time: "O(total characters)", space: "O(senders)" },
  ],
  examples: [
    { label: 'Three senders', input: '{"messages":["Hello team","Ready now","See you soon"],"senders":["Ana","Ben","Cruz"]}' },
    { label: 'Two senders', input: '{"messages":["Quiet room","Lunch soon"],"senders":["Dev","Eli"]}' },
    { label: 'Single message', input: '{"messages":["Hi"],"senders":["Ann"]}' },
    { label: 'Same sender twice', input: '{"messages":["Hi there","Hi there"],"senders":["Ann","Ann"]}' },
    { label: 'Eight messages, one sender', input: '{"messages":["Good day team","Good day team","Good day team","Good day team","Good day team","Good day team","Good day team","Good day team"],"senders":["Zed","Zed","Zed","Zed","Zed","Zed","Zed","Zed"]}' },
    { label: 'Long run: 8 messages', input: '{"messages":["there hi","there thanks","there there","hi team","there team","thanks thanks","day there","thanks day"],"senders":["Ann","Ben","Cy","Dee","Ben","Ann","Dee","Ann"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Senders" length={run.input.senders.length} valueAt={i => run.input.senders[i]} active={step.index} roleAt={i => (i < step.index ? 'counted' : '')} />
    <output aria-label="Word totals">{`Totals: ${Object.entries(step.totals).map(([name, n]) => `${name} ${n}`).join(', ') || 'none yet'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SenderWithLargestWordCount() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each sender&apos;s total is the sum of the word counts of their messages, so messages are only added, never compared.</p>
    <p>When two totals tie, the problem asks for the name that sorts last, so the comparison breaks ties by name.</p>
  </>} />
}
