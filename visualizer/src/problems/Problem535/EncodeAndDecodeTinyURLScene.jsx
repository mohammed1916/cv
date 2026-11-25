// Two side-by-side hash-map tables (long URL to code, code to long URL) with the counter, and the current
// encode/decode path spelled out: long URL, code, tiny URL, and the decoded URL.
export default function EncodeAndDecodeTinyURLScene({ step }) {
  if (!step) return null
  const longToCode = step.urlToCode
  const codeToLong = step.codeToUrl
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        <MapTable title="urlToCode (long → code)" rows={longToCode} highlightKey={step.url} />
        <MapTable title="codeToUrl (code → long)" rows={codeToLong.map(([code, url]) => [code, url])} highlightKey={step.code} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
        <Tile label="Counter (next code)" value={step.counter} />
        <Tile label="Code in use" value={step.code ?? '—'} />
        <Tile label="Reused existing code" value={step.url ? (step.reused ? 'yes' : 'no') : '—'} />
      </div>
      <Path label="Long URL" value={step.url} />
      <Path label="Tiny URL" value={step.tinyUrl} />
      <Path label="Decoded URL" value={step.decoded} />
      <div style={{ fontSize: 12, opacity: 0.85 }}>{step.message}</div>
    </div>
  )
}

function MapTable({ title, rows, highlightKey }) {
  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: 6, padding: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{title}</div>
      {rows.length === 0 && <div style={{ fontSize: 12, opacity: 0.7 }}>Empty</div>}
      {rows.map(([key, value]) => {
        const active = key === highlightKey
        return (
          <div key={`${key}`} style={{ display: 'flex', gap: 8, fontFamily: 'monospace', fontSize: 12, padding: '3px 6px', borderRadius: 4,
            background: active ? '#fef3c7' : 'transparent', wordBreak: 'break-all' }}>
            <span style={{ minWidth: 28 }}>{String(key)}</span>
            <span>{String(value)}</span>
          </div>
        )
      })}
    </div>
  )
}

function Path({ label, value }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontSize: 13, wordBreak: 'break-all' }}>
      <span style={{ minWidth: 110, fontWeight: 600 }}>{label}</span>
      <span style={{ fontFamily: 'monospace' }}>{value ?? '—'}</span>
    </div>
  )
}

function Tile({ label, value }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1', textAlign: 'center' }}>
      <div style={{ fontSize: 11, opacity: 0.75 }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 700, fontFamily: 'monospace' }}>{String(value)}</div>
    </div>
  )
}
