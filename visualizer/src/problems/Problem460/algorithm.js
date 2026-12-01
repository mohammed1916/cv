// LFU Cache: evict the least frequently used key; break ties by evicting the least recently used.
// Keys map to values and frequencies. Each frequency keeps its keys oldest first, so the eviction
// victim is the front of the lowest non-empty frequency list.

// Visual limit (not an official constraint): the trace is drawn for at most this many operations.
export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'An empty cache with the given capacity. No key has a frequency yet.' },
  { id: 'lookup', label: 'Look up', description: 'Check whether the key is in the cache.' },
  { id: 'miss', label: 'Miss', description: 'get on an absent key returns -1 and changes nothing.' },
  { id: 'touch', label: 'Use a key', description: 'Move the key from its frequency list to the next one, as its newest entry.' },
  { id: 'hit', label: 'Hit', description: 'get on a present key returns its value after recording the use.' },
  { id: 'update', label: 'Update', description: 'put on a present key replaces its value and records one use.' },
  { id: 'skip', label: 'Zero capacity', description: 'With capacity 0, put stores nothing.' },
  { id: 'evict', label: 'Evict', description: 'The cache is full: remove the oldest key in the lowest frequency list.' },
  { id: 'insert', label: 'Insert', description: 'Store the new key with frequency 1 as its newest entry.' },
  { id: 'done', label: 'Complete', description: 'All operations are processed. The output lists every get in order.' },
]

