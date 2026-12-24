import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Known', description: 'Build each user’s language set.' },
    { id: 'share', label: 'Shared', description: 'The two users already share a language.' },
    { id: 'bad', label: 'No share', description: 'Both users join the needy set.' },
    { id: 'count', label: 'Teach', description: 'Count needy users who already know a language.' },
    { id: 'done', label: 'Result', description: 'Teach the rest of the needy users.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, languages (one list per user) and friendships (1-based pairs)',
  url: 'https://leetcode.com/problems/minimum-number-of-people-to-teach/',
  complexity: 'O(F * L + n * U) time for F friendships, L languages per user and U needy users. The visualization caps the input size.',
  question: "Teach one language to the fewest users so every friendship has a shared language.",
  approaches: [
    { name: "Count needy users per language", intuition: "For each friendship without a shared language, count the needy users; teach the language that covers the most.", time: "O(F * L + n * U)", space: "O(n * L)" },
  ],
  examples: [
    { label: 'Three languages, four users', input: '{"n":3,"languages":[[2],[3],[1,3],[2]],"friendships":[[1,4],[2,3],[1,3]]}' },
    { label: 'Already shared', input: '{"n":3,"languages":[[1,3],[2],[1,2],[3]],"friendships":[[1,3],[2,3]]}' },
  { label: 'Smallest network', input: '{"n":1,"languages":[[1],[1]],"friendships":[[1,2]]}' },
  { label: 'No friendships', input: '{"n":2,"languages":[[1],[2]],"friendships":[]}' },
  { label: 'Largest language set', input: '{"n":10,"languages":[[1,2,3,4,5,6,7,8,9,10],[1],[10]],"friendships":[[1,3],[2,3]]}' },
  { label: 'Long run: 12 users', input: '{"n":10,"languages":[[5,9,4],[4,2],[2],[6,4],[3,2,7],[5,2,10],[6,5,10],[10,7],[8,3,7],[1,8,10],[7,9],[4,7]],"friendships":[[8,1],[3,6],[2,6],[3,4],[1,11],[2,1],[10,6],[7,5],[1,5],[8,1],[1,8],[3,8],[8,1],[6,11],[4,12],[12,3],[5,8],[10,7],[5,6],[5,6]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Friendships" length={run.input.friendships.length}
      valueAt={i => run.input.friendships[i].join('-')} active={step.at}
      roleAt={i => (step.bad || []).includes(i) ? 'bad' : i <= step.at ? 'ok' : ''} />
    <output aria-label="Teaching count">{`needy users ${step.need}, language ${step.lang ?? '-'} covers ${step.count ?? '-'}, result ${step.result ?? 'pending'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumNumberOfPeopleToTeach() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A friendship fails only when the two users share no language. Both users of a failing friendship must learn one common language.</p>
    <p>Teaching one language L to the needy group costs the group size minus the number of needy users who already know L. Pick the language that covers the most.</p>
  </>} />
}
