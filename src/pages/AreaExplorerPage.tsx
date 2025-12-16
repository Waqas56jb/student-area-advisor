import { useState } from 'react'
import { MetricCard } from '../components/common/MetricCard'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import './AreaExplorerPage.css'

const areas = [
  { id: 'stratford', name: 'Stratford', rent: 950, crime: 'Medium', commute: 24, amenities: 18, score: 78 },
  { id: 'camden', name: 'Camden', rent: 1200, crime: 'Medium', commute: 18, amenities: 24, score: 82 },
  { id: 'wembley', name: 'Wembley', rent: 880, crime: 'Low', commute: 32, amenities: 14, score: 74 },
  { id: 'education-city', name: 'Education City', rent: 5200, crime: 'Low', commute: 10, amenities: 22, score: 86 },
  { id: 'al-sadd', name: 'Al Sadd', rent: 4800, crime: 'Medium', commute: 17, amenities: 20, score: 75 },
]

export const AreaExplorerPage = () => {
  const [areaId, setAreaId] = useState('stratford')
  const area = areas.find((a) => a.id === areaId) ?? areas[0]

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h2 className="section-title">Area Explorer</h2>
          <p className="section-subtitle">Dive into one neighbourhood with key stats and charts.</p>
        </div>
        <select value={areaId} onChange={(e) => setAreaId(e.target.value)}>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid-3">
        <MetricCard label="Avg rent" value={`£${area.rent}/mo`} helper="Shared flat equivalent." />
        <MetricCard label="Commute" value={`${area.commute} mins`} helper="To nearest campus." />
        <MetricCard label="Student friendliness" value={`${area.score}/100`} tone="success" />
      </div>

      <div className="section-card">
        <div className="area-stats">
          <div>
            <div className="badge">Crime level: {area.crime}</div>
          </div>
          <div className="chip-row">
            <span className="chip">Gyms</span>
            <span className="chip">Libraries</span>
            <span className="chip">Parks</span>
            <span className="chip">Cafés</span>
          </div>
        </div>
        <div className="grid-2">
          <div>
            <h4>Rent vs Amenities</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={[area]}>
                <XAxis dataKey="name" hide />
                <YAxis />
                <Tooltip />
                <Bar dataKey="rent" fill="#0b5ed7" name="Avg rent (£)" />
                <Bar dataKey="amenities" fill="#22c55e" name="Amenities count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <h4>Commute snapshot</h4>
            <p className="section-subtitle">
              Typical travel time to campus plus qualitative safety and access notes for the chosen area.
            </p>
            <ul className="info-list">
              <li className="info-card">Public transport: frequent connections, 24 mins average.</li>
              <li className="info-card">Cycling: dedicated lanes cover ~60% of the route.</li>
              <li className="info-card">Night access: major bus routes past midnight.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}


