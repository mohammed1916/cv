import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Every picture is drawn from authored example roads or from the run's frames.
// A departing city is one that some road leaves. The destination is the first arrival that never departs.

const TONE = {
  plain: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' },
  marked: { background: 'rgba(8,145,178,0.18)', color: 'var(--text)', border: '1px solid var(--primary)' },
  answer: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', border: '1px solid var(--primary)', fontWeight: 700 },
  dim: { background: 'var(--surface)', color: 'var(--text)', border: '1px dashed var(--border)', opacity: 0.55 },
}

function Chip({ children, tone = 'plain', hot = false }) {
  return <span style={{
    display: 'inline-block', padding: '3px 7px', margin: 2, borderRadius: 6, fontFamily: 'monospace',
    outline: hot ? '2px solid var(--primary)' : 'none', outlineOffset: 1, ...TONE[tone],
  }}>{children}</span>
}

function Group({ title, children }) {
  return <div style={{ margin: '8px 0' }}>
    <div style={{ fontSize: '0.85em', opacity: 0.8 }}>{title}</div>
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>{children}</div>
  </div>
}

function Caption({ children }) {
  return <p style={{ fontSize: '0.9em', margin: '6px 0 0' }}>{children}</p>
}

// Derived only from the roads: which cities depart, and the first arrival that never departs.
function analyse(roads) {
  const departing = [...new Set(roads.map(([from]) => from))]
  const arrivals = roads.map(([, to]) => to)
  const answer = arrivals.find(city => !departing.includes(city)) ?? null
  return { departing, arrivals, answer }
}

// The roads as chips. The road being checked is outlined.
function Roads({ roads, checking = null }) {
  return roads.map(([from, to], i) => <Chip key={i} hot={i === checking}>{from} → {to}</Chip>)
}

// Roads, the marked departures, and the arrivals checked against them.
function MarkBoard({ roads, marked, checking = null, checkArrival = false, newlyMarked = null, answer = null, caption }) {
  return <figure aria-label="Departures and arrivals" style={{ margin: '8px 0' }}>
    <Group title="Roads">
      <Roads roads={roads} checking={checking} />
    </Group>
    <Group title="Marked as departing">
      {marked.length ? marked.map(city => <Chip key={city} tone="marked" hot={city === newlyMarked}>{city}</Chip>) : <em>none yet</em>}
    </Group>
    <Group title="Arrivals">
      {roads.map(([, city], i) => {
        const tone = answer !== null && city === answer ? 'answer' : marked.includes(city) ? 'marked' : 'plain'
        return <Chip key={i} tone={tone} hot={checkArrival && i === checking}>{city}</Chip>
      })}
    </Group>
    {caption && <figcaption style={{ fontSize: '0.9em' }}>{caption}</figcaption>}
  </figure>
}

// Edge examples: the marked set, then the arrivals in the order the search reads them.
function EdgeBoard({ roads, answer }) {
  const { departing } = analyse(roads)
  const first = roads.findIndex(([, to]) => !departing.includes(to))
  return <div>
    <Group title="Roads">
      <Roads roads={roads} />
    </Group>
    <Group title="Marked as departing">
      {departing.map(city => <Chip key={city} tone="marked">{city}</Chip>)}
    </Group>
    <Group title="Arrivals, read in order">
      {roads.map(([, to], i) => {
        const tone = first === -1 || i <= first ? (i === first ? 'answer' : 'marked') : 'dim'
        return <Chip key={i} tone={tone}>{i + 1}: {to}</Chip>
      })}
    </Group>
    <Caption>{first === -1
      ? 'Every arrival is marked, so the input has no destination and is rejected before the search runs.'
      : `The search reads ${first + 1} of ${roads.length} arrivals before it stops at ${answer}.`}</Caption>
  </div>
}

