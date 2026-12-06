const toInt = ip => ip.split('.').reduce((total, part) => total * 256 + Number(part), 0)
const toIp = n => [2 ** 24, 2 ** 16, 2 ** 8, 1].map(scale => Math.floor(n / scale) % 256).join('.')

export function parseInput(text) {
  const spec = JSON.parse(text)
  if (typeof spec.ip !== 'string' || !/^(\d{1,3}\.){3}\d{1,3}$/.test(spec.ip) || spec.ip.split('.').some(p => Number(p) > 255)) {
    throw new Error('Enter ip as a dotted IPv4 address.')
  }
  if (!Number.isInteger(spec.n) || spec.n < 1 || spec.n > 1000) throw new Error('n is an integer from 1 to 1000.')
  if (toInt(spec.ip) + spec.n > 2 ** 32) throw new Error('The range runs past 255.255.255.255.')
  return spec
}

export function buildTrace(spec) {
  let start = toInt(spec.ip), remaining = spec.n
  const blocks = []
  const first = start
  const spans = []
  const frames = [{ phase: 'start', activeLine: L('let start = ip.split'), pythonLine: 2, start: toIp(start), remaining, blocks: [], first, count: spec.n, cursor: start, spans: [], why: `We do this step and repeat it until every address in the range is covered. Each time we take the largest aligned block that starts at the current address. We begin at ${spec.ip} with ${remaining} addresses to cover.`, message: `Cover ${remaining} addresses from ${spec.ip} with the fewest aligned blocks.` }]
  while (remaining > 0) {
    // The largest block that starts here, is aligned to its own size, and fits in the remaining addresses.
    let size = 1
    while (size * 2 <= remaining && start % (size * 2) === 0) size *= 2
    const prefix = 32 - Math.log2(size)
    blocks.push(`${toIp(start)}/${prefix}`)
    const before = remaining
    spans.push({ offset: start - first, size, prefix, label: blocks.at(-1) })
    start += size
    remaining -= size
    frames.push({ phase: 'block', activeLine: L('result.push('), pythonLine: 8, start: toIp(start), remaining, blocks: [...blocks], first, count: spec.n, cursor: start, spans: spans.map(span => ({ ...span })), blockSize: size, prefix,
      compare: { left: { label: 'Next doubled size', value: size * 2 }, right: { label: 'Addresses left before this block', value: before }, op: size * 2 > before ? '>' : '<=', verdict: size * 2 > before ? 'Doubling would run past the range, so the block stops at this size.' : 'Doubling would fit, so the block stopped only because the start is not aligned to it.' },
      why: `The block ${blocks.at(-1)} is the largest that starts at this address. It covers ${size} address${size === 1 ? '' : 'es'}, and a block of that size must start on a multiple of ${size}. ${remaining} address${remaining === 1 ? '' : 'es'} remain, so we continue from the next address.`,
      message: `${blocks.at(-1)} covers ${size} address(es) and is aligned.` })
  }
  frames.push({ phase: 'done', activeLine: L('return result'), pythonLine: 11, start: null, remaining: 0, blocks: [...blocks], first, count: spec.n, cursor: start, spans: spans.map(span => ({ ...span })), why: `The loop stops here because no addresses remain: the while condition n > 0 fails. Each block was the largest possible at its start, so ${blocks.length} block${blocks.length === 1 ? '' : 's'} is the fewest.`, message: `${blocks.length} block(s) cover the range.` })
  return { input: spec, result: blocks, frames }
}

export { toInt, toIp }

export const code = `function ipToCIDR(ip, n) {
  let start = ip.split('.').reduce((total, part) => total * 256 + Number(part), 0)
  const result = []
  while (n > 0) {
    let size = 1
    while (size * 2 <= n && start % (size * 2) === 0) size *= 2
    const dotted = [2 ** 24, 2 ** 16, 2 ** 8, 1].map(scale => Math.floor(start / scale) % 256).join('.')
    result.push(\`\${dotted}/\${32 - Math.log2(size)}\`)
    start += size
    n -= size
  }
  return result
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def ip_to_cidr(ip, n):
    start = sum(int(part) << (8 * (3 - i)) for i, part in enumerate(ip.split('.')))
    result = []
    while n > 0:
        size = 1
        while size * 2 <= n and start % (size * 2) == 0:
            size *= 2
        result.append(f'{start >> 24}.{(start >> 16) & 255}.{(start >> 8) & 255}.{start & 255}/{32 - size.bit_length() + 1}')
        start += size
        n -= size
    return result`
