const BUCKETS = 10

export function parseInput(text) {
  const ops = JSON.parse(text)
  if (!Array.isArray(ops) || ops.length < 1 || ops.length > 500) throw new Error('Enter 1–500 operations: ["put", key, value], ["get", key] or ["remove", key].')
  for (const op of ops) {
    const [name, key, value] = op
    if (!['put', 'get', 'remove'].includes(name) || !Number.isInteger(key) || key < 0 || key > 1000000) throw new Error('Keys are integers from 0 to 1,000,000.')
    if (name === 'put' && (!Number.isInteger(value) || value < 0 || value > 1000000)) throw new Error('Values are integers from 0 to 1,000,000.')
  }
  return ops
}

export const code = `hashMapOperations(ops):
  buckets = ten empty lists of [key, value] pairs
  results = empty list
  for each operation in ops
    bucket = buckets[key mod 10]
    if operation is put, update the pair for key in bucket, or append [key, value] if absent
    if operation is remove, delete the pair for key from bucket
    if operation is get, append the value for key in bucket, or -1 if absent, to results
  return results`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

// Chained hashing with (key, value) pairs; get returns −1 when the key is missing.
export function buildTrace(ops) {
  const buckets = Array.from({ length: BUCKETS }, () => [])
  const log = []
  const frames = [{ phase: 'start', buckets: buckets.map(b => [...b]), op: null, activeLine: L('buckets = ten empty lists'), pythonLine: 2, why: 'We hash each key to one of ten buckets and repeat the same step for every operation until the list runs out. Every bucket starts empty.', compare: null, message: `${BUCKETS} buckets of (key, value) pairs.` }]
  ops.forEach(([name, key, value], i) => {
    const bucket = key % BUCKETS
    const list = buckets[bucket]
    const at = list.findIndex(([k]) => k === key)
    const found = at >= 0
    const oldValue = found ? list[at][1] : null
    const lastKey = list.length ? list[list.length - 1][0] : 'none'
    const scanned = (found ? list.slice(0, at + 1) : list).map(([k]) => k)
    let returned = null
    if (name === 'put') { if (found) list[at][1] = value; else list.push([key, value]) }
    else if (name === 'remove') { if (found) list.splice(at, 1) }
    else returned = found ? list[at][1] : -1
    log.push({ name, args: name === 'put' ? [key, value] : [key], returned })
    const line = name === 'put' ? L('update the pair for key in bucket') : name === 'remove' ? L('delete the pair for key from bucket') : L('append the value for key in bucket')
    const why = name === 'put'
      ? (found ? `Key ${key} is already in bucket ${bucket}, so the scan stops at its pair and the value changes from ${oldValue} to ${value}.` : `No pair with key ${key} is in bucket ${bucket}, so [${key}, ${value}] is appended to the end of its chain.`)
      : name === 'remove'
        ? (found ? `Key ${key} is in bucket ${bucket}, so its pair is cut out of the chain.` : `Key ${key} is not in bucket ${bucket}, so there is nothing to delete and the chain is unchanged.`)
        : (found ? `Key ${key} is in bucket ${bucket}; the scan stops at its pair and returns the value ${returned}.` : `The scan of bucket ${bucket} finds no key ${key}, so -1 is returned.`)
    const compare = { left: { label: 'Stored key', value: found ? key : lastKey }, right: { label: 'Key', value: key }, op: found ? '==' : '!=',
      verdict: found ? 'Match: this pair is the one for the key.' : 'No match in this bucket, so the scan moves on or appends.' }
    frames.push({ phase: name, bucket, op: i, key, returned, buckets: buckets.map(b => b.map(([k, v]) => `${k}:${v}`)), log: log.map(x => ({ ...x })), activeLine: line, pythonLine: name === 'put' ? (found ? 11 : 14) : name === 'remove' ? 16 : 22,
      found, oldValue, value: name === 'put' ? value : null, scanned,
      why, compare, message: `${name}(${key}${name === 'put' ? `, ${value}` : ''}) in bucket ${bucket}${returned === null ? '' : ` → ${returned}`}.` })
  })
  frames.push({ phase: 'done', buckets: buckets.map(b => b.map(([k, v]) => `${k}:${v}`)), op: ops.length - 1, log, activeLine: L('return results'), pythonLine: 23,
    why: 'The loop stops here because every operation in the list has been applied. The get results collected along the way are returned.', compare: null, message: 'All operations complete.' })
  return { input: ops, result: log.filter(x => x.name === 'get').map(x => x.returned), log, frames }
}

export const python = `def hash_map_operations(ops):
    buckets = [[] for _ in range(10)]
    results = []
    for op in ops:
        name, key = op[0], op[1]
        bucket = buckets[key % 10]
        if name == 'put':
            value = op[2]
            for pair in bucket:
                if pair[0] == key:
                    pair[1] = value
                    break
            else:
                bucket.append([key, value])
        elif name == 'remove':
            bucket[:] = [pair for pair in bucket if pair[0] != key]
        else:
            found = -1
            for pair in bucket:
                if pair[0] == key:
                    found = pair[1]
            results.append(found)
    return results`
