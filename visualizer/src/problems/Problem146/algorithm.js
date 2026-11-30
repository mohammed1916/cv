// LRU cache driven by an operation list. The first operation is LRUCache(capacity); then get and put.
// Official constraints: 1 <= capacity <= 3000, keys 0..10^4, values 0..10^5, at most 2 * 10^5 operations.
// Visual limits (not solver limits): capacity <= 10, keys and values 0..99, at most 30 operations.
export const VISUAL = { capacity: 10, key: 99, operations: 30 }

export const phases = [
  { id: 'start', label: 'Empty cache', description: 'Create an empty map and an empty recency list. Most recent entries sit at the front.' },
  { id: 'lookup', label: 'Look up key', description: 'Check the map. A missing get returns -1 and leaves the order unchanged. A put checks whether the key exists.' },
  { id: 'refresh', label: 'Mark most recent', description: 'A hit or an overwrite moves the entry to the front, the most recently used position.' },
  { id: 'evict', label: 'Evict least recent', description: 'A new key on a full cache first removes the entry at the back, the least recently used one.' },
  { id: 'insert', label: 'Insert at front', description: 'Create the entry, place it at the front, and record it in the map.' },
  { id: 'done', label: 'Complete', description: 'Return the outputs: the value or -1 for each get, and null for each put.' },
]

const isKey = value => Number.isInteger(value) && value >= 0 && value <= VISUAL.key

export function parseInput(text) {
  let input
  try {
    input = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use an object such as {"commands": ["LRUCache", "put"], "args": [[2], [1, 10]]}.')
  }
  const { commands, args } = input ?? {}
  if (!Array.isArray(commands) || !Array.isArray(args)) throw new Error('commands and args must both be arrays.')
  if (commands.length !== args.length) throw new Error('commands and args must have the same length.')
  if (commands.length < 1 || commands[0] !== 'LRUCache') throw new Error('The first command must be LRUCache with its capacity.')
  if (commands.length > VISUAL.operations + 1) throw new Error(`Visual limit: at most ${VISUAL.operations} operations after LRUCache.`)
  const [capacityArgs] = args
  if (!Array.isArray(capacityArgs) || capacityArgs.length !== 1 || !Number.isInteger(capacityArgs[0]) || capacityArgs[0] < 1 || capacityArgs[0] > VISUAL.capacity) {
    throw new Error(`LRUCache takes [capacity] with an integer from 1 to ${VISUAL.capacity} (visual limit).`)
  }
  commands.forEach((command, i) => {
    if (i === 0) return
    const argList = args[i]
    if (!Array.isArray(argList)) throw new Error(`args[${i}] must be an array.`)
    if (command === 'put') {
      if (argList.length !== 2 || !argList.every((v, k) => (k === 0 ? isKey(v) : Number.isInteger(v) && v >= 0 && v <= VISUAL.key))) {
        throw new Error(`args[${i}] for put is [key, value] with integers from 0 to ${VISUAL.key}.`)
      }
    } else if (command === 'get') {
      if (argList.length !== 1 || !isKey(argList[0])) throw new Error(`args[${i}] for get is [key] with an integer from 0 to ${VISUAL.key}.`)
    } else {
      throw new Error(`commands[${i}] must be "get" or "put".`)
    }
  })
  return { capacity: capacityArgs[0], commands: commands.slice(1), args: args.slice(1) }
}

