// All O(1): count buckets form a doubly linked list in ascending count order.
// Each key stores its bucket, so inc/dec move a key only to a neighbouring bucket,
// and the first and last real buckets expose the minimum and maximum counts.

export const phases = [
  { id: 'start', label: 'Start', description: 'Two sentinels exist: a count-0 head before the list and an unbounded tail after it.' },
  { id: 'inc', label: 'Increment', description: 'Move the key one bucket upward, creating the next count bucket when it is missing.' },
  { id: 'dec', label: 'Decrement', description: 'Move the key one bucket downward, or forget it when its count reaches zero.' },
  { id: 'query', label: 'Extreme key', description: 'Read any key from the first or last real count bucket, or return an empty string.' },
]

// Official constraints (local statement cache): keys are 1–10 lowercase letters,
// dec is only called for an existing key, and there are at most 5 * 10^4 calls.
const KEY_PATTERN = /^[a-z]{1,10}$/
// Visual limit only: the solver itself has no such cap.
export const MAX_VISUAL_OPERATIONS = 200

export function parseInput(input) {
  let operations = input
  if (typeof input === 'string') {
    try {
      operations = JSON.parse(input)
    } catch {
      throw new Error('Operations must be a JSON array, for example [["inc","a"],["getMaxKey"]].')
    }
  }
  if (!Array.isArray(operations)) throw new Error('Operations must be a JSON array.')
  if (operations.length > MAX_VISUAL_OPERATIONS) {
    throw new Error(`This visualizer shows at most ${MAX_VISUAL_OPERATIONS} operations (a visual limit; the official limit is 50,000 calls).`)
  }
  return validate(operations)
}

// Rejects malformed operations and decrements of absent keys, in order.
function validate(operations) {
  const counts = new Map()
  operations.forEach((operation, index) => {
    const where = `Operation ${index + 1}`
    if (!Array.isArray(operation)) throw new Error(`${where} must be an array.`)
    const [type, key] = operation
    if (type === 'inc' || type === 'dec') {
      if (operation.length !== 2 || typeof key !== 'string' || !KEY_PATTERN.test(key)) {
        throw new Error(`${where}: use a key of 1–10 lowercase letters.`)
      }
      const current = counts.get(key) ?? 0
      if (type === 'dec' && current === 0) throw new Error(`${where}: dec("${key}") needs the key to exist.`)
      counts.set(key, current + (type === 'inc' ? 1 : -1))
    } else if (type === 'getMinKey' || type === 'getMaxKey') {
      if (operation.length !== 1) throw new Error(`${where}: ${type} takes no arguments.`)
    } else {
      throw new Error(`${where}: unknown operation "${type}".`)
    }
  })
  return operations
}

function bucketList(head, tail) {
  const list = []
  for (let bucket = head.next; bucket !== tail; bucket = bucket.next) {
    list.push({ count: bucket.count, keys: [...bucket.keys] })
  }
  return list
}

