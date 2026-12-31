import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navigation } from '../data/lessons.js'
import javaIcon from "../assets/images/java-icon.png"

export default function Sidebar({ onNavigate }) {
  const [open, setOpen] = useState(() => Object.fromEntries(navigation.map((section) => [section.title, true])))

  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand" onClick={onNavigate}>
        <img src={javaIcon} alt="Java" className="logo-image" />

        <span><strong>Java</strong><small>Study Notebook</small></span>
      </NavLink>
      <nav aria-label="Course content">
        {navigation.map((section) => (
          <section className="nav-section" key={section.title}>
            <button
              className="section-toggle"
              type="button"
              aria-expanded={Boolean(open[section.title])}
              onClick={() => setOpen((current) => ({ ...current, [section.title]: !current[section.title] }))}
            >
              <span>{section.title}</span><span className="chevron">{open[section.title] ? '−' : '+'}</span>
            </button>
            {open[section.title] && (
              <div className="nav-children">
                {section.children.map((item) => (
                  <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={onNavigate}>
                    {item.title}
                  </NavLink>
                ))}
              </div>
            )}
          </section>
        ))}
      </nav>
      <div className="sidebar-footer">Learn at your own pace</div>
    </aside>
  )
}
