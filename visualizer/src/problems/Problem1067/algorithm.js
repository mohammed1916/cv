export const code = `function countDigit(d, low, high) {
  const countUpTo = n => {
    let total = 0
    for (let p = 1; p <= n; p *= 10) {
      const highPart = Math.floor(n / (10 * p))
      const cur = Math.floor(n / p) % 10
      const lowPart = n % p
      if (d === 0) {
        if (highPart >= 1) total += (highPart - 1) * p + (cur > 0 ? p : lowPart + 1)
      } else {
        total += highPart * p
        if (cur > d) total += p
        else if (cur === d) total += lowPart + 1
      }
    }
    return total
  }
  return countUpTo(high) - countUpTo(low - 1)
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def count_digit(d, low, high):
    def count_upto(n):
        total = 0
        p = 1
        while p <= n:
            high_part = n // (10 * p)
            cur = (n // p) % 10
            low_part = n % p
            if d == 0:
                if high_part >= 1:
                    total += (high_part - 1) * p + (p if cur > 0 else low_part + 1)
            else:
                total += high_part * p
                if cur > d:
                    total += p
                elif cur == d:
                    total += low_part + 1
            p *= 10
        return total

    return count_upto(high) - count_upto(low - 1)


if __name__ == "__main__":
    print(count_digit(1, 1, 13))
`

const PY_LINES = python.split('\n')
const L = text => {
  const index = code.findIndex(item => item.text.includes(text))
  if (index < 0) throw new Error(`Missing code line: ${text}`)
  return index + 1
}
const P = text => {
  const index = PY_LINES.findIndex(item => item.includes(text))
  if (index < 0) throw new Error(`Missing python line: ${text}`)
  return index + 1
}

const MAX_BOUND = 99999

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with d, low and high.')
  const { d, low, high } = input
  if (!Number.isInteger(d) || d < 0 || d > 9) throw new Error('d is a digit from 0 to 9.')
  if (!Number.isInteger(low) || !Number.isInteger(high) || low < 1 || high > MAX_BOUND || low > high) {
    throw new Error(`Use integers with 1 <= low <= high <= ${MAX_BOUND}.`)
  }
  return { d, low, high }
}

// Occurrences of digit d in 1..n, with the place-by-place rows used by the visualization.
function countWithRows(n, d, frames, add, bound) {
  let total = 0
  const rows = []
  let p = 1
  while (p <= n) {
    const high = Math.floor(n / (10 * p))
    const cur = Math.floor(n / p) % 10
    const low = n % p
    let added = 0
    if (d === 0) {
      if (high >= 1) added = (high - 1) * p + (cur > 0 ? p : low + 1)
    } else {
      added = high * p
      if (cur > d) added += p
      else if (cur === d) added += low + 1
    }
    total += added
    rows.push({ p, high, cur, low, added })
    add('place', d === 0 ? 'if (highPart >= 1)' : 'total += highPart * p', d === 0 ? 'if high_part >= 1' : 'total += high_part * p',
      `Place ${p}: prefix ${high}, digit ${cur}, suffix ${low} adds ${added} occurrence${added === 1 ? '' : 's'} of ${d} for ${bound}.`,
      { bound, n, rows: rows.map(r => ({ ...r })), total, p, high, cur, low, why: `At place ${p}, the prefix is ${high} and the digit is ${cur}. Compared with ${d}, this place adds ${added} occurrence${added === 1 ? '' : 's'}; the loop moves to the next place next.`, compare: { left: { label: 'Digit here', value: cur }, right: { label: 'Target digit', value: d }, op: cur > d ? '>' : cur === d ? '=' : '<', verdict: cur > d ? 'A larger digit means the whole block counts once.' : cur === d ? 'An equal digit means the suffix counts too.' : 'A smaller digit adds nothing from this block.' } })
    p *= 10
  }
  return total
}

export function buildTrace({ d, low, high }) {
  const frames = []
  const add = (phase, line, py, message, extra) => frames.push({
    phase, activeLine: L(line), pythonLine: P(py), message,
    d, low, high, bound: null, n: null, rows: [], total: 0, p: -1, upper: null, lower: null, result: null, ...extra,
  })
  add('start', 'return countUpTo(high) - countUpTo(low - 1)', 'return count_upto(high) - count_upto(low - 1)', `Count digit ${d} in every number from ${low} to ${high}.`, { why: 'We count the digit up to high, then up to low - 1, repeating one place at a time until the bound is used up. Subtracting the two counts gives the range.' })
  const upper = countWithRows(high, d, frames, add, `high = ${high}`)
  add('upper', 'return total', 'return count_upto(high)', `count(${high}, ${d}) = ${upper}.`, { bound: 'high', n: high, upper, total: upper, rows: [], why: 'The place loop stops here, because no digits of high remain. The count up to high is complete.' })
  const lower = countWithRows(low - 1, d, frames, add, `low - 1 = ${low - 1}`)
  add('lower', 'return countUpTo(high) - countUpTo(low - 1)', 'return count_upto(high) - count_upto(low - 1)', `count(${low - 1}, ${d}) = ${lower}.`, { bound: 'low-1', n: low - 1, upper, lower, total: lower, rows: [], why: 'The place loop stops here as well. The count up to low - 1 is complete, so it can be removed from the upper count.' })
  const result = upper - lower
  add('done', 'return countUpTo(high) - countUpTo(low - 1)', 'return count_upto(high) - count_upto(low - 1)', `${upper} - ${lower} = ${result} occurrences of ${d}.`, { upper, lower, result, compare: { left: { label: 'Up to high', value: upper }, right: { label: 'Up to low - 1', value: lower }, op: '>=', verdict: 'The upper count is never smaller, so the difference is the count in the range.' }, why: 'Subtracting the count below low leaves only the numbers from low to high.' })
  return { input: { d, low, high }, result, frames }
}
