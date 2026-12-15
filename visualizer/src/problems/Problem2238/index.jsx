import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import SqlStageView from './SqlStageView'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const inputLabel = "Object with a Rides table"
const complexity = "Roughly O(d * n) for d distinct drivers and n ride rows in this teaching walkthrough. The visualizer caps the table at 12 rows."
const examples = [{
  label: 'Sample',
  input: "{\"Rides\":[{\"ride_id\":1,\"driver_id\":10,\"passenger_id\":20},{\"ride_id\":2,\"driver_id\":10,\"passenger_id\":30},{\"ride_id\":3,\"driver_id\":20,\"passenger_id\":10},{\"ride_id\":4,\"driver_id\":30,\"passenger_id\":20},{\"ride_id\":5,\"driver_id\":40,\"passenger_id\":10}]}",
},
  { label: 'Single ride', input: '{"Rides":[{"ride_id":1,"driver_id":10,"passenger_id":20}]}' },
  { label: 'Repeated driver and passenger', input: '{"Rides":[{"ride_id":1,"driver_id":10,"passenger_id":20},{"ride_id":2,"driver_id":10,"passenger_id":20}]}' },
  { label: 'Long run: twelve rides', input: '{"Rides":[{"ride_id":1,"driver_id":13,"passenger_id":22},{"ride_id":2,"driver_id":10,"passenger_id":23},{"ride_id":3,"driver_id":11,"passenger_id":20},{"ride_id":4,"driver_id":12,"passenger_id":21},{"ride_id":5,"driver_id":13,"passenger_id":22},{"ride_id":6,"driver_id":10,"passenger_id":23},{"ride_id":7,"driver_id":11,"passenger_id":20},{"ride_id":8,"driver_id":12,"passenger_id":21},{"ride_id":9,"driver_id":13,"passenger_id":22},{"ride_id":10,"driver_id":10,"passenger_id":23},{"ride_id":11,"driver_id":11,"passenger_id":20},{"ride_id":12,"driver_id":12,"passenger_id":21}]}' },
]

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  question: "Count how many times each driver was a passenger in a rides table.",
  approaches: [
    { name: "Left join counts", intuition: "Take the distinct drivers and left-join the rides on the passenger id, then count the matches per driver.", time: "O(n log n)", space: "O(n)" },
  ],
  complexity, examples,
}

function Rows({ columns = [], rows = [] }) {
  return <div style={{ overflowX: 'auto' }}>
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => <td key={column}>{String(row[column] ?? '')}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

const renderVisualStep = ({ run, step }) => <>
    <SqlStageView phases={phases} step={step} columns={step.columns} rows={step.rows} />
    <output aria-label="Query output">{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SqlWalkthrough() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <p>Collect every driver first. Then count each driver's rides as a passenger with a left join, so a driver who never rode along stays in the output with zero.</p>} />
}
