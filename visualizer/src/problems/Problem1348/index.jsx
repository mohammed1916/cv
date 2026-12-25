import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OperationLog from '../../components/shared/OperationLog'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No tweets are recorded yet.' },
    { id: 'record', label: 'Record', description: 'Insert the time into this name’s sorted list.' },
    { id: 'bucket', label: 'Bucket', description: 'Count the recorded times inside one bucket.' },
    { id: 'query', label: 'Query', description: 'Return the bucket counts for this query.' },
    { id: 'done', label: 'Complete', description: 'Report every query result.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: {"ops": [["record", name, time], ["query", freq, name, start, end]]}',
  url: 'https://leetcode.com/problems/tweet-counts-per-frequency/',
  complexity: 'Each record is a sorted insert and each bucket is two binary searches. The visualization caps times at 200 and operations at 12.',
  question: "Record tweets with times and count them in fixed-size time buckets.",
  approaches: [
    { name: "Sorted list with binary search", intuition: "Keep times in sorted order and binary search each bucket range.", time: "O(log n) per query", space: "O(n)" },
  ],
  examples: [
    { label: 'Two users across minute buckets', input: '{"ops":[["record","ann",5],["record","ben",70],["record","ann",130],["record","ann",61],["query","minute","ann",0,130],["query","hour","ben",0,130]]}' },
    { label: 'Day queries around a record', input: '{"ops":[["record","zoe",200],["query","day","zoe",0,199],["query","day","zoe",100,200]]}' },
    { label: "Single record", input: "{\"ops\":[[\"record\",\"a\",0]]}" },
    { label: "Equal times stack up", input: "{\"ops\":[[\"record\",\"bo\",5],[\"record\",\"bo\",5],[\"query\",\"minute\",\"bo\",0,59]]}" },
    { label: "Largest time value", input: "{\"ops\":[[\"record\",\"cy\",200],[\"query\",\"day\",\"cy\",0,200]]}" },
    { label: "Long run: twelve operations", input: "{\"ops\":[[\"record\",\"cy\",137],[\"record\",\"bo\",153],[\"record\",\"bo\",8],[\"record\",\"bo\",104],[\"record\",\"cy\",18],[\"record\",\"cy\",57],[\"record\",\"ana\",179],[\"record\",\"ana\",43],[\"query\",\"hour\",\"cy\",1,86],[\"query\",\"hour\",\"cy\",27,50],[\"query\",\"minute\",\"cy\",8,187],[\"query\",\"day\",\"bo\",80,95]]}" },
  ],
}

export default function TweetCounts() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <OperationLog title="Operations" ops={run.log} current={step.op ?? -1} />
    <output aria-label="Buckets">{step.bucket ? `Bucket ${step.bucket[0]} to ${step.bucket[1]}; counts so far ${JSON.stringify(step.counts)}` : `Counts: ${JSON.stringify(step.counts)}`}</output>
  </>} renderReasoning={() => <>
    <p>Each name keeps its times sorted, so counting a time window needs only the position where it starts and the position where it ends.</p>
    <p>A frequency splits the query window into consecutive buckets, and each bucket is one pair of binary searches.</p>
  </>} />
}
