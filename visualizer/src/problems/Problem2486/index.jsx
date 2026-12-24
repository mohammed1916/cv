import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with j at the first letter of t.' },
    { id: 'scan', label: 'Scan s', description: 'Look at the next letter of s.' },
    { id: 'match', label: 'Match', description: 'The letter equals the next needed letter of t.' },
    { id: 'done', label: 'Complete', description: 'Report how many letters must be appended.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with lowercase s and t (JSON)',
  url: 'https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/',
  complexity: 'O(|s|) time and O(1) extra space.',
  question: "Find the fewest characters to append to s so that t becomes a subsequence of s plus those characters.",
  approaches: [
    { name: "Greedy two-pointer match", intuition: "Walk through s matching the characters of t in order, then append the unmatched tail of t.", time: "O(|s|)", space: "O(1)" },
  ],
  examples: [
    { label: 'Target already inside s', input: '{"s":"lantern","t":"tern"}' },
    { label: 'Only the final letter matches', input: '{"s":"zebra","t":"quiz"}' },
    { label: 'Single equal letters', input: '{"s":"a","t":"a"}' },
    { label: 'Letters out of order', input: '{"s":"ab","t":"ba"}' },
    { label: 'Longest strings, no shared letters', input: '{"s":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","t":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"}' },
    { label: 'Long run: 30 letters', input: '{"s":"nyoydezpnzfpokwlnxunnpiwhkifgn","t":"pxagzzicnswleoiuazvhlvwacbnzqi"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.i} roleAt={i => i < step.i ? 'seen' : ''} />
  <IndexedSequence label="t" length={run.input.t.length} valueAt={i => run.input.t[i]} active={step.j} roleAt={i => i < step.j ? 'matched' : ''} />
  <output aria-label="Matched">{`Matched ${step.j} of ${run.input.t.length} letters of t.`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function AppendCharacters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Matching t greedily in s uses the earliest possible letter each time, which leaves the most room for the rest of t.</p>
    <p>The letters of t that never matched form the suffix that must be appended.</p>
  </>} />
}
