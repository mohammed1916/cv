const LIMIT = 3

export function parseInput(text) {
  const spec = JSON.parse(text)
  if (!Array.isArray(spec.sentences) || !Array.isArray(spec.times) || spec.sentences.length !== spec.times.length) throw new Error('Give sentences and times of the same length.')
  if (spec.sentences.length < 1 || spec.sentences.length > 10) throw new Error('Use 1 to 10 sentences.')
  if (spec.sentences.some(s => typeof s !== 'string' || !/^[a-z ]+$/.test(s))) throw new Error('Sentences use lowercase letters and spaces only.')
  if (spec.times.some(t => !Number.isInteger(t) || t < 1 || t > 100)) throw new Error('Times are integers from 1 to 100.')
  if (typeof spec.typed !== 'string' || spec.typed.length > 40 || !/^[a-z #]*$/.test(spec.typed)) throw new Error('Typed text uses lowercase letters, spaces and # (at most 40 characters).')
  return spec
}

// Hottest first; equal counts fall back to plain ASCII order.
const hotter = ([a, countA], [b, countB]) => countB - countA || (a < b ? -1 : a > b ? 1 : 0)

export function buildTrace(spec) {
  const counts = new Map(spec.sentences.map((s, i) => [s, spec.times[i]]))
  const suggest = prefix => [...counts].filter(([s]) => s.startsWith(prefix)).sort(hotter).slice(0, LIMIT)
  const frames = [{ phase: 'start', pythonLine: P('counts = dict(zip'), activeLine: L('const counts = new Map'), typed: '', char: null, top: [], compare: null,
    why: `We do this step and repeat it for each typed character until the text ends. Here the history holds ${counts.size} sentences with their hotness, and nothing has been typed yet.`, message: `Store ${counts.size} sentences with their hotness. Nothing is typed yet.` }]
  const result = []
  let typed = ''
  for (const char of spec.typed) {
    if (char === '#') {
      counts.set(typed, (counts.get(typed) ?? 0) + 1)
      result.push([])
      frames.push({ phase: 'save', pythonLine: P('counts[prefix] = counts.get'), activeLine: L('counts.set(prefix'), typed, char, top: [], compare: null,
        hotness: { before: counts.get(typed) - 1, after: counts.get(typed) },
        why: `The # ends the sentence "${typed}". Its hotness goes from ${counts.get(typed) - 1} to ${counts.get(typed)}, so it ranks higher for every later prefix. The prefix then resets to empty.`, message: `"${typed}" is saved and its hotness rises by one. The next sentence starts empty.` })
      typed = ''
      continue
    }
    typed += char
    const top = suggest(typed)
    result.push(top.map(([s]) => s))
    frames.push({ phase: 'input', pythonLine: P('matches.sort('), activeLine: L('matches.sort('), typed, char, top,
      matchCount: [...counts.keys()].filter(s => s.startsWith(typed)).length,
      compare: top.length >= 2 ? { left: { label: `Hotness of "${top[0][0]}"`, value: top[0][1] }, right: { label: `Hotness of "${top[1][0]}"`, value: top[1][1] }, op: '≥', verdict: top[0][1] === top[1][1] ? 'Equal counts, so plain text order decides.' : 'The hotter sentence is listed first.' } : null,
      why: `Add "${char}" to the prefix, which is now "${typed}". ${top.length ? `${top.length} stored sentence(s) start with it, ranked by hotness and then by text, keeping at most three.` : 'No stored sentence starts with it, so there are no suggestions.'}`, message: top.length ? `Prefix "${typed}": showing ${top.length} suggestion(s), hottest first.` : `No sentence starts with "${typed}".` })
  }
  frames.push({ phase: 'done', pythonLine: P('return result'), activeLine: L('return result'), typed, char: null, top: [], compare: null,
    saveCount: spec.typed.split('#').length - 1,
    why: `The loop stops here because every typed character has been read. The ${result.length} suggestion lists are returned.`, message: 'All characters processed.' })
  return { input: spec, result, frames }
}

export const code = `function autocompleteSystem(sentences, times, typed) {
  const counts = new Map(sentences.map((s, i) => [s, times[i]]))
  let prefix = ''
  const result = []
  for (const ch of typed) {
    if (ch === '#') {
      counts.set(prefix, (counts.get(prefix) ?? 0) + 1)
      result.push([])
      prefix = ''
    } else {
      prefix += ch
      const matches = [...counts.keys()].filter(s => s.startsWith(prefix))
      matches.sort((a, b) => counts.get(b) - counts.get(a) || (a < b ? -1 : a > b ? 1 : 0))
      result.push(matches.slice(0, 3))
    }
  }
  return result
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def autocomplete_system(sentences, times, typed):
    counts = dict(zip(sentences, times))
    prefix = ''
    result = []
    for ch in typed:
        if ch == '#':
            counts[prefix] = counts.get(prefix, 0) + 1
            result.append([])
            prefix = ''
        else:
            prefix += ch
            matches = [s for s in counts if s.startswith(prefix)]
            matches.sort(key=lambda s: (-counts[s], s))
            result.append(matches[:3])
    return result`
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
