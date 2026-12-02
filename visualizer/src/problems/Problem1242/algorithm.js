const URL_RE = /^https?:\/\/[a-z]+(\.[a-z]+)+(\/[a-z]*)*$/
const host = url => url.split('/')[2]
const hostname = host

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input.start !== 'string' || !URL_RE.test(input.start)) throw new Error('start is a http or https url with a lowercase host.')
  if (!input.links || typeof input.links !== 'object' || Array.isArray(input.links)) throw new Error('links maps each url to a list of urls.')
  for (const [page, next] of Object.entries(input.links)) {
    if (!URL_RE.test(page) || !Array.isArray(next) || next.some(u => typeof u !== 'string' || !URL_RE.test(u))) throw new Error('Each links entry is a url mapped to a list of urls.')
  }
  return input
}

export function buildTrace({ start, links }) {
  const h = host(start)
  const seen = new Set([start])
  const queue = [start]
  const order = []
  const frames = [{ phase: 'start', pythonLine: PL('visited = {start}'), activeLine: L('const seen = new Set'), state: [`host ${h}`], message: `Crawl only ${h}.`,
    why: 'Only pages on the start host are crawled, so the host is fixed once and every link is checked against it.', compare: null }]
  while (queue.length) {
    const page = queue.shift()
    order.push(page)
    frames.push({ phase: 'visit', pythonLine: PL('order.append(page)'), activeLine: L('const page = queue.shift()'), state: [...order], message: `Visit ${page}.`,
      why: `${page} is the oldest queued page, so breadth-first order visits it next and records it in the result.`, compare: null })
    for (const nxt of links[page] || []) {
      const linkHost = host(nxt)
      if (linkHost === h && !seen.has(nxt)) {
        seen.add(nxt)
        queue.push(nxt)
        frames.push({ phase: 'queue', pythonLine: PL('queue.append(nxt)'), activeLine: L('if (hostname(nxt) === h'), state: [...order, `queued ${nxt}`], message: `${nxt} is on this host and new, so queue it.`,
          why: `${nxt} is on the crawl host and has not been seen, so it is marked seen now and queued, so no later link can queue it again.`,
          compare: { left: { label: 'Link host', value: linkHost }, right: { label: 'Crawl host', value: h }, op: '=', verdict: 'Same host and not seen yet, so queue it.' } })
      } else {
        frames.push({ phase: 'skip', pythonLine: PL('if nxt.split'), activeLine: L('if (hostname(nxt) === h'), state: [...order], message: `${nxt} is skipped: other host or already seen.`,
          why: linkHost === h ? `${nxt} is on the crawl host but was already seen, so queuing it again would repeat a page.` : `${nxt} is on another host, which this crawl never fetches.`,
          compare: { left: { label: 'Link host', value: linkHost }, right: { label: 'Crawl host', value: h }, op: '=', verdict: linkHost === h ? 'Same host but already seen, so skip.' : 'Different host, so skip.' } })
      }
    }
  }
  frames.push({ phase: 'done', pythonLine: PL('return order'), activeLine: L('return order'), state: [...order], message: `${order.length} pages were visited.`,
    why: 'The queue is empty, so every reachable page on this host has been visited once, and the visit order is the answer.',
    compare: { left: { label: 'Pages visited', value: order.length }, right: { label: 'Pages seen', value: seen.size }, op: '=', verdict: 'Every seen page was visited.' } })
  return { input: { start, links }, result: order, frames }
}

export const code = `function crawl(startUrl, htmlParser) {
  const h = hostname(startUrl)
  const seen = new Set([startUrl])
  const queue = [startUrl]
  const order = []
  while (queue.length > 0) {
    const page = queue.shift()
    order.push(page)
    for (const nxt of htmlParser.getUrls(page)) {
      if (hostname(nxt) === h && !seen.has(nxt)) {
        seen.add(nxt)
        queue.push(nxt)
      }
    }
  }
  return order
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import deque

def crawl(start, links):
    host = start.split("/")[2]
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        page = queue.popleft()
        order.append(page)
        for nxt in links.get(page, []):
            if nxt.split("/")[2] == host and nxt not in visited:
                visited.add(nxt)
                queue.append(nxt)
    return order
`
const PL = s => python.split('\n').findIndex(l => l.includes(s)) + 1
