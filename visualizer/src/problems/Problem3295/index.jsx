import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Build the banned set.' },
    { id: 'scan', label: 'Scan', description: 'Count banned words in the message.' },
    { id: 'done', label: 'Complete', description: 'Report spam or not.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "message" and "banned_words" (lists of lowercase words), JSON',
  url: 'https://leetcode.com/problems/report-spam-message/',
  complexity: 'O(m + b) time with a hash set of banned words. The visualization caps lists at 8 words.',
  question: "Decide whether a message is spam, which means it contains any banned word.",
  approaches: [
    { name: "Hash set of banned words", intuition: "Put the banned words in a set and check each word of the message against it.", time: "O(m + b)", space: "O(b)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"message":["hello","world","leetcode"],"banned_words":["world","hello"]}' },
    { label: 'Example 2', input: '{"message":["hello","programming","fellow","leetcode"],"banned_words":["world","hello"]}' },
    { label: 'Single word, no match', input: '{"message":["a"],"banned_words":["b"]}' },
    { label: 'Repeated banned word', input: '{"message":["go","go","go"],"banned_words":["go"]}' },
    { label: 'Long run: eight words each list', input: '{"message":["fcdab","hefcdab","hefcdab","hef","dabghefcdab","hef","dabghefcdab","hefcdab"],"banned_words":["hef","dab","hefcdab","hefcdabghef","dab","hef","dabghefcdab","hefcdab"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label='Message words' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ReportSpamMessage() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Every occurrence of a banned word in the message counts, so repeated words add to the total.</p>
    <p>Stopping at two is enough, but the full scan keeps the trace easy to follow.</p>
  </>} />
}
