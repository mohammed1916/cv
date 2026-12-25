import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HashMapView from '../../components/shared/HashMapView'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Empty tables', description: 'Both hash maps start empty.' },
    { id: 'checkin', label: 'Check in', description: 'Store the station and time under the customer id.' },
    { id: 'checkout', label: 'Check out', description: 'Pair with the check-in and add the trip to its route.' },
    { id: 'query', label: 'Average', description: 'Divide the route total by its trip count.' },
    { id: 'done', label: 'Complete', description: 'Every operation has been answered.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Operations as JSON: {"operations": [["checkIn", id, station, time], ...]}',
  url: 'https://leetcode.com/problems/design-underground-system/',
  complexity: 'O(1) time per operation with hash maps; the visualization caps input at 40 operations.',
  question: "Track check-ins and check-outs at stations and report average travel times between stations.",
  approaches: [
    { name: "Hash maps of totals", intuition: "Store open trips per customer and total times per station pair.", time: "O(1) per operation", space: "O(n)" },
  ],
  examples: [
    { label: 'Three trips, two routes', input: '{"operations":[["checkIn",5,"Oak",2],["checkIn",8,"Pine",4],["checkOut",5,"Elm",10],["checkIn",9,"Oak",11],["checkOut",8,"Elm",12],["checkOut",9,"Pine",20],["getAverageTime","Oak","Elm"],["getAverageTime","Pine","Elm"]]}' },
    { label: 'Two trips', input: '{"operations":[["checkIn",1,"Ab",1],["checkOut",1,"Cd",5],["checkIn",2,"Ab",6],["checkOut",2,"Cd",8],["getAverageTime","Ab","Cd"]]}' },
    { label: "One trip and a query", input: "{\"operations\":[[\"checkIn\",7,\"Alpha\",1],[\"checkOut\",7,\"Beta\",9],[\"getAverageTime\",\"Alpha\",\"Beta\"]]}" },
    { label: "Same route twice, equal times", input: "{\"operations\":[[\"checkIn\",1,\"Alpha\",0],[\"checkOut\",1,\"Beta\",4],[\"checkIn\",2,\"Alpha\",5],[\"checkOut\",2,\"Beta\",9],[\"getAverageTime\",\"Alpha\",\"Beta\"]]}" },
    { label: "Largest times", input: "{\"operations\":[[\"checkIn\",1000000,\"Alpha\",999990],[\"checkOut\",1000000,\"Beta\",1000000],[\"getAverageTime\",\"Alpha\",\"Beta\"]]}" },
    { label: "Long run: eight trips", input: "{\"operations\":[[\"checkIn\",1003,\"Alpha\",3],[\"checkOut\",1003,\"Beta\",9],[\"checkIn\",1016,\"Alpha\",11],[\"checkOut\",1016,\"Beta\",12],[\"checkIn\",1009,\"Alpha\",14],[\"checkOut\",1009,\"Beta\",32],[\"checkIn\",1019,\"Alpha\",33],[\"checkOut\",1019,\"Beta\",46],[\"checkIn\",1013,\"Alpha\",49],[\"checkOut\",1013,\"Beta\",50],[\"checkIn\",1010,\"Alpha\",55],[\"checkOut\",1010,\"Beta\",68],[\"checkIn\",1004,\"Alpha\",71],[\"checkOut\",1004,\"Beta\",75],[\"checkIn\",1002,\"Alpha\",80],[\"checkOut\",1002,\"Beta\",95],[\"getAverageTime\",\"Alpha\",\"Beta\"]]}" },
  ],
}

export default function UndergroundSystem() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ step }) => <>
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Latest answer">{step.result === null ? 'No average yet' : `Average: ${step.result}`}</output>
  </>} renderReasoning={() => <>
    <p>A check-in waits in one hash map keyed by customer id. The matching check-out finds it in one lookup, so no trip is ever searched for.</p>
    <p>Each route keeps a running total and a trip count. An average is one division, so getAverageTime costs the same no matter how many trips exist.</p>
  </>} />
}
