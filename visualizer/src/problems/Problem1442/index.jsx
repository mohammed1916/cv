import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1442',
  inputLabel: 'Array of integers (JSON)',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  question: "Count triples of indices where two arrays built from the XORs of ranges are equal.",
  intuition: 'A split works when the XOR of the whole segment is zero, which means two prefix XOR values match. Every split between a matching pair counts.',
  approaches: [
    { name: 'Brute force over triples', intuition: 'Try every triple and compare the two XOR parts directly.', time: 'O(n^3) with running XORs', space: 'O(1)' },
    { name: 'Prefix XOR pairs', intuition: 'Equal prefix values mean the segment between them XORs to zero, which gives every valid triple.', time: 'O(n^2)', space: 'O(n)' },
    { name: 'Grouped prefix values', intuition: 'Group prefix positions by value and sum their contributions in one pass.', time: 'O(n) with a hash map', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mixed short', input: '[3,6,5,5,2]' },
    { label: 'Repeated run', input: '[9,2,2,8,1,1]' },
    { label: 'No match', input: '[12,7,12,9]' },
    { label: 'Zero in the middle', input: '[5,0,5,6]' },
    { label: 'Extremes', input: '[0,255,255,0,255]' },
    { label: 'Paired runs', input: '[8,8,1,9,9,1,4]' },
  ],
  complexity: 'Time O(n²) with prefix XORs · Space O(n).',
  url: 'https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/',
}

const cell = (active, inSegment) => ({
  display: 'inline-block', minWidth: 34, margin: 2, padding: '4px 6px', borderRadius: 6, textAlign: 'center',
  border: active ? '2px solid #0891b2' : '1px solid currentColor',
  background: inSegment ? 'rgba(8,145,178,0.2)' : 'transparent',
})

function XorVisual({ step }) {
  const { arr, pre, a, c, match, total } = step.snapshot
  return <div style={{ padding: 8 }}>
    <h4>Values</h4>
    <div>{arr.map((x, i) => <span key={i} style={cell(false, a !== null && c !== null && i >= a && i <= c)}>{x}</span>)}</div>
    <h4>Prefix XORs pre[0..n]</h4>
    <div>{pre.map((v, i) => <span key={i} style={cell(a !== null && (i === a || i === c + 1), false)}>
      <small>{i}</small><br />{v}
    </span>)}</div>
    {a !== null && c !== null && <p>Segment {a}..{c}: pre[{a}] vs pre[{c + 1}] {match ? '→ equal, middle choices ' + (c - a) : '→ differ'}</p>}
    <p>Triples counted: {total}</p>
  </div>
}

const renderVisual = ({ step }) => <XorVisual step={step} />
const renderReasoning = () => <p>A segment XORs to zero exactly when its two prefix XORs are equal. Every split point inside that segment gives a valid triple.</p>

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

export default function EqualXorTriplets() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
