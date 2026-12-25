import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Read the point set.' },
    { id: 'try', label: 'Try triple', description: 'Compute the area of one triple.' },
    { id: 'improve', label: 'New best', description: 'This triple beats the best so far.' },
    { id: 'done', label: 'Complete', description: 'Return the largest area.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Array points (JSON)',
  url: 'https://leetcode.com/problems/largest-triangle-area/',
  complexity: 'O(n^3) time and O(1) extra space; fine for n up to 50.',
  question: "Given points on a plane, find the largest area of a triangle formed by any three of them.",
  intuition: "We test each triple and repeat until none are left, keeping the largest area.",
  approaches: [
    { name: "Try every triple with the shoelace formula", intuition: "Compute the doubled area of each triple directly and keep the maximum.", time: "O(n^3)", space: "O(1)" },
  ],
  examples: [
    { label: 'Rectangle corners', input: '[[0,0],[4,0],[0,3],[4,3]]' },
    { label: 'Four irregular points', input: '[[1,1],[5,2],[2,6],[-3,4]]' },
    { label: 'Mixed signs', input: '[[-3,4],[5,-2],[0,0],[2,7],[-6,-5],[4,4]]' },
    { label: 'Smallest triangle', input: '[[0,0],[1,0],[0,1]]' },
    { label: 'Collinear points', input: '[[0,0],[1,1],[2,2]]' },
    { label: 'Corners of the coordinate box', input: '[[-50,-50],[50,50],[50,-50],[-50,50]]' },
    { label: 'Long run: 10 points', input: '[[-42,19],[-4,32],[-50,-25],[-12,-20],[-2,-46],[38,34],[-28,-16],[-39,-46],[25,-8],[8,22]]' },
  ],
}
const S = 4, OFF = 54
const sx = v => (v + 50) * S / 1 * 0.9 + OFF / 6
const sy = v => (50 - v) * S * 0.9 + OFF / 6
export default function LargestTriangleArea() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const poly = t => t ? t.map(i => `${sx(run.input[i][0])},${sy(run.input[i][1])}`).join(' ') : ''
    return <>
      <svg viewBox="0 0 380 380" role="img" aria-label="Point plane" style={{ maxWidth: 360, width: '100%' }}>
        <rect x="1" y="1" width="378" height="378" fill="none" stroke="currentColor" opacity="0.25" />
        {step.bestTriple && <polygon points={poly(step.bestTriple)} fill="#16a34a" fillOpacity="0.2" stroke="#16a34a" strokeWidth="2" />}
        {step.triple && <polygon points={poly(step.triple)} fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="5 3" />}
        {run.input.map((p, i) => <g key={i}><circle cx={sx(p[0])} cy={sy(p[1])} r="4" fill={step.triple && step.triple.includes(i) ? '#f97316' : '#6366f1'} /><text x={sx(p[0]) + 6} y={sy(p[1]) - 6} fontSize="11" fill="currentColor">{i}</text></g>)}
      </svg>
      <IndexedSequence label="Points" length={run.input.length} active={-1} valueAt={i => `(${run.input[i].join(', ')})`} roleAt={i => step.triple && step.triple.includes(i) ? 'trying' : step.bestTriple && step.bestTriple.includes(i) ? 'best' : ''} />
      <output aria-label="Best area">Best area so far: {step.best}{step.area !== null ? `; current triple: ${step.area}` : ''}</output>
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Shoelace:</strong> the signed parallelogram spanned by two edge vectors has twice the triangle area, and the absolute value removes orientation. Collinear triples give 0 and never win.</p>
  </>} />
}
