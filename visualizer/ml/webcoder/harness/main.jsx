// Mounts one visualizer module (?module=/path/index.jsx) inside the providers and styles the app gives a
// problem page, and reports what happened in window.__harness for render.py.
import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '/src/index.css'
import '/src/components/shared/VisualizerChrome.css'
import '/src/components/shared/ui-primitives.css'
import '/src/App.css'
import { VisualizationProvider } from '/src/context/VisualizationContext'
import { ChatProvider } from '/src/context/ChatContext'
import { ThemeProvider } from '/src/context/ThemeContext'
import { ZoomProvider } from '/src/context/ZoomContext'
import { ProblemNotesProvider } from '/src/components/ProblemNotes'

const state = (window.__harness = { status: 'loading', errors: [] })
window.addEventListener('error', event => state.errors.push(`error: ${event.message}`))
window.addEventListener('unhandledrejection', event => state.errors.push(`rejection: ${event.reason?.stack ?? event.reason}`))

class Boundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    state.status = 'render-error'
    state.errors.push(`render: ${error?.stack ?? error}`)
  }

  render() {
    return this.state.error ? <pre id="harness-error">{String(this.state.error?.message ?? this.state.error)}</pre> : this.props.children
  }
}

const params = new URLSearchParams(window.location.search)
const problem = { id: 'generated', number: 'gen', title: params.get('title') ?? 'Generated visualizer', difficulty: 'Medium', slug: 'generated', tags: [] }

import(/* @vite-ignore */ params.get('module'))
  .then(module => {
    const Visualizer = module.default
    if (typeof Visualizer !== 'function' && typeof Visualizer?.$$typeof !== 'symbol') throw new Error('The module has no default-exported React component.')
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <VisualizationProvider>
          <ChatProvider>
            <ThemeProvider>
              <ZoomProvider>
                <ProblemNotesProvider problem={problem}>
                  <div className="problem-content" data-visualizer-root>
                    <Boundary><Visualizer problem={problem} /></Boundary>
                  </div>
                </ProblemNotesProvider>
              </ZoomProvider>
            </ThemeProvider>
          </ChatProvider>
        </VisualizationProvider>
      </StrictMode>,
    )
    setTimeout(() => { if (state.status === 'loading') state.status = 'mounted' }, 0)
  })
  .catch(error => {
    state.status = 'import-failed'
    state.errors.push(`import: ${error?.stack ?? error}`)
  })
