import { useNavigate } from 'react-router-dom'
import { FiArrowRight, FiGlobe, FiMapPin } from 'react-icons/fi'
import './LandingPage.css'

const universities = [
  { id: 'ucl', name: 'University College London (UCL)', country: 'UK' },
  { id: 'kcl', name: "King's College London (KCL)", country: 'UK' },
  { id: 'qu', name: 'Qatar University', country: 'Qatar' },
]

export const LandingPage = () => {
  const navigate = useNavigate()

  const handleStart = () => {
    navigate('/dashboard')
  }

  return (
    <div className="landing">
      <div className="landing-hero">
        <div className="landing-tag">Student Living Intelligence Platform</div>
        <h1>
          Choose the <span>right area</span> to live near your campus.
        </h1>
        <p>
          Compare housing costs, commute times, safety, and lifestyle across neighbourhoods
          in the UK and Qatar – with interactive maps, smart scores, and a friendly chatbot.
        </p>
        <div className="landing-grid">
          <div className="landing-input-card">
            <h3>1. Pick your study destination</h3>
            <div className="input-row">
              <label>
                <FiGlobe />
                Country
              </label>
              <select defaultValue="UK">
                <option>UK</option>
                <option>Qatar</option>
              </select>
            </div>
            <div className="input-row">
              <label>
                <FiMapPin />
                University
              </label>
              <select defaultValue="">
                <option value="" disabled>
                  Select a university
                </option>
                {universities.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
            <button className="primary-btn" onClick={handleStart}>
              Start exploring
              <FiArrowRight />
            </button>
          </div>
          <div className="landing-highlights">
            <div className="highlight-card">
              <h4>Visual dashboard</h4>
              <p>Maps, charts, and filters to understand affordability, safety, and access.</p>
            </div>
            <div className="highlight-card">
              <h4>Commute & budget tools</h4>
              <p>See which neighbourhoods fit your travel time and monthly budget.</p>
            </div>
            <div className="highlight-card">
              <h4>Ask a Student Advisor</h4>
              <p>Chat in plain English: “Where can I live near UCL under £900?”</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


