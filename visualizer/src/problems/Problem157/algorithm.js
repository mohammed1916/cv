// read(n) through read4: read4 returns at most four characters per call and advances the file position.
// Visual limits (not official bounds): file names use lowercase letters and underscores, up to 40 characters; n is 0 to 40.

export const phases = [
  { id: 'start', label: 'Start', description: 'The answer is empty and the file pointer is at the beginning.' },
  { id: 'read4', label: 'Call read4', description: 'read4 hands over up to four characters and moves the file pointer past them.' },
  { id: 'copy', label: 'Copy to answer', description: 'Copy only as many characters as are still needed, never more than read4 returned.' },
  { id: 'end', label: 'End of file', description: 'A zero or short read4 means the file has no more characters, so the loop stops.' },
  { id: 'done', label: 'Complete', description: 'Return the characters collected so far.' },
]

export const code = [
  'FUNCTION read(n)',
  '    answer ← empty; total ← 0',
  '    WHILE total < n',
  '        k ← read4(buf4)          // at most four characters',
  '        IF k = 0 THEN BREAK',
  '        take ← min(k, n − total)',
  '        APPEND buf4[0..take) TO answer; total ← total + take',
  '        IF k < 4 THEN BREAK',
  '    RETURN answer',
].map((text, index) => ({ line: index + 1, text }))

export const python = `def read(buf, n):
    total = 0
    buf4 = [''] * 4
    while total < n:
        k = read4(buf4)
        if k == 0:
            break
        take = min(k, n - total)
        buf.extend(buf4[:take])
        total += take
        if k < 4:
            break
    return total`

// Pseudocode line -> Python line. The Python returns the count; its characters sit in buf.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 8, 7: 9, 8: 11, 9: 13 }

export function parseInput(text) {
  let input
  try {
    input = JSON.parse(text)
  } catch (error) {
    throw new Error(`Input must be JSON such as {"file": "rhythm", "n": 4}: ${error.message}`)
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"file": "rhythm", "n": 4}.')
  const { file, n } = input
  if (typeof file !== 'string' || !/^[a-z_]{0,40}$/.test(file)) throw new Error('file is a string of up to 40 lowercase letters or underscores.')
  if (!Number.isInteger(n) || n < 0 || n > 40) throw new Error('n is an integer from 0 to 40.')
  return { file, n }
}

export function buildTrace({ file, n }) {
  let pointer = 0
  let answer = ''
  const frames = []
  const snap = extra => ({ n, pointer, answer, chunkFrom: pointer, chunk: '', k: null, take: 0, ...extra })

  frames.push({ phase: 'start', activeLine: 2, why: `We do this step and repeat it until we have ${n} characters or read4 gives a short chunk. The answer is empty, so all ${n} characters are still needed.`, message: `We want ${n} characters. read4 returns at most four per call, so we loop over it.`, ...snap() })
  while (answer.length < n) {
    const chunkFrom = pointer
    const chunk = file.slice(pointer, pointer + 4)
    const k = chunk.length
    pointer += k
    frames.push({
      phase: 'read4', activeLine: 4, why: `read4 is the only way to reach the file, and it moves the pointer past what it returns. It returned ${k} now, so the pointer moves from ${chunkFrom} to ${pointer}.`, ...snap({ chunkFrom, chunk, k }),
      message: k ? `read4 returns ${k} character${k === 1 ? '' : 's'}: "${chunk}". The file pointer moves to ${pointer}.` : 'read4 returns 0: the file is exhausted.',
      compare: { left: { label: 'Characters from read4', value: k }, right: { label: 'Full chunk size', value: 4 }, op: k < 4 ? '<' : '=', verdict: k < 4 ? 'A short chunk means the file is nearly or fully read.' : 'A full chunk, so more of the file may follow.' },
    })
    if (k === 0) {
      frames.push({ phase: 'end', activeLine: 5, why: `The loop stops here because read4 returned 0, so the file has no characters left to copy.`, ...snap({ chunkFrom, chunk, k }), message: `Nothing more to read, so we stop with ${answer.length} characters.` })
      break
    }
    const take = Math.min(k, n - answer.length)
    answer += chunk.slice(0, take)
    frames.push({
      phase: 'copy', activeLine: 7, why: `Only the characters still needed are copied: ${n - (answer.length - take)} needed, ${k} returned, so ${take} go into the answer and the answer never runs past n.`, ...snap({ chunkFrom, chunk, k, take }),
      message: `Copy ${take} of the ${k} characters. The answer now has ${answer.length} of ${n}.`,
      compare: { left: { label: 'Still needed', value: n - (answer.length - take) }, right: { label: 'Characters from read4', value: k }, op: n - (answer.length - take) < k ? '<' : '>=', verdict: take < k ? 'Only the needed count is copied, so the answer stops at n.' : 'Every returned character is copied.' },
    })
    if (k < 4) {
      frames.push({ phase: 'end', activeLine: 8, why: `The loop stops here because read4 returned ${k} of 4 characters, so the file ended inside this chunk.`, compare: { left: { label: 'Characters from read4', value: k }, right: { label: 'Full chunk size', value: 4 }, op: '<', verdict: 'A short chunk means no more characters, so the loop stops.' }, ...snap({ chunkFrom, chunk, k, take }), message: 'read4 returned fewer than four, so the file ended here. Stop.' })
      break
    }
  }
  frames.push({ phase: 'done', activeLine: 9, why: `The loop has finished, so the ${answer.length} characters collected, in the order they were read, are the result.`, ...snap(), message: `Return "${answer}" (${answer.length} characters).` })
  return { input: { file, n }, result: answer, frames: frames.map(frame => ({ compare: null, ...frame })) }
}