// Official constraints: 1 <= capacity <= 10^4, 0 <= key <= 10^5, 0 <= value <= 10^9.
// Capacity 0 is accepted as an authored boundary case (no stored entries) even though the official range starts at 1.
export function parseInput(text) {
  const parts = String(text ?? '').split('|')
  if (parts.length !== 2) throw new Error('Use the form "capacity | ops", for example "2 | put 1 1, get 1".')
  const capacityText = parts[0].trim()
  if (!/^\d+$/.test(capacityText)) throw new Error('Capacity must be a whole number.')
  const capacity = Number(capacityText)
  if (capacity > 10000) throw new Error('Capacity must be at most 10^4.')
  const tokens = parts[1].split(',').map(token => token.trim()).filter(Boolean)
  if (tokens.length === 0) throw new Error('Enter at least one put or get operation.')
  if (tokens.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} operations are drawn.`)
  const ops = tokens.map(token => {
    const put = /^put\s+(\d+)\s+(\d+)$/.exec(token)
    const get = /^get\s+(\d+)$/.exec(token)
    if (put) {
      const key = Number(put[1])
      const value = Number(put[2])
      if (key > 100000) throw new Error('Keys must be at most 10^5.')
      if (value > 1000000000) throw new Error('Values must be at most 10^9.')
      return { type: 'put', key, value }
    }
    if (get) {
      const key = Number(get[1])
      if (key > 100000) throw new Error('Keys must be at most 10^5.')
      return { type: 'get', key }
    }
    throw new Error(`"${token}" is not put <key> <value> or get <key>.`)
  })
  return { capacity, ops }
}

export function buildTrace({ capacity, ops }) {
  const frames = []
  const keyVal = new Map()   // key -> value
  const keyFreq = new Map()  // key -> frequency
  const freqList = new Map() // frequency -> keys, oldest first
  const outputs = []
  let minFreq = 0
  let op = null
  let activeKey = null
  let evicted = null

  // Cache grouped by frequency: a fresh copy each time, so frames never share mutable state.
  const groups = () => [...freqList.entries()]
    .filter(([, keys]) => keys.length > 0)
    .sort((a, b) => a[0] - b[0])
    .map(([freq, keys]) => ({ freq, keys: keys.map(key => ({ key, val: keyVal.get(key) })) }))

  const snap = fields => frames.push({
    capacity,
    size: keyVal.size,
    groups: groups(),
    minFreq,
    op,
    activeKey,
    evicted,
    outputs: [...outputs],
    ...fields,
  })

  const touch = key => {
    const f = keyFreq.get(key)
    snap({ phase: 'touch', activeLine: 13, why: `Each use moves ${key} from frequency ${f} to frequency ${f + 1}. Removing it from the old list is the first half of that move.`, message: `Take ${key} out of frequency ${f}.` })
    freqList.set(f, freqList.get(f).filter(k => k !== key))
    if (freqList.get(f).length === 0 && f === minFreq) minFreq = f + 1
    keyFreq.set(key, f + 1)
    freqList.set(f + 1, [...(freqList.get(f + 1) ?? []), key])
    snap({ phase: 'touch', activeLine: 15, why: `${key} joins frequency ${f + 1} as its newest entry, so it is evicted last within that frequency. This keeps the least-recently-used tie-break.`, message: `${key} now has frequency ${f + 1} and is its newest entry.` })
  }

  snap({ phase: 'init', activeLine: 2, why: `We do this step and repeat it until every operation has been processed. The cache starts empty with capacity ${capacity}, so no key has a frequency yet.`, message: `LFUCache(capacity ${capacity}). The cache is empty.` })

  for (const entry of ops) {
    evicted = null
    activeKey = entry.key
    if (entry.type === 'get') {
      op = `get(${entry.key})`
      snap({ phase: 'lookup', activeLine: 4, why: `get(${entry.key}) first asks whether ${entry.key} is stored. The answer decides between the miss branch and the hit branch.`, message: `get(${entry.key}): is ${entry.key} in the cache?` })
      if (!keyVal.has(entry.key)) {
        outputs.push(-1)
        snap({ phase: 'miss', activeLine: 4, output: -1, why: `${entry.key} is absent, so this get returns -1 and no frequency changes. The loop backtracks to the next operation.`, message: `${entry.key} is absent: return -1.` })
        continue
      }
      touch(entry.key)
      const value = keyVal.get(entry.key)
      outputs.push(value)
      snap({ phase: 'hit', activeLine: 6, output: value, why: `${entry.key} is present with value ${value}. Its use was already recorded by touch, so this get returns ${value} and the loop moves on.`, message: `Return ${value}, the stored value of ${entry.key}.` })
      continue
    }

    op = `put(${entry.key}, ${entry.value})`
    if (capacity === 0) {
      snap({ phase: 'skip', activeLine: 8, why: 'Capacity is 0, so this put stops here. No key can be stored, and the loop moves to the next operation.', message: 'Capacity is 0: put stores nothing.' })
      continue
    }
    if (keyVal.has(entry.key)) {
      keyVal.set(entry.key, entry.value)
      snap({ phase: 'update', activeLine: 9, why: `put on ${entry.key}, which is already stored, replaces its value with ${entry.value}. It also counts as one use, so the next step moves it up a frequency.`, message: `${entry.key} is present: its value becomes ${entry.value}.` })
      touch(entry.key)
      continue
    }
    if (keyVal.size === capacity) {
      const victim = freqList.get(minFreq)[0]
      evicted = victim
      snap({ phase: 'evict', activeLine: 10,
        why: `The cache is full, so the loop must make room. The victim is the oldest key at the lowest frequency ${minFreq}: least frequently used, and least recently used among ties.`,
        compare: { left: { label: 'size', value: keyVal.size }, right: { label: 'capacity', value: capacity }, op: '=', verdict: 'Full, so one key is evicted before the insert.' },
        message: `Cache is full. Evict ${victim}: lowest frequency ${minFreq}, and the oldest there.` })
      freqList.set(minFreq, freqList.get(minFreq).slice(1))
      keyVal.delete(victim)
      keyFreq.delete(victim)
    }
    keyVal.set(entry.key, entry.value)
    keyFreq.set(entry.key, 1)
    freqList.set(1, [...(freqList.get(1) ?? []), entry.key])
    minFreq = 1
    snap({ phase: 'insert', activeLine: 11, why: `${entry.key} is new, so it enters with frequency 1 as the newest entry. Frequency 1 is now the lowest, so minFreq becomes 1.`, message: `Insert ${entry.key} with frequency 1.` })
  }

  op = null
  activeKey = null
  evicted = null
  snap({ phase: 'done', activeLine: 2, result: [...outputs], why: `The loop stops here because every operation has been processed. The get outputs, in order, are the answer: [${outputs.join(', ')}].`, message: `All operations done. Outputs: [${outputs.join(', ')}].` })
  return { input: { capacity, ops }, result: [...outputs], frames }
}

export const code = [
  'FUNCTION LFUCache(capacity)',
  '  keyVal, keyFreq ← empty maps; freqList ← empty map; minFreq ← 0',
  'FUNCTION get(key)',
  '  IF key NOT IN keyVal THEN RETURN -1',
  '  touch(key)',
  '  RETURN keyVal[key]',
  'FUNCTION put(key, value)',
  '  IF capacity = 0 THEN RETURN',
  '  IF key IN keyVal THEN keyVal[key] ← value; touch(key); RETURN',
  '  IF size = capacity THEN remove oldest key of freqList[minFreq]',
  '  keyVal[key] ← value; keyFreq[key] ← 1; append key to freqList[1]; minFreq ← 1',
  'FUNCTION touch(key)',
  '  f ← keyFreq[key]; remove key from freqList[f]',
  '  IF freqList[f] is empty AND f = minFreq THEN minFreq ← f + 1',
  '  keyFreq[key] ← f + 1; append key to freqList[f + 1]',
]

export const python = `from collections import OrderedDict


class LFUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.key_val = {}
        self.key_freq = {}
        self.freq_list = {}
        self.min_freq = 0

    def _touch(self, key):
        f = self.key_freq[key]
        del self.freq_list[f][key]
        if not self.freq_list[f] and f == self.min_freq:
            self.min_freq = f + 1
        self.key_freq[key] = f + 1
        self.freq_list.setdefault(f + 1, OrderedDict())[key] = None

    def get(self, key):
        if key not in self.key_val:
            return -1
        self._touch(key)
        return self.key_val[key]

    def put(self, key, value):
        if self.capacity == 0:
            return
        if key in self.key_val:
            self.key_val[key] = value
            self._touch(key)
            return
        if len(self.key_val) == self.capacity:
            old_key, _ = self.freq_list[self.min_freq].popitem(last=False)
            del self.key_val[old_key]
            del self.key_freq[old_key]
        self.key_val[key] = value
        self.key_freq[key] = 1
        self.freq_list.setdefault(1, OrderedDict())[key] = None
        self.min_freq = 1`

// Pseudocode line -> Python line. Lines 1-2 are the constructor, 3-6 get, 7-11 put, 12-15 touch.
export const pythonLineMap = { 1: 5, 2: 6, 3: 20, 4: 21, 5: 23, 6: 24, 7: 26, 8: 27, 9: 29, 10: 33, 11: 37, 12: 12, 13: 13, 14: 15, 15: 17 }
