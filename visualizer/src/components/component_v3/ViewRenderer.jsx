// Draws one component_v3 view: normalizes the loose data, then renders the shared component_v2 view with it.
// A view that cannot be drawn shows why, in words, so the reason is part of the visual content.
import { createElement } from 'react'
import * as Shared from '../component_v2/adopted/index.js'
import { normalizeView } from './normalize.js'

export default function ViewRenderer({ component, title, props }) {
  const result = normalizeView(component, props ?? {})
  const heading = title || result.name || String(component)
  if (!result.ok) {
    return (
      <section className="view-v3 is-error" aria-label={heading} data-view={result.name}>
        <h4>{heading}</h4>
        <p role="alert" className="view-v3__error">{result.errors.join(' ')}</p>
      </section>
    )
  }
  const Component = Shared[result.name]
  // `caption` is text the view adds for readers (e.g. overlay rays, which are only lines in the SVG).
  const { caption, ...componentProps } = result.props
  return (
    <section className="view-v3" aria-label={heading} data-view={result.name}>
      {title ? <h4>{title}</h4> : null}
      {caption ? <p className="view-v3__caption">{caption}</p> : null}
      {result.warnings.length > 0 && (
        <ul className="view-v3__notes" role="note">
          {result.warnings.map((warning, index) => <li key={index}>{warning}</li>)}
        </ul>
      )}
      {createElement(Component, componentProps)}
    </section>
  )
}
