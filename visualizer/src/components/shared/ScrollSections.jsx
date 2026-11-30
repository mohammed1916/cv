import { useState } from 'react';
import './ScrollSections.css';

// Vertical scroll layout for Interactive Lab. Sections sit in rows (a row shows its sections side by side on
// desktop, one above the other on phones). Each section has a chevron: collapsing it leaves a blurred, non-interactive
// preview of its content at the top of the section, and expanding it brings the full content back.
export function ScrollSections({ rows }) {
  const [collapsed, setCollapsed] = useState({});
  const toggle = id => setCollapsed(current => ({ ...current, [id]: !current[id] }));

  return (
    <div className="scroll-sections" aria-label="Scrolling workspace">
      {rows.map((row, rowIndex) => (
        <div className="scroll-sections__row" key={rowIndex}>
          {row.map(section => {
            const isCollapsed = !!collapsed[section.id];
            return (
              <section key={section.id} className={`scroll-sections__section${isCollapsed ? ' is-collapsed' : ''}${section.id === 'visual' ? ' is-visual' : ''}`}
                aria-label={section.title}>
                <header className="scroll-sections__header">
                  <span className="scroll-sections__title">{section.title}</span>
                </header>
                <div className="scroll-sections__body" inert={isCollapsed}>
                  {section.content}
                </div>
                {/* Sits in the middle of the pane's lower edge: up covers the pane, down uncovers it. */}
                <button type="button" className="scroll-sections__cover" aria-expanded={!isCollapsed}
                  aria-label={`${isCollapsed ? 'Uncover' : 'Cover'} ${section.title}`}
                  title={`${isCollapsed ? 'Uncover' : 'Cover'} ${section.title}`}
                  onClick={() => toggle(section.id)}>
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={isCollapsed ? 'M4 6l4 4 4-4' : 'M4 10l4-4 4 4'} />
                  </svg>
                </button>
              </section>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// Three-way layout choice. The options are passed in, so each learning mode offers the layouts it supports.
export function LayoutSwitch({ options, value, onChange }) {
  return (
    <div className="layout-switch" role="group" aria-label="Panel layout">
      {options.map(option => (
        <button key={option.value} type="button" className="layout-switch__button" aria-pressed={value === option.value}
          title={option.title} onClick={() => onChange(option.value)}>{option.label}</button>
      ))}
    </div>
  );
}
