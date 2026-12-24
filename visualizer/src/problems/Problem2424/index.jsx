import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import OperationLog from '../../components/shared/OperationLog'
import PointerRail from '../../components/shared/PointerRail'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2424',
  phases: [
    { id: 'upload', label: 'Upload', description: 'Mark the video as uploaded, then advance the prefix while the next video is present.' },
    { id: 'longest', label: 'Longest', description: 'Return the stored prefix length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n": 4, "ops": [["upload", 3], ["longest"], ["upload", 1], ["longest"]]}',
  url: 'https://leetcode.com/problems/longest-uploaded-prefix/',
  complexity: 'O(1) amortized time per upload, because the prefix pointer only moves right. O(n) space.',
  question: "Track the longest prefix of uploaded video numbers, where a number is uploaded once and the prefix must be complete.",
  approaches: [
    { name: "Pointer that only moves right", intuition: "Mark each upload, then advance the prefix pointer while the next number is uploaded.", time: "O(1) amortized", space: "O(n)" },
  ],
  examples: [
    { label: 'Gap closes', input: '{"n":4,"ops":[["upload",3],["longest"],["upload",1],["longest"],["upload",2],["longest"]]}' },
    { label: 'Early', input: '{"n":3,"ops":[["upload",2],["longest"],["upload",1],["longest"],["upload",3],["longest"]]}' },
    { label: 'Single video', input: '{"n":1,"ops":[["upload",1],["longest"]]}' },
    { label: 'Gap blocks prefix', input: '{"n":4,"ops":[["upload",2],["longest"],["upload",1],["longest"],["upload",4],["longest"]]}' },
    { label: 'Largest n, reverse order', input: '{"n":10,"ops":[["upload",10],["longest"],["upload",9],["longest"],["upload",8],["longest"],["upload",7],["longest"],["upload",6],["longest"],["upload",5],["longest"],["upload",4],["longest"],["upload",3],["longest"],["upload",2],["longest"],["upload",1],["longest"]]}' },
    { label: 'Long run: 20 calls', input: '{"n":10,"ops":[["upload",2],["longest"],["upload",8],["longest"],["upload",6],["longest"],["upload",4],["longest"],["upload",8],["longest"],["upload",3],["longest"],["upload",8],["longest"],["upload",5],["longest"],["upload",10],["longest"],["upload",10],["longest"]]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <table aria-label="Uploaded videos">
      <thead><tr>{step.uploaded.map((_, i) => <th key={i} scope="col">{i + 1}</th>)}</tr></thead>
      <tbody><tr>{step.uploaded.map((u, i) => <td key={i} data-role={i + 1 <= step.prefix ? 'prefix' : u ? 'uploaded' : 'missing'}
        style={{ textAlign: 'center', background: i + 1 <= step.prefix ? 'var(--primary)' : u ? 'var(--surface2)' : 'transparent', color: i + 1 <= step.prefix ? 'var(--surface)' : 'var(--text)', border: '1px solid var(--text-muted)' }}>{u ? 'up' : '-'}</td>)}</tr></tbody>
    </table>
    <PointerRail title="Videos 1 to n" values={step.uploaded.map(u => (u ? 'up' : '-'))} pointers={step.prefix > 0 ? [{ id: 'prefix', label: 'prefix', index: step.prefix - 1, tone: 'primary' }] : []} />
    <output aria-label="Longest prefix">{`longest prefix ${step.prefix}`}</output>
    <OperationLog title="Calls" ops={step.log} current={step.log.length - 1} />
    <p role="status">{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LUPrefixVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The prefix length only moves forward. When a video arrives, check whether it extends the prefix; if so, keep advancing while the next video is already uploaded.</p>
    <p>Each video is passed over by the pointer at most once, so the total work over all calls stays linear.</p>
  </>} />
}
