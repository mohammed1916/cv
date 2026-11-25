// Remember the last accepted timestamp of each message; accept a message only when its cooldown has passed.
export const phases = [
  { id: 'init', label: 'Start', description: 'The log is empty: no message has been printed yet.' },
  { id: 'request_arrives', label: 'Request', description: 'A timestamped message arrives.' },
  { id: 'check_exists', label: 'Look up', description: 'Check whether this exact message has a recorded print time.' },
  { id: 'new_message', label: 'New message', description: 'A message never printed before is accepted and its time is recorded.' },
  { id: 'cooldown_expired', label: 'Expired', description: 'The gap since the last print is at least the threshold, so the message is accepted again.' },
  { id: 'cooldown_active', label: 'Cooling down', description: 'The gap is below the threshold, so this copy is discarded and the recorded time is kept.' },
  { id: 'done', label: 'Complete', description: 'Return the list of printed messages.' },
]

// Input: JSON {"requests":[{"timestamp":int,"message":string}], "threshold":int}.
// Official constraints (unverified against local statement text): timestamps are non-decreasing; threshold >= 0.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON such as {"requests":[{"timestamp":1,"message":"a"}],"threshold":10}.')
  }
  if (!Array.isArray(parsed.requests)) throw new Error('requests must be an array.')
  if (!Number.isInteger(parsed.threshold) || parsed.threshold < 0) throw new Error('threshold must be a non-negative integer.')
  let previous = -Infinity
  parsed.requests.forEach((request, index) => {
    if (!request || !Number.isInteger(request.timestamp)) throw new Error(`request ${index} needs an integer "timestamp".`)
    if (typeof request.message !== 'string') throw new Error(`request ${index} needs a string "message".`)
    if (request.timestamp < previous) throw new Error('timestamps must be non-decreasing.')
    previous = request.timestamp
  })
  return { requests: parsed.requests.map(request => ({ timestamp: request.timestamp, message: request.message })), threshold: parsed.threshold }
}

export function buildTrace({ requests, threshold }) {
  const frames = []
  const lastPrinted = new Map()
  const printed = []
  const logSnapshot = () => [...lastPrinted.entries()].map(([key, time]) => ({ key, lastTime: time, nextAllowed: time + threshold }))
  const push = fields => frames.push({
    threshold,
    log: logSnapshot(),
    printed: printed.map(entry => ({ ...entry })),
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, index: -1, timestamp: null, key: null, decision: null, reason: null,
    message: 'Empty log. Every message is new until it is printed.' })

  requests.forEach((request, index) => {
    const { timestamp, message: key } = request
    const base = { index, timestamp, key }
    push({ ...base, phase: 'request_arrives', activeLine: 4, decision: null, reason: null,
      message: `Request ${index + 1}: "${key}" at time ${timestamp}.` })

    if (!lastPrinted.has(key)) {
      push({ ...base, phase: 'check_exists', activeLine: 5, decision: null, reason: 'new',
        message: `"${key}" has no recorded print time.` })
      lastPrinted.set(key, timestamp)
      printed.push({ timestamp, key })
      push({ ...base, phase: 'new_message', activeLine: 6, decision: 'accept', reason: 'new',
        message: `ACCEPT "${key}": first print. Record time ${timestamp}.` })
      return
    }

    const gap = timestamp - lastPrinted.get(key)
    push({ ...base, phase: 'check_exists', activeLine: 5, decision: null, reason: 'seen', gap,
      message: `"${key}" was last printed at ${lastPrinted.get(key)}; the gap is ${gap}.` })
    if (gap >= threshold) {
      lastPrinted.set(key, timestamp)
      printed.push({ timestamp, key })
      push({ ...base, phase: 'cooldown_expired', activeLine: 8, decision: 'accept', reason: 'expired', gap,
        message: `ACCEPT "${key}": gap ${gap} >= ${threshold}. Record time ${timestamp}.` })
    } else {
      push({ ...base, phase: 'cooldown_active', activeLine: 10, decision: 'reject', reason: 'cooling', gap,
        message: `REJECT "${key}": gap ${gap} < ${threshold}. Keep recorded time ${lastPrinted.get(key)}.` })
    }
  })

  push({ phase: 'done', activeLine: 11, index: requests.length, timestamp: null, key: null, decision: null, reason: null,
    message: `Done. ${printed.length} of ${requests.length} requests were printed.` })
  return { input: { requests, threshold }, result: printed.map(entry => entry.key), frames }
}

export const code = [
  'FUNCTION processRequests(requests, threshold)',
  '  lastPrinted ← empty map from message to last accepted timestamp',
  '  printed ← empty list',
  '  FOR EACH (timestamp, message) IN requests DO',
  '    IF message is NOT in lastPrinted THEN',
  '      lastPrinted[message] ← timestamp; APPEND message TO printed',
  '    ELSE IF timestamp − lastPrinted[message] ≥ threshold THEN',
  '      lastPrinted[message] ← timestamp; APPEND message TO printed',
  '    ELSE',
  '      discard message (still cooling down)',
  '  RETURN printed',
]

export const python = `def process_requests(requests, threshold):
    last_printed = {}
    printed = []
    for timestamp, message in requests:
        if message not in last_printed:
            last_printed[message] = timestamp
            printed.append(message)
        elif timestamp - last_printed[message] >= threshold:
            last_printed[message] = timestamp
            printed.append(message)
        # otherwise the message is still cooling down and is discarded
    return printed`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 8, 8: 9, 9: 11, 10: 11, 11: 12 }
