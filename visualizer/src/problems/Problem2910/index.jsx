import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2910",
  phases: [
    { id: "count", label: "Count", description: "Count how often each distinct value appears." },
    { id: "try", label: "Try size", description: "Try each group size from the smallest count down." },
    { id: "split", label: "Split", description: "Split each count into groups of size s or s+1." },
    { id: "record", label: "Record", description: "Keep the fewest groups over valid sizes." },
    { id: "result", label: "Result", description: "Report the minimum number of groups." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with key nums (e.g. {"nums": [3,2,3,2,3]})',
  url: "https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/",
  complexity: "O(D * m) time for D distinct values and smallest count m, plus O(n) counting. The visualization caps nums at 50 elements.",
  question: "Group values so that each group holds equal values and group sizes differ by at most one, and find the fewest groups.",
  approaches: [
    { name: "Frequency counts and smallest group size", intuition: "Try each possible smallest group size, and check whether every frequency can be split into groups of those sizes.", time: "O(D * m)", space: "O(D)" },
    { name: "Greedy splitting by frequency", intuition: "Split each frequency as evenly as possible into groups.", time: "O(D)", space: "O(D)" },
  ],
  examples: [
    { label: "Example 1", input: '{"nums": [3,2,3,2,3]}' },
    { label: "Example 2", input: '{"nums": [10,10,10,3,1,1]}' },
    { label: "Single element", input: "{\"nums\":[1]}" },
    { label: "Equal values", input: "{\"nums\":[3,3,3]}" },
    { label: "Largest values", input: "{\"nums\":[1000000000,1000000000,1]}" },
    { label: "Long run: 50 values", input: "{\"nums\":[4,3,4,4,9,5,7,7,9,8,2,6,3,7,5,9,4,6,3,2,6,4,8,10,7,10,1,9,2,6,3,5,7,10,4,9,3,2,5,10,9,10,10,5,6,6,4,5,1,10]}" },
  ],
};

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ step }) => <>
      <IndexedSequence label="count per value" length={step.values.length} valueAt={i => String(step.values[i])}
        active={step.active} roleAt={i => step.marks[i] || ""} />
      {step.s !== undefined && <table aria-label="Split of each count for the current size" style={{ borderCollapse: 'collapse', color: 'var(--text)' }}>
        <thead><tr>{['count c', 'groups t = ceil(c / (s + 1))', 'valid for size s?'].map(h => <th key={h} scope="col" style={{ padding: '4px 8px', textAlign: 'left', borderBottom: '2px solid var(--border, currentColor)' }}>{h}</th>)}</tr></thead>
        <tbody>{step.values.map((c, i) => {
          const t = Math.ceil(c / (step.s + 1))
          return <tr key={i} data-current={i === step.active} style={{ background: i === step.active ? 'var(--surface2)' : 'transparent' }}>
            <td style={{ padding: '4px 8px' }}>{c}</td><td style={{ padding: '4px 8px' }}>{t}</td>
            <td style={{ padding: '4px 8px' }}>{t * step.s > c ? 'no' : 'yes'}</td>
          </tr>
        })}</tbody>
      </table>}
      <p style={{ color: 'var(--text)' }}>{step.summary}</p>
    </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2910() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    renderVisual={renderStep}
    renderReasoning={({ step }) => <p>{step.message}</p>} />;
}