function InputOutput({ roads, answer }) {
  return <div>
    <Group title="Input: a JSON array of roads">
      <pre style={{ flex: '1 1 100%', margin: 0, padding: 8, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', whiteSpace: 'pre-wrap' }}>{JSON.stringify(roads)}</pre>
    </Group>
    <Group title="Output: the one city that no road leaves">
      <Chip tone="answer">{answer}</Chip>
    </Group>
  </div>
}

function DestinationMeaning({ roads, answer }) {
  const { departing } = analyse(roads)
  const cities = [...new Set(roads.flat())]
  return <div>
    <Group title="Cities in the trip; the highlighted one has no road leaving it">
      {cities.map(city => <Chip key={city} tone={city === answer ? 'answer' : 'marked'}>{city}</Chip>)}
    </Group>
    <Caption>Roads leave {departing.join(', ')}. Nothing leaves {answer}, so the trip ends there.</Caption>
  </div>
}

// Each arrival is compared with every road. A filled cell marks a road that departs from that row's city.
function ScanGrid({ roads, answer }) {
  const { departing } = analyse(roads)
  return <div>
    <div style={{ display: 'grid', gap: 4, margin: '8px 0' }}>
      {roads.map(([, city], row) => <div key={row} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        <span style={{ minWidth: 80, fontFamily: 'monospace' }}>{city}</span>
        {roads.map(([from], col) => <span key={col} title={`${from} departs, compared with ${city}`} style={{
          width: 16, height: 16, borderRadius: 3, border: '1px solid var(--border)',
          background: from === city ? 'var(--primary)' : 'var(--surface)',
        }} />)}
        <span style={{ marginLeft: 6, fontSize: '0.85em' }}>{city === answer ? 'never departs: answer' : departing.includes(city) ? 'departs' : 'never departs'}</span>
      </div>)}
    </div>
    <Caption>{roads.length} rows times {roads.length} roads is {roads.length * roads.length} comparisons. Filled cells show roads that depart from the row's city.</Caption>
  </div>
}

// Start at the one departure city that no road arrives at, then follow the road from each city in turn.
function ChainWalk({ roads }) {
  const arrivals = roads.map(([, to]) => to)
  const start = roads.find(([from]) => !arrivals.includes(from))?.[0] ?? null
  const chain = start === null ? [] : [start]
  for (let guard = 0; start !== null && guard < roads.length; guard++) {
    const next = roads.find(([from]) => from === chain[chain.length - 1])
    if (!next) break
    chain.push(next[1])
  }
  return <div>
    <Group title="Start, then follow each road from the current city">
      {chain.map((city, i) => <Chip key={i} tone={i === 0 ? 'marked' : i === chain.length - 1 ? 'answer' : 'plain'}>{city}</Chip>)}
    </Group>
    <Caption>Starting at {start}, following {chain.length - 1} roads reaches {chain[chain.length - 1]}, which has no road leaving it.</Caption>
  </div>
}

function SortCompare({ roads, answer }) {
  const { departing, arrivals } = analyse(roads)
  const sortedDeparting = [...departing].sort()
  const sortedArrivals = [...arrivals].sort()
  return <div>
    <Group title="Departing cities, sorted">
      {sortedDeparting.map((city, i) => <Chip key={i} tone="marked">{city}</Chip>)}
    </Group>
    <Group title="Arrivals, sorted">
      {sortedArrivals.map((city, i) => <Chip key={i} tone={city === answer ? 'answer' : departing.includes(city) ? 'marked' : 'plain'}>{city}</Chip>)}
    </Group>
    <Caption>{answer
      ? `A walk over both sorted lists finds ${answer}, an arrival with no matching departure.`
      : 'Every arrival matches a departure, so the walk finds nothing and the input is rejected.'}</Caption>
  </div>
}

// The steps of the trace for one frame: the set so far, the road being read, and the answer if one is found.
function StepBoard({ step }) {
  const { roads, outgoing, checking, answer } = step.snapshot
  const total = analyse(roads).departing.length
  const newlyMarked = step.phase === 'collect' && checking !== null ? roads[checking][0] : null
  const checkArrival = step.phase === 'search' || step.phase === 'answer'
  return <MarkBoard roads={roads} marked={outgoing} checking={checking} checkArrival={checkArrival}
    newlyMarked={newlyMarked} answer={answer}
    caption={`${outgoing.length} of ${total} departing cities are in the set.`} />
}

const VISUALS = {
  'input-output': InputOutput,
  'destination-meaning': DestinationMeaning,
  'why-departures-first': ({ roads }) => <MarkBoard roads={roads} marked={analyse(roads).departing}
    caption="Every departure is marked before any arrival is checked, so the check has a complete set." />,
  'why-unique-answer': ({ roads, answer }) => <MarkBoard roads={roads} marked={analyse(roads).departing} answer={answer}
    caption="Only one city name stays unmarked, so the first unmarked arrival is the only possible answer." />,
  'why-set-lookup': ({ roads }) => <MarkBoard roads={roads} marked={analyse(roads).departing}
    caption={`Each of the ${roads.length} arrivals is one set lookup.`} />,
  'brute-force-scan': ScanGrid,
  'follow-the-chain': ChainWalk,
  'sort-and-compare': SortCompare,
  'chosen-set': ({ roads, answer }) => <MarkBoard roads={roads} marked={analyse(roads).departing} answer={answer}
    caption={`Pass 1 marks ${analyse(roads).departing.length} cities; pass 2 checks ${roads.length} arrivals in order.`} />,
  walkthrough: ({ roads, answer }) => <MarkBoard roads={roads} marked={analyse(roads).departing} answer={answer}
    caption="The walkthrough below replays each trace step for this input." />,
}

export default function LearningScenes({ scene, beat }) {
  if (beat?.step) return <StepBoard step={beat.step} />
  const example = beat?.example
  if (!example) return null
  const id = scene?.id ?? example.name
  if (id.startsWith('edge-')) return <EdgeBoard roads={example.roads} answer={example.answer} />
  const Visual = VISUALS[id]
  if (!Visual) return null
  return <Visual roads={example.roads} answer={example.answer} />
}