function countList(location) {
  return [...location.entries()]
    .map(([key, bucket]) => ({ key, count: bucket.count }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
}

export function buildTrace(operations) {
  validate(operations)
  const head = { count: 0, keys: new Set(), prev: null, next: null }
  const tail = { count: Infinity, keys: new Set(), prev: null, next: null }
  head.next = tail
  tail.prev = head
  const location = new Map()
  const frames = []
  const results = []
  let opIndex = 0

  // Every frame is a full snapshot of the buckets and counts at that moment.
  const snapshot = fields => frames.push({
    opIndex,
    currentOp: null,
    movingKey: null,
    buckets: bucketList(head, tail),
    counts: countList(location),
    ...fields,
  })
  const insertAfter = (previous, count) => {
    const bucket = { count, keys: new Set(), prev: previous, next: previous.next }
    previous.next.prev = bucket
    previous.next = bucket
    return bucket
  }
  const dropIfEmpty = bucket => {
    if (bucket.keys.size === 0) {
      bucket.prev.next = bucket.next
      bucket.next.prev = bucket.prev
    }
  }

  snapshot({ phase: 'start', activeLine: 1, why: 'We keep every key in buckets sorted by count and repeat one move per operation: inc moves a key one bucket up, dec one bucket down. The two ends of the list give the minimum and maximum. Nothing is stored yet, so both ends are empty.', message: 'Start with no keys: a count-0 head sentinel and an unbounded tail sentinel.' })

  for (const [index, operation] of operations.entries()) {
    opIndex = index + 1
    const [type, key] = operation
    const label = type === 'inc' || type === 'dec' ? `${type}("${key}")` : `${type}()`

    if (type === 'inc') {
      const old = location.get(key) ?? head
      snapshot({ phase: 'inc', activeLine: 4, currentOp: label, movingKey: key, why: 'inc moves the key up by exactly one count. Its old bucket tells where to look; a new key starts beside the head sentinel at count 0.',
        message: `inc("${key}"): ${old === head ? 'a new key starts at the head sentinel' : `"${key}" is in the count ${old.count} bucket`}.` })
      const nextCount = old.count + 1
      const existed = old.next.count === nextCount
      const target = existed ? old.next : insertAfter(old, nextCount)
      snapshot({ phase: 'inc', activeLine: 5, currentOp: label, movingKey: key, why: 'Only the next bucket can hold count plus one, so checking that one neighbour is enough. If it is missing, a new bucket goes between the old one and its neighbour, which keeps the order.', compare: { left: { label: 'Next bucket count', value: old.next.count }, right: { label: 'Needed count', value: nextCount }, op: '=', verdict: existed ? 'It matches, so the key joins that bucket.' : 'It differs, so a new bucket is created.' },
        message: existed ? `Bucket ${nextCount} already sits next to it.` : `No bucket ${nextCount} exists, so one is inserted after ${old === head ? 'the head' : `bucket ${old.count}`}.` })
      target.keys.add(key)
      location.set(key, target)
      if (old !== head) {
        old.keys.delete(key)
        dropIfEmpty(old)
      }
      snapshot({ phase: 'inc', activeLine: 7, currentOp: label, movingKey: key, why: 'The key now lives in its new bucket. Its old bucket no longer holds it, so the key is removed there, and an empty old bucket is unlinked so the list stays clean.',
        message: `Moved "${key}" to count ${nextCount}${old !== head && old.keys.size === 0 ? ', and its old bucket is now empty and removed' : ''}.` })
    } else if (type === 'dec') {
      const old = location.get(key)
      const nextCount = old.count - 1
      snapshot({ phase: 'dec', activeLine: 9, currentOp: label, movingKey: key, why: 'dec moves the key down by exactly one count, and it can only be decremented while it exists. The target count is one less than its current count.',
        message: `dec("${key}"): "${key}" is in count ${old.count}; the target count is ${nextCount}.` })
      if (nextCount > 0) {
        const existed = old.prev.count === nextCount
        const target = existed ? old.prev : insertAfter(old.prev, nextCount)
        snapshot({ phase: 'dec', activeLine: 10, currentOp: label, movingKey: key, why: 'The bucket for the target count can only be the previous neighbour, so checking it is enough. If it is missing, a new bucket is inserted just before the current one.', compare: { left: { label: 'Previous bucket count', value: old.prev.count }, right: { label: 'Target count', value: nextCount }, op: '=', verdict: existed ? 'It matches, so the key joins that bucket.' : 'It differs, so a new bucket is created.' },
          message: existed ? `Bucket ${nextCount} is already the previous neighbour.` : `No bucket ${nextCount} exists, so one is inserted before bucket ${old.count}.` })
        target.keys.add(key)
        location.set(key, target)
      } else {
        location.delete(key)
        snapshot({ phase: 'dec', activeLine: 11, currentOp: label, movingKey: key, why: 'The count would fall to 0, which means the key is no longer stored. The key is forgotten, so it leaves every bucket. The loop of work ends here for this operation.',
          message: `Count reaches 0, so "${key}" is forgotten.` })
      }
      old.keys.delete(key)
      dropIfEmpty(old)
      snapshot({ phase: 'dec', activeLine: 12, currentOp: label, movingKey: key, why: 'The key has left its old bucket and, if its count stayed positive, joined the new one. Empty old buckets are removed so the two ends stay correct.',
        message: `"${key}" left count ${old.count}${nextCount > 0 ? ` and joined count ${nextCount}` : ''}.` })
    } else {
      const bucket = type === 'getMinKey' ? head.next : tail.prev
      const result = bucket === head || bucket === tail ? '' : bucket.keys.values().next().value
      results.push(result)
      snapshot({ phase: 'query', activeLine: type === 'getMinKey' ? 14 : 16, currentOp: label, result, why: 'getMinKey reads the first real bucket and getMaxKey reads the last real bucket. Every key in one bucket has the same count, so any key there is a valid answer. An empty end gives an empty string, which is the stop case for this query.',
        message: result ? `${label} returns "${result}" from count ${bucket.count}.` : `${label} returns an empty string: no keys are stored.` })
    }
  }

  return { input: operations, result: results, frames }
}

// Legacy helper used by the authored-preset test: the start frame plus the last
// snapshot of each operation, so frame n is the state after operation n.
// Each legacy step also carries `map`, a Map from key to count, as the authored test expects.
export function generateSteps(operations) {
  const { frames } = buildTrace(operations)
  return frames
    .filter((frame, index) => index === 0 || frames[index + 1]?.opIndex !== frame.opIndex)
    .map(frame => ({ ...frame, map: new Map(frame.counts.map(({ key, count }) => [key, count])) }))
}

export const code = [
  'INITIALIZE head bucket (count 0) and tail bucket (count ∞)',
  'INITIALIZE an empty map from key to its bucket',
  'ON inc(key):',
  '    old ← bucket of key (head if the key is new)',
  '    target ← old.next if its count is old + 1, else insert that bucket',
  '    move key into target and update its bucket',
  '    if old is a real bucket: remove key, and drop old if it is empty',
  'ON dec(key):',
  '    old ← bucket of key; newCount ← old − 1',
  '    if newCount > 0: target ← old.prev if its count is newCount, else insert it; move key there',
  '    else: forget the key',
  '    remove key from old, and drop old if it is empty',
  'ON getMinKey():',
  '    RETURN any key of head.next, or "" when no keys exist',
  'ON getMaxKey():',
  '    RETURN any key of tail.prev, or "" when no keys exist',
]

export const python = `class Bucket:
    def __init__(self, count):
        self.count = count
        self.keys = set()
        self.prev = self.next = None

class AllOne:
    def __init__(self):
        self.head, self.tail = Bucket(0), Bucket(float('inf'))
        self.head.next, self.tail.prev = self.tail, self.head
        self.location = {}

    def _insert_after(self, previous, count):
        bucket = Bucket(count)
        bucket.prev, bucket.next = previous, previous.next
        previous.next.prev = bucket
        previous.next = bucket
        return bucket

    def _drop_if_empty(self, bucket):
        if not bucket.keys:
            bucket.prev.next = bucket.next
            bucket.next.prev = bucket.prev

    def inc(self, key):
        old = self.location.get(key, self.head)
        target = old.next
        if target.count != old.count + 1:
            target = self._insert_after(old, old.count + 1)
        target.keys.add(key)
        self.location[key] = target
        if old is not self.head:
            old.keys.discard(key)
            self._drop_if_empty(old)

    def dec(self, key):
        old = self.location[key]
        count = old.count - 1
        if count > 0:
            target = old.prev
            if target.count != count:
                target = self._insert_after(old.prev, count)
            target.keys.add(key)
            self.location[key] = target
        else:
            del self.location[key]
        old.keys.discard(key)
        self._drop_if_empty(old)

    def getMinKey(self):
        return next(iter(self.head.next.keys), '')

    def getMaxKey(self):
        return next(iter(self.tail.prev.keys), '')`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = {
  1: 9,
  2: 11,
  3: 25,
  4: 26,
  5: 28,
  6: 30,
  7: 33,
  8: 36,
  9: 37,
  10: 40,
  11: 46,
  12: 47,
  13: 50,
  14: 51,
  15: 53,
  16: 54,
}
