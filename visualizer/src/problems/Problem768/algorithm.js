export function parseInput(text) {
  const arr = JSON.parse(text)
  if (!Array.isArray(arr) || arr.length < 1 || arr.length > 200 || arr.some(x => !Number.isInteger(x) || x < 0 || x > 100000000)) throw new Error('Enter a JSON array of 1-200 integers between 0 and 100,000,000 (visualization cap: 200 elements).')
  return arr
}
export function buildTrace(arr) {
  const stack = []
  const frames = [{ phase: 'start', activeLine: L('stack = empty list'), pythonLine: 2, index: -1, stack: [], why: 'We read the array left to right and repeat: start a new chunk or merge chunks, until the array ends. The stack is empty, so no chunk exists yet and the answer is zero. Each stack entry will be the maximum of one chunk.', message: 'Each stack entry is the maximum of one chunk. Chunks must be sortable independently.' }]
  arr.forEach((x, index) => {
    if (!stack.length || x >= stack[stack.length - 1]) {
      stack.push(x)
      frames.push({ phase: 'push', activeLine: L('push x onto stack'), pythonLine: 5, index, stack: [...stack], why: stack.length > 1 ? `${x} is not smaller than the top chunk maximum ${stack[stack.length - 2]}, so it cannot join that chunk. It starts a new chunk with maximum ${x}.` : `The stack is empty, so ${x} starts the first chunk with maximum ${x}.`, compare: stack.length > 1 ? { left: { label: 'Value', value: x }, right: { label: 'Top chunk max', value: stack[stack.length - 2] }, op: '>=', verdict: 'It is at least the top, so it starts a new chunk.' } : null, message: `${x} is at least the last chunk maximum${stack.length > 1 ? ` (${stack[stack.length - 2]})` : ''}, so it starts a new chunk.` })
    } else {
      const top = stack.pop()
      frames.push({ phase: 'merge', activeLine: L('top = pop'), pythonLine: 7, index, stack: [...stack], held: top, why: `${x} is smaller than the top chunk maximum ${top}, so that chunk cannot stand alone. Pop ${top} and hold it: the merged chunk will carry ${top} as its maximum.`, compare: { left: { label: 'Value', value: x }, right: { label: 'Top chunk max', value: top }, op: '<', verdict: 'It is smaller, so the chunks must merge.' }, message: `${x} is smaller than chunk maximum ${top}, so it must join that chunk. Hold ${top} as the merged chunk's maximum.` })
      while (stack.length && stack[stack.length - 1] > x) {
        const dropped = stack.pop()
        frames.push({ phase: 'merge', activeLine: L('pop the stack'), pythonLine: 9, index, stack: [...stack], held: top, why: `The merge loop repeats while the stack top is greater than ${x}. Chunk maximum ${dropped} is greater, so that earlier chunk must merge too, and it is popped.`, compare: { left: { label: 'Chunk max', value: dropped }, right: { label: 'Value', value: x }, op: '>', verdict: 'It is greater, so this chunk merges in.' }, message: `Earlier chunk maximum ${dropped} is also greater than ${x}, so that chunk merges in too.` })
      }
      stack.push(top)
      frames.push({ phase: 'merge', activeLine: L('push top back'), pythonLine: 10, index, stack: [...stack], why: `The loop stops here because the stack is empty or its top is no longer greater than ${x}. The merged chunk, with maximum ${top}, is pushed back as one entry.`, message: `Push the held maximum ${top} back as the single merged chunk.` })
    }
  })
  frames.push({ phase: 'done', activeLine: L('return the size'), pythonLine: 11, index: arr.length - 1, stack: [...stack], why: `The loop stops here because every value has been read. The stack holds ${stack.length} chunk maxima, and each one is a chunk that can be sorted on its own.`, message: `The stack has ${stack.length} chunk maxima, so the answer is ${stack.length}.` })
  return { input: [...arr], result: stack.length, frames }
}
export const code = `function maxChunksToSorted(arr):
  stack = empty list of chunk maxima
  for each x in arr:
    if the stack is empty or x is at least the top of stack then
      push x onto stack
    else
      top = pop the top of stack
      while the stack is not empty and its top is greater than x:
        pop the stack
      push top back onto stack
  return the size of stack`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def max_chunks_to_sorted(arr):
    stack = []
    for x in arr:
        if not stack or x >= stack[-1]:
            stack.append(x)
        else:
            top = stack.pop()
            while stack and stack[-1] > x:
                stack.pop()
            stack.append(top)
    return len(stack)`
