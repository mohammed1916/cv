import { useState } from 'react';
import './JsonInputField.css';

// Fields come from the example payload's keys and value types, so no per-problem schema is needed.
function fieldsFrom(sample) {
  try {
    const parsed = JSON.parse(sample);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return Object.entries(parsed).map(([key, value]) => ({ key, type: typeof value === 'number' ? 'number' : typeof value === 'string' ? 'text' : 'json' }));
  } catch { return null; }
}

// Input box for JSON payload problems: a generated form (Form) or the raw text (Raw JSON), with live validation.
export default function JsonInputField({ id, title, helper, value, onChange, fallback, actions = null }) {
  const [copied, setCopied] = useState(false);
  const fields = fieldsFrom(fallback);
  const [mode, setMode] = useState(fields ? 'form' : 'raw');
  const looksJson = /^\s*[{[]/.test(value);
  let parsed = null;
  let error = '';
  if (looksJson) {
    try { parsed = JSON.parse(value); } catch (failure) { error = failure.message.replace(/^JSON\.parse: /, ''); }
  }
  function format() {
    try { onChange(JSON.stringify(JSON.parse(value), null, 2)); } catch { /* Invalid JSON is shown below. */ }
  }
  function copy() {
    navigator.clipboard?.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }
  function setField(key, type, text) {
    const next = { ...parsed, [key]: type === 'number' && text.trim() !== '' && !Number.isNaN(Number(text)) ? Number(text) : type === 'json' ? safeJson(text) : text };
    onChange(JSON.stringify(next));
  }
  const formReady = mode === 'form' && fields && parsed && typeof parsed === 'object' && !Array.isArray(parsed);
  return <div className="json-input" data-invalid={!!error}>
    <div className="json-input__head">
      <span className="json-input__title">{title}</span>
      <div className="json-input__tools">
        {fields && <div className="json-input__mode" role="group" aria-label="Input mode">
          <button type="button" aria-pressed={mode === 'form'} onClick={() => setMode('form')}>Form</button>
          <button type="button" aria-pressed={mode === 'raw'} onClick={() => setMode('raw')}>Raw JSON</button>
        </div>}
        {mode === 'raw' && <>
          <button type="button" onClick={format} disabled={!looksJson || !!error}>Format</button>
          <button type="button" onClick={() => onChange(fallback)}>Reset</button>
          <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
        </>}
        {actions}
      </div>
    </div>
    {formReady
      ? <div className="json-input__fields">{fields.map(field => <label key={field.key} className="json-input__field">
          <span>{field.key} <small>({field.type === 'number' ? 'number' : field.type === 'text' ? 'string' : 'JSON'})</small></span>
          {field.type === 'json'
            ? <textarea rows={2} value={JSON.stringify(parsed[field.key])} onChange={event => setField(field.key, field.type, event.target.value)} />
            : <input type={field.type === 'number' ? 'number' : 'text'} value={parsed[field.key] ?? ''} onChange={event => setField(field.key, field.type, event.target.value)} />}
        </label>)}</div>
      : <textarea id={id} aria-label={title} aria-invalid={!!error} aria-describedby={`${id}-help`}
          value={value} onChange={event => onChange(event.target.value)} rows={3} spellCheck={false} />}
    <p id={`${id}-help`} className="json-input__help">{error && mode === 'raw' ? <span role="alert">{error}</span> : helper}</p>
  </div>;
}

function safeJson(text) {
  try { return JSON.parse(text); } catch { return text; }
}
