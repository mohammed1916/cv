import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem3860View from './Problem3860View'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3860,
  phases: [
    { id: 'start', label: 'Start', description: 'No groups exist yet.' },
    { id: 'read', label: 'Lowercase', description: 'Lowercase the whole address.' },
    { id: 'strip', label: 'Local part', description: 'Drop dots and cut at the first plus.' },
    { id: 'new', label: 'New group', description: 'This key has not been seen.' },
    { id: 'seen', label: 'Repeat', description: 'This key is already counted.' },
    { id: 'done', label: 'Answer', description: 'Report the number of groups.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with an emails list of addresses',
  url: 'https://leetcode.com/problems/unique-email-groups/',
  complexity: 'O(total length) time and O(number of distinct keys) space. Each address is normalized once. The visualization caps the list at 12 addresses.',
  question: "Count the distinct email addresses after normalising each one by its rules.",
  approaches: [
    { name: "Normalise and hash", intuition: "Lowercase each address, remove dots from the local part, cut at the first plus, and count distinct results.", time: "O(total length)", space: "O(distinct)" },
  ],
  examples: [
    { label: 'Dots and plus', input: '{"emails":["Lee.Ann+work@Mail.com","leeann@mail.com","LEE.A.N.N+x@mail.COM","ann@mail.com.au"]}' },
    { label: 'Domain dots matter', input: '{"emails":["x.y.z+1@A.io","xyz@a.IO","xy+z@a.io","x.yz@b.io"]}' },
    { label: 'Single address', input: '{"emails":["a@b.co"]}' },
    { label: 'Equal addresses', input: '{"emails":["sam@x.com","sam@x.com"]}' },
    { label: 'Twelve addresses', input: '{"emails":["a.b+1@d.io","ab@d.io","A.B@D.IO","a+b@d.io","a.b.c@d.io","abc@d.io","q@d.io","q+z@d.io","z.q@d.io","qz@d.io","q@e.io","q.z@e.io"]}' },
    { label: 'Long run: 12 mixed addresses', input: '{"emails":["p.q+1@m.net","pq@m.net","P.Q@M.NET","p+q@m.net","pq@n.net","pqr@m.net","p.q@n.net","x.y.z@m.net","xyz@m.net","x.yz+k@m.net","xyzk@n.net","x.y@n.net"]}' },
  ],
}

const renderTrace = ({ run, step }) => <Problem3860View run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function Problem3860Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Two addresses belong to one group exactly when their normalized strings are equal, so a set of keys counts the groups.</p>
  </>} />
}
