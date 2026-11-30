// read(n) called many times. read4 moves a hidden file pointer; leftover characters from a
// four-character chunk wait in a cache so the next call can use them first.
// Visual limits (not official bounds): file names use lowercase letters and underscores, up to 40
// characters; each call asks for 0 to 10 characters; a run has 1 to 8 calls.

export const phases = [
  { id: 'start', label: 'Start call', description: 'A read(n) call starts with an empty output and whatever the cache already holds.' },
  { id: 'check', label: 'Cache check', description: 'Use cached characters first; read the file only when the cache is empty.' },
  { id: 'pull', label: 'read4', description: 'read4 copies up to four characters from the file and moves its position forward. An empty result means end of file.' },
  { id: 'take', label: 'Copy out', description: 'Copy as many characters as still needed; characters left in the cache wait for the next call.' },
  { id: 'stop', label: 'End of file', description: 'read4 returned nothing, so the loop stops with what it has.' },
  { id: 'done', label: 'Return', description: 'Return what this call produced, possibly fewer than n at end of file.' },
]

export const code = [
  'FUNCTION read(n)',
  '    out ← empty',
  '    WHILE length(out) < n',
  '        IF cache is empty',
  '            chunk ← read4()',
  '            IF chunk is empty THEN BREAK',
  '            cache ← chunk',
  '        take ← min(n − length(out), length(cache))',
  '        out ← out + first take characters of cache; cache ← the rest',
  '    RETURN out',
].map((text, index) => ({ line: index + 1, text }))

export const python = `class Reader:
    def __init__(self, file):
        self.file = file
        self.pos = 0
        self.cache = ""

    def read4(self):
        chunk = self.file[self.pos:self.pos + 4]
        self.pos += len(chunk)
        return chunk

    def read(self, n):
        out = ""
        while len(out) < n:
            if not self.cache:
                chunk = self.read4()
                if not chunk:
                    break
                self.cache = chunk
            take = min(n - len(out), len(self.cache))
            out += self.cache[:take]
            self.cache = self.cache[take:]
        return out`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 12, 2: 13, 3: 14, 4: 15, 5: 16, 6: 17, 7: 19, 8: 20, 9: 21, 10: 22 }

export function parseInput(text) {
  let input
  try {
    input = JSON.parse(text)
  } catch (error) {
    throw new Error(`Input must be valid JSON: ${error.message}`)
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"file": "abcdefg", "calls": [3, 5]}.')
  const { file, calls } = input
  if (typeof file !== 'string' || !/^[a-z_]{0,40}$/.test(file)) throw new Error('file is a string of up to 40 lowercase letters or underscores.')
  if (!Array.isArray(calls) || calls.length < 1 || calls.length > 8 || !calls.every(n => Number.isInteger(n) && n >= 0 && n <= 10)) {
    throw new Error('calls is a list of 1 to 8 integers, each from 0 to 10.')
  }
  return { file, calls }
}

export function buildTrace({ file, calls }) {
  let pos = 0
  let cache = ''
  const results = []
  const frames = []
  // Every frame carries its own copies, so seeking backward never shows later state.
  const snap = extra => ({ call: -1, n: 0, out: '', cache, pos, results: results.map(r => r), chunk: null, take: 0, why: '', compare: null, ...extra })

  calls.forEach((n, call) => {
    let out = ''
    frames.push({ phase: 'start', activeLine: 2, message: `Call ${call + 1}: read(${n}). Cache holds "${cache}".`, ...snap({ call, n, out }),
      why: call === 0
        ? `We read four-character chunks and repeat until the call has its ${n} characters or the file runs out. This call starts with an empty output and a cache of ${cache.length} character(s).`
        : `Call ${call + 1} asks for ${n} characters and starts with an empty output. The cache holds ${cache.length} character(s) left from earlier calls.` })
    let stopped = false
    while (out.length < n) {
      frames.push({
        phase: 'check', activeLine: 4, ...snap({ call, n, out }),
        message: cache ? `Cache holds "${cache}", so use it before reading the file.` : 'Cache is empty, so call read4().',
        why: cache
          ? `The cache holds ${cache.length} character(s), so they are copied before the file is read again.`
          : `The cache is empty, so this call must read a new chunk from the file with read4().`,
        compare: { left: { label: 'Output length', value: out.length }, right: { label: 'Requested n', value: n }, op: '<', verdict: 'Still short, so keep copying.' },
      })
      if (!cache) {
        const chunk = file.slice(pos, pos + 4)
        pos += chunk.length
        frames.push({
          phase: 'pull', activeLine: chunk ? 7 : 6, ...snap({ call, n, out, chunk }),
          message: chunk ? `read4 returns "${chunk}" and the file position moves to ${pos}.` : 'read4 returns nothing: end of file.',
          why: chunk
            ? `read4 copied ${chunk.length} character(s) and moved the file position from ${pos - chunk.length} to ${pos}.`
            : `read4 returned nothing, so the file position stays at ${pos}.`,
        })
        if (!chunk) {
          stopped = true
          frames.push({
            phase: 'stop', activeLine: 6, ...snap({ call, n, out }),
            message: `The loop stops: no characters are left, and the output has ${out.length} of ${n}.`,
            why: `The loop stops here because read4 returned nothing, so the file has no characters left. The call returns ${out.length} of the ${n} requested.`,
          })
          break
        }
        cache = chunk
      }
      const take = Math.min(n - out.length, cache.length)
      out += cache.slice(0, take)
      cache = cache.slice(take)
      frames.push({
        phase: 'take', activeLine: 9, ...snap({ call, n, out, take }),
        message: `Copy ${take} character(s); output is "${out}", cache is "${cache}".`,
        why: `${take} character(s) are copied, so the output reaches ${out.length} of ${n}; ${cache.length} character(s) stay in the cache for the next call.`,
      })
    }
    results.push(out)
    frames.push({ phase: 'done', activeLine: 10, ...snap({ call, n, out }), results: results.map(r => r), message: `Call ${call + 1} returns "${out}" (${out.length} of ${n}).`,
      why: stopped
        ? `The call returns the ${out.length} character(s) it collected, fewer than the ${n} requested, because the file ended.`
        : `The call returns exactly the ${n} characters it asked for.` })
  })
  return { input: { file, calls }, result: results, frames }
}
