import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Home from './pages/Home.jsx'
import Lesson from './pages/Lesson.jsx'


export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <button className="mobile-menu" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen}>
        {menuOpen ? 'Close menu' : 'Open menu'}
      </button>
      <Sidebar onNavigate={() => setMenuOpen(false)} />
      {menuOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Lesson />} />
        </Routes>
        <footer className="page-footer">Made to follow your Java learning journey.</footer>
      </main>
    </div>
  )
}
