import type { ReactNode } from 'react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiMap, FiClock, FiDollarSign, FiGrid, FiColumns, FiGlobe, FiMessageCircle, FiInfo } from 'react-icons/fi'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Chatbot } from '../chat/Chatbot'
import './MainLayout.css'

type MainLayoutProps = {
  children: ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-logo">Student Living Intelligence</div>
        <div className="app-header-right">
          <span className="app-badge">UK ↔ Qatar</span>
        </div>
      </header>
      <div className="app-body">
        <aside className="app-sidebar">
          <nav className="nav">
            <NavLink to="/" end className="nav-item">
              <FiMap />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/commute" className="nav-item">
              <FiClock />
              <span>Commute Calculator</span>
            </NavLink>
            <NavLink to="/budget" className="nav-item">
              <FiDollarSign />
              <span>Budget Planner</span>
            </NavLink>
            <NavLink to="/areas" className="nav-item">
              <FiGrid />
              <span>Area Explorer</span>
            </NavLink>
            <NavLink to="/compare" className="nav-item">
              <FiColumns />
              <span>Area Comparison</span>
            </NavLink>
            <NavLink to="/insights" className="nav-item">
              <FiGlobe />
              <span>Student Insights</span>
            </NavLink>
            <NavLink to="/about-data" className="nav-item">
              <FiInfo />
              <span>Data Transparency</span>
            </NavLink>
          </nav>
        </aside>
        <main className="app-main">
          {children}
        </main>
      </div>
      <button className="chat-fab" aria-label="Ask a Student Advisor" onClick={() => setChatOpen(true)}>
        <FiMessageCircle />
      </button>
      <Chatbot open={chatOpen} onClose={() => setChatOpen(false)} />
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </div>
  )
}


