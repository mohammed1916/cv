export function parseInput(text) {
  const d = JSON.parse(text)
  if (!d || typeof d.s !== 'string' || !Array.isArray(d.indices) || !Array.isArray(d.sources) || !Array.isArray(d.targets)) throw new Error('Enter JSON like {"s":"abcd","indices":[0],"sources":["a"],"targets":["eee"]}.')
  const k = d.indices.length
  if (!/^[a-z]{1,60}$/.test(d.s)) throw new Error('s must be 1-60 lowercase letters (visualization cap).')
  if (k < 1 || k > 15 || d.sources.length !== k || d.targets.length !== k) throw new Error('Give 1-15 operations with equal-length indices, sources and targets.')
  if (d.indices.some(i => !Number.isInteger(i) || i < 0 || i >= d.s.length)) throw new Error('Every index must be an integer inside s.')
  if (d.sources.some(x => typeof x !== 'string' || !/^[a-z]{1,10}$/.test(x)) || d.targets.some(x => typeof x !== 'string' || !/^[a-z]{1,10}$/.test(x))) throw new Error('Sources and targets must be 1-10 lowercase letters.')
  const order = d.indices.map((v, i) => i).sort((a, b) => d.indices[a] - d.indices[b])
  for (let j = 0; j + 1 < k; j++) {
    const a = order[j], b = order[j + 1]
    if (d.indices[a] + d.sources[a].length > d.indices[b]) throw new Error('Replacements must not overlap: each index plus source length must not reach the next index.')
  }
  return { s: d.s, indices: [...d.indices], sources: [...d.sources], targets: [...d.targets] }
}
export function buildTrace({ s, indices, sources, targets }) {
  const ops = indices.map((index, id) => ({ id, index, source: sources[id], target: targets[id] })).sort((a, b) => b.index - a.index)
  let cur = s
  const frames = [{ phase: 'start', cur, op: -1, pythonLine: 2, activeLine: 3, why: 'Operations must run from the largest index down, because an edit only changes text at or after its own index, so earlier positions stay valid.', message: `Process ${ops.length} operation(s) from the largest index down; edits to the right never shift positions on the left.` }]
  ops.forEach(op => {
    const match = cur.startsWith(op.source, op.index)
    if (match) {
      const before = cur
      cur = cur.slice(0, op.index) + op.target + cur.slice(op.index + op.source.length)
      frames.push({ phase: 'replace', cur, before, op, match, pythonLine: 5, activeLine: 6, why: `The source must match the text at index ${op.index} before the edit, so compare them directly.`, compare: { left: { label: `text at ${op.index}`, value: before.substr(op.index, op.source.length) }, right: { label: 'source', value: op.source }, op: '===', verdict: 'Match: replace it' }, message: `At index ${op.index} the text really is "${op.source}": replace it with "${op.target}" giving "${cur}".` })
    } else {
      frames.push({ phase: 'skip', cur, before: cur, op, match, pythonLine: 4, activeLine: 7, why: `The if check fails here, so this operation is skipped and the string stays as it is.`, compare: { left: { label: `text at ${op.index}`, value: cur.substr(op.index, op.source.length) }, right: { label: 'source', value: op.source }, op: '!==', verdict: 'No match: skip it' }, message: `At index ${op.index} the text is "${cur.substr(op.index, op.source.length)}", not "${op.source}": skip this operation.` })
    }
  })
  frames.push({ phase: 'done', cur, op: -1, pythonLine: 6, activeLine: 8, why: 'The loop stops here because every operation has been tried, so the string is final.', message: `Final string: "${cur}".` })
  return { input: { s, indices, sources, targets }, ops, result: cur, frames }
}
export const code = `function findReplaceString(s, indices, sources, targets)
  pair each index with its source and target
  sort the operations by index, largest index first
  for each operation (index i, source, target)
    if s has source starting at position i then
      replace that piece of s with target
    otherwise leave s unchanged
  return s`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def find_replace_string(s, indices, sources, targets):
    ops = sorted(zip(indices, sources, targets), reverse=True)
    for i, src, tgt in ops:
        if s.startswith(src, i):
            s = s[:i] + tgt + s[i + len(src):]
    return s
`
