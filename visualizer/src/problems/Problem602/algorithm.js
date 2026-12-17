import { TrackedMap, hashmapView } from '../../components/shared/hashmapModel.js'

const COLUMNS = ['requester_id', 'accepter_id', 'accept_date']
const RESULT = ['id', 'num']

export function parseInput(text) {
  const input = JSON.parse(text)
  const need = (ok, message) => { if (!ok) throw new Error(message) }
  need(input && typeof input === 'object' && !Array.isArray(input), 'Use a JSON object.')
  need(Array.isArray(input.accepted) && input.accepted.length >= 1 && input.accepted.length <= 60, 'accepted must contain 1 to 60 records.')
  const pairs = new Set(), counts = new Map()
  for (const row of input.accepted) {
    need(row && typeof row === 'object' && COLUMNS.every(k => k in row), 'Each record needs requester_id, accepter_id, accept_date.')
    need(Number.isInteger(row.requester_id) && Number.isInteger(row.accepter_id) && row.requester_id >= 1 && row.accepter_id >= 1 && row.requester_id <= 1000000 && row.accepter_id <= 1000000, 'IDs must be positive integers.')
    need(typeof row.accept_date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.accept_date) && !Number.isNaN(Date.parse(`${row.accept_date}T00:00:00Z`)), 'Use real YYYY-MM-DD dates.')
    need(row.requester_id !== row.accepter_id, 'Self friendships are not allowed.')
    const pair = [row.requester_id, row.accepter_id].sort((a, b) => a - b).join(',')
    need(!pairs.has(pair), 'Record each undirected friendship only once.')
    pairs.add(pair)
    for (const p of [row.requester_id, row.accepter_id]) counts.set(p, (counts.get(p) || 0) + 1)
  }
  const max = Math.max(...counts.values())
  need([...counts.values()].filter(n => n === max).length === 1, 'Provide a graph with a unique most-connected person.')
  return input
}

export function buildTrace(input) {
  const edges = input.accepted
  const sequence = edges.map(e => `${e.requester_id}→${e.accepter_id}`)
  const friends = new TrackedMap('friends', { keyLabel: 'person', valueLabel: 'friend count' })
  const marks = {}
  const frames = []
  const leader = () => { let id = null, num = 0; for (const [p, c] of friends) if (c > num) { id = p; num = c } return { id, num } }
  const bump = p => friends.set(p, (friends.get(p) || 0) + 1)
  frames.push({ sequence, index: -1, metrics: {}, ...hashmapView(friends), message: 'Every accepted request is a two-way friendship, so one record adds a friend to both people. Count per person across both columns.', phase: 'start', activeLine: 1 })
  edges.forEach((e, i) => {
    bump(e.requester_id)
    bump(e.accepter_id)
    marks[i] = 'counted'
    const lead = leader()
    frames.push({
      sequence, index: i, marks: { ...marks }, ...hashmapView(friends),
      metrics: { requester: e.requester_id, accepter: e.accepter_id, leader: lead.id, leaderFriends: lead.num },
      message: `Request ${e.requester_id}→${e.accepter_id}: person ${e.requester_id} and person ${e.accepter_id} each gain one friend. Leader so far: ${lead.id} with ${lead.num}.`, phase: 'update', activeLine: 4,
    })
  })
  const lead = leader()
  const result = [{ id: lead.id, num: lead.num }]
  frames.push({
    sequence, index: -1, marks: { ...marks }, ...hashmapView(friends), metrics: { leader: lead.id, friends: lead.num },
    message: `Pick the person with the largest count: ${lead.id} with ${lead.num} friends.`, phase: 'inspect', activeLine: 5,
  })
  frames.push({
    sequence, index: -1, marks: { ...marks }, ...hashmapView(friends), metrics: { leader: lead.id, friends: lead.num },
    resultRecords: { label: 'Result', columns: RESULT, rows: result }, result, message: `Person ${lead.id} has the most friends: ${lead.num}.`, phase: 'done', activeLine: 6,
  })
  return { input, result, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "Find the person with the most friendships and report that count."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "Each accepted request creates a friendship at both endpoints. Count the requester and accepter equally, then select the unique person with the largest degree."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "Each accepted request creates a friendship at both endpoints. Count the requester and accepter equally, then select the unique person with the largest degree."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "Find the person with the most friendships and report that count."
  }
]
export const code = [
  'friends = empty map person -> count',
  'for each accepted request (a, b):',
  '    a and b are both endpoints of one friendship',
  '    friends[a] += 1 and friends[b] += 1',
  'winner = person with the largest count',
  'return winner and its count',
].map((text, i) => ({ line: i + 1, text }))

export const python = "def mostFriends(accepted):\n    counts = {}\n    for row in accepted:\n        for person in (row['requester_id'], row['accepter_id']):\n            counts[person] = counts.get(person, 0) + 1  # step: edge\n    winner = max(counts, key=counts.get)\n    return [{'id': winner, 'num': counts[winner]}]  # step: return"
