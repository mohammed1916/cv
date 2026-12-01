export function parseInput(text) {
  const s = JSON.parse(text)
  if (typeof s !== 'string' || s.length < 1 || s.length > 12 || !/^[a-zA-Z0-9]+$/.test(s)) throw new Error('Enter a JSON string of 1-12 letters/digits, e.g. "a1b2".')
  if ((s.match(/[a-zA-Z]/g) || []).length > 8) throw new Error('For visualization, use at most 8 letters (at most 256 permutations).')
  return s
}
export function buildTrace(s) {
  const result = []
  const frames = [{ phase: 'start', pythonLine: 12, activeLine: 3, index: 0, path: '', count: 0, why: 'We do this step and repeat it until every character is fixed. Starting from an empty prefix, each letter splits the search into two branches and each digit continues with one branch.', compare: null, message: 'Start a depth-first search with an empty prefix. Each letter doubles the number of outputs; digits do not.' }]
  const dfs = (i, path) => {
    if (i === s.length) {
      result.push(path)
      frames.push({ phase: 'emit', pythonLine: 5, activeLine: 5, index: i, path, count: result.length, why: `The index ${i} has reached the length ${s.length}, so every character is fixed. This prefix is a finished answer and is recorded before the search returns.`, compare: { left: { label: 'Index', value: i }, right: { label: 'Length', value: s.length }, op: '=', verdict: 'Equal, so the prefix is complete.' }, message: `All ${s.length} characters are fixed, so "${path}" is a complete permutation.` })
      return
    }
    const ch = s[i]
    if (/[a-zA-Z]/.test(ch)) {
      frames.push({ phase: 'branch', pythonLine: 8, activeLine: 9, index: i, path, count: result.length, why: `"${ch}" is a letter, so it has two forms. We follow the lowercase branch first and explore everything below it before coming back.`, compare: null, message: `"${ch}" is a letter: try lowercase first, then uppercase.` })
      dfs(i + 1, path + ch.toLowerCase())
      frames.push({ phase: 'branch', pythonLine: 9, activeLine: 10, index: i, path, count: result.length, why: `The lowercase branch for "${ch}" has finished, so the search backtracks to index ${i}. Now the uppercase "${ch.toUpperCase()}" branch is tried with the same prefix.`, compare: null, message: `Back at index ${i}: now try the uppercase "${ch.toUpperCase()}".` })
      dfs(i + 1, path + ch.toUpperCase())
    } else {
      frames.push({ phase: 'digit', pythonLine: 11, activeLine: 12, index: i, path, count: result.length, why: `"${ch}" is a digit, so it has no case to change. There is only one choice, and the prefix grows without splitting.`, compare: null, message: `"${ch}" is a digit and has only one form; append it unchanged.` })
      dfs(i + 1, path + ch)
    }
  }
  dfs(0, '')
  frames.push({ phase: 'done', pythonLine: 13, activeLine: 16, index: s.length, path: '', count: result.length, why: `The search stops here because every branch has returned to the start. The ${result.length} collected strings are the full answer.`, compare: null, message: `Done: ${result.length} permutations.` })
  return { input: s, result, frames }
}
export const code = `function letterCasePermutation(s) {
  const result = []
  function dfs(i, path) {
    if (i === s.length) {
      result.push(path)
      return
    }
    if (/[a-zA-Z]/.test(s[i])) {
      dfs(i + 1, path + s[i].toLowerCase())
      dfs(i + 1, path + s[i].toUpperCase())
    } else {
      dfs(i + 1, path + s[i])
    }
  }
  dfs(0, '')
  return result
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def letter_case_permutation(s):
    res = []
    def dfs(i, path):
        if i == len(s):
            res.append(path)
            return
        if s[i].isalpha():
            dfs(i + 1, path + s[i].lower())
            dfs(i + 1, path + s[i].upper())
        else:
            dfs(i + 1, path + s[i])
    dfs(0, "")
    return res
`
