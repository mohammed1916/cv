import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Box', description: 'Find the square box that contains every circle.' },
    { id: 'point', label: 'Point', description: 'Test one lattice point against every circle.' },
    { id: 'done', label: 'Complete', description: 'Report the number of covered lattice points.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Circles (JSON object with circles as [x, y, r] entries)',
  url: 'https://leetcode.com/problems/count-lattice-points-inside-a-circle/',
  complexity: 'O(W * H * n) time for a box of W by H points and n circles. The visualization caps input at 6 circles.',
  question: "Count the integer points that lie inside or on the boundary of at least one circle.",
  approaches: [
    { name: "Scan the bounding box", intuition: "Walk each integer point in the box around the circles and test it against each circle.", time: "O(W * H * c)", space: "O(1)" },
  ],
  examples: [
    { label: 'One circle', input: '{"circles":[[2,2,1]]}' },
    { label: 'Two circles', input: '{"circles":[[2,2,2],[3,4,1]]}' },
    { label: 'Corner circle', input: '{"circles":[[-6,-6,1]]}' },
    { label: 'Equal circles tie', input: '{"circles":[[0,0,2],[0,0,2]]}' },
    { label: 'Long run: six circles', input: '{"circles":[[-2,-1,3],[0,0,2],[2,1,4],[4,-3,1],[-5,4,2],[3,5,3]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { loX, hiX, loY, hiY } = run.box
    const rows = []
    for (let y = hiY; y >= loY; y--) rows.push(y)
    const cols = []
    for (let x = loX; x <= hiX; x++) cols.push(x)
    const cellClass = (x, y) => {
      if (step.flags === null) return ''
      const index = (y - loY) * (hiX - loX + 1) + (x - loX)
      if (index === step.index) return 'is-current'
      if (index > step.index || step.flags[index] === undefined) return ''
      return step.flags[index] ? 'is-inside' : 'is-outside'
    }
    return <>
      <table aria-label="Lattice grid" style={{ borderCollapse: 'collapse', fontSize: 11 }}>
        <tbody>{rows.map(y => <tr key={y}>
          <th scope="row">{y}</th>
          {cols.map(x => <td key={x} className={cellClass(x, y)}
            style={{ width: 22, height: 22, textAlign: 'center', border: '1px solid currentColor', opacity: cellClass(x, y) === '' ? 0.35 : 1, background: cellClass(x, y) === 'is-inside' ? 'var(--primary-glow)' : cellClass(x, y) === 'is-current' ? 'var(--surface3)' : 'transparent', color: 'var(--text)' }}>
            {cellClass(x, y) === 'is-inside' ? '•' : ''}
          </td>)}
        </tr>)}</tbody>
      </table>
      <output aria-label="Status">{step.message}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LatticePoints() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only integer points within a circle's radius of its centre count, and a point covered by several circles counts once.</p>
    <p>Scanning the box around all circles and testing each point against every circle is enough, because nothing outside the box can be covered.</p>
  </>} />
}