export function buildTrace({ capacity, commands, args }) {
  // Entries from most recent (front) to least recent (back), with a map for O(1) lookup.
  let order = []
  const frames = []
  const outputs = []
  // One reason per phase; only the eviction check compares two values.
  const WHY = {
    start: 'An empty cache has no entries, so every lookup starts from scratch.',
    lookup: 'Checking the map first tells us whether the key is cached, which decides the next step.',
    refresh: 'Moving an entry to the front records that it was used most recently.',
    evict: 'A full cache must drop its least recently used entry before it can store a new one.',
    insert: 'The new entry becomes the most recent, so it goes to the front and into the map.',
    done: 'All operations have run, so we return the collected outputs.',
  }
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, capacity,
    order: order.map(entry => ({ ...entry })),
    outputs: [...outputs],
    command: null, key: null, value: null, hit: null, evicted: null,
    why: WHY[phase], compare: null,
    ...extra,
  })
  const label = (command, argList) => (command === 'get' ? `get(${argList[0]})` : `put(${argList[0]}, ${argList[1]})`)

  snap('start', 1, `Create an LRU cache with capacity ${capacity}. The cache starts empty.`,
    { why: `The constructor stores capacity ${capacity}. With no keys yet, the map and the recency list are both empty.` })
  commands.forEach((command, i) => {
    const argList = args[i]
    if (command === 'get') {
      const [key] = argList
      const entry = order.find(e => e.key === key)
      snap('lookup', 3, entry ? `${label(command, argList)}: key ${key} is cached.` : `${label(command, argList)}: key ${key} is not cached, so the answer is -1.`,
        { command, key, hit: Boolean(entry), value: entry?.value ?? null,
          why: entry
            ? `Key ${key} is in the map, so the node holds the answer ${entry.value} and we can return it right away.`
            : `Key ${key} is not in the map, so the lookup stops here, returns -1, and the recency order stays as it is.` })
      if (entry) {
        order = [entry, ...order.filter(e => e !== entry)]
        outputs.push(entry.value)
        snap('refresh', 4, `Key ${key} was read, so it moves to the front. The answer is ${entry.value}.`,
          { command, key, hit: true, value: entry.value, why: `Reading key ${key} makes it the most recent entry, so it moves from its old place to the front.` })
      } else {
        outputs.push(-1)
      }
      return
    }
    const [key, value] = argList
    const entry = order.find(e => e.key === key)
    if (entry) {
      snap('lookup', 7, `${label(command, argList)}: key ${key} is already cached, so only its value changes.`,
        { command, key, value, hit: true, why: `Key ${key} is already in the map, so this put only overwrites its value with ${value} and needs no free slot.` })
      entry.value = value
      order = [entry, ...order.filter(e => e !== entry)]
      snap('refresh', 8, `Key ${key} now holds ${value} and moves to the front.`,
        { command, key, value, hit: true, why: `Key ${key} now holds ${value}, and writing it also makes it the most recent entry, so it moves to the front.` })
    } else {
      snap('lookup', 7, `${label(command, argList)}: key ${key} is new.`,
        { command, key, value, hit: false, why: `Key ${key} is not in the map, so it needs a slot of its own. The cache must check whether it is already full.` })
      if (order.length === capacity) {
        const lru = order[order.length - 1]
        order = order.slice(0, -1)
        snap('evict', 10, `The cache holds ${capacity} entries, so key ${lru.key} at the back is evicted.`, { command, key, value, hit: false, evicted: lru.key,
          why: `The cache already holds ${capacity} entries and is full. Key ${lru.key} is at the back, so it is the least recently used and must be removed to make room.`,
          compare: { left: { label: 'Entries held', value: order.length + 1 }, right: { label: 'Capacity', value: capacity }, op: '=', verdict: 'Full, so the least recent entry must go.' } })
      }
      order = [{ key, value }, ...order]
      snap('insert', 11, `Key ${key} with value ${value} is inserted at the front.`,
        { command, key, value, hit: false, why: `Key ${key} is the newest entry, so it goes to the front of the list and is recorded in the map with value ${value}.` })
    }
    outputs.push(null)
  })
  snap('done', 12, `Return ${outputs.length} outputs, one per operation after the constructor.`,
    { outputs: [...outputs], why: `All ${commands.length} operations have run, so the ${outputs.length} collected outputs are returned in order.` })
  return { input: { capacity, commands, args }, result: outputs, frames }
}

export const code = [
  'CONSTRUCTOR(capacity)',
  '  nodes ← empty map;  order ← empty list (front = most recent)',
  'FUNCTION get(key)',
  '  IF key is not in nodes THEN RETURN -1',
  '  node ← nodes[key];  move node to front',
  '  RETURN node.value',
  'FUNCTION put(key, value)',
  '  IF key is in nodes THEN',
  '    nodes[key].value ← value;  move node to front;  RETURN',
  '  IF size(nodes) = capacity THEN',
  '    lru ← back node;  unlink it;  delete nodes[lru.key]',
  '  node ← new node(key, value);  link at front;  nodes[key] ← node',
  'RETURN outputs: the value or -1 for each get, null for each put',
]

export const python = `class Node:
    def __init__(self, key=None, value=None):
        self.key, self.value = key, value
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.nodes = {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def get(self, key):
        if key not in self.nodes:
            return -1
        node = self.nodes[key]
        self._move_front(node)
        return node.value

    def put(self, key, value):
        if key in self.nodes:
            node = self.nodes[key]
            node.value = value
            self._move_front(node)
            return
        if len(self.nodes) == self.capacity:
            lru = self.tail.prev
            self._unlink(lru)
            del self.nodes[lru.key]
        node = Node(key, value)
        self._link_front(node)
        self.nodes[key] = node

    def _unlink(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _link_front(self, node):
        node.next, node.prev = self.head.next, self.head
        self.head.next.prev = node
        self.head.next = node

    def _move_front(self, node):
        self._unlink(node)
        self._link_front(node)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 7, 2: 13, 3: 14, 4: 16, 5: 18, 6: 20, 7: 21, 8: 23, 9: 26, 10: 27, 11: 30, 12: 18 }
