import { useState } from 'react'
import { MapShell } from '../components/common/MapShell'
import type { AreaPolygon } from '../components/common/MapShell'
import { MetricCard } from '../components/common/MetricCard'
import { FiSliders } from 'react-icons/fi'
import { AreaSampleData } from '../sampleData/areas'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import './DashboardPage.css'

type ColorMode = 'affordability' | 'commute' | 'friendliness'

export const DashboardPage = () => {
  const [mode, setMode] = useState<ColorMode>('affordability')
  const [country, setCountry] = useState<'UK' | 'Qatar'>('UK')

  const dataset = AreaSampleData.filter((a) => a.country === country)

  const polygons: AreaPolygon[] = dataset.map((area) => {
    const base = area.center
    const offset = 0.01
    const coords: [number, number][] = [
      [base[0] + offset, base[1] - offset],
      [base[0] + offset, base[1] + offset],
      [base[0] - offset, base[1] + offset],
      [base[0] - offset, base[1] - offset],
    ]

    const value =
      mode === 'affordability'
        ? area.affordabilityScore
        : mode === 'commute'
        ? 100 - area.avgCommuteMins
        : area.friendlinessScore

    const color = value > 75 ? '#16a34a' : value > 55 ? '#0ea5e9' : '#f97316'
    const label =
      mode === 'affordability'
        ? `Affordability: ${area.affordabilityScore}/100`
        : mode === 'commute'
        ? `Avg commute: ${area.avgCommuteMins} mins`
        : `Student score: ${area.friendlinessScore}/100`

    return {
      id: area.id,
      name: area.name,
      coords,
      color,
      metricLabel: label,
    }
  })

  const avgRent = Math.round(
    dataset.reduce((sum, a) => sum + a.avgRent, 0) / (dataset.length || 1),
  )
  const avgCommute = Math.round(
    dataset.reduce((sum, a) => sum + a.avgCommuteMins, 0) / (dataset.length || 1),
  )

  const center = dataset[0]?.center ?? [51.5074, -0.1278]

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h2>Visual Dashboard</h2>
          <p>Explore housing, commute, and student-friendliness at a glance.</p>
        </div>
        <div className="dashboard-controls">
          <div className="control-group">
            <label>Country</label>
            <select value={country} onChange={(e) => setCountry(e.target.value as 'UK' | 'Qatar')}>
              <option value="UK">United Kingdom</option>
              <option value="Qatar">Qatar</option>
            </select>
          </div>
          <div className="control-group">
            <label>Colour by</label>
            <div className="pill-toggle">
              <button
                className={mode === 'affordability' ? 'active' : ''}
                onClick={() => setMode('affordability')}
              >
                Affordability
              </button>
              <button
                className={mode === 'commute' ? 'active' : ''}
                onClick={() => setMode('commute')}
              >
                Commute
              </button>
              <button
                className={mode === 'friendliness' ? 'active' : ''}
                onClick={() => setMode('friendliness')}
              >
                Student score
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="dashboard-main">
        <aside className="dashboard-sidebar">
          <div className="sidebar-header">
            <FiSliders />
            <span>Filters</span>
          </div>
          <div className="filter-group">
            <label>Max monthly rent</label>
            <input type="range" min={400} max={1800} defaultValue={1000} />
            <div className="filter-helper">Example: filter map to areas under ~£1,000.</div>
          </div>
          <div className="filter-group">
            <label>Max commute time (mins)</label>
            <input type="range" min={10} max={60} defaultValue={35} />
          </div>
          <div className="filter-group">
            <label>Minimum student friendliness</label>
            <input type="range" min={40} max={95} defaultValue={60} />
          </div>
          <div className="legend">
            <div className="legend-row">
              <span className="legend-swatch legend-good" />
              <span>Good for students</span>
            </div>
            <div className="legend-row">
              <span className="legend-swatch legend-ok" />
              <span>Mixed trade-offs</span>
            </div>
            <div className="legend-row">
              <span className="legend-swatch legend-poor" />
              <span>Less suitable</span>
            </div>
          </div>
        </aside>

        <div className="dashboard-map-panel">
          <MapShell center={center as [number, number]} areas={polygons} />
        </div>
      </section>

      <section className="dashboard-metrics">
        <MetricCard
          label="Typical student rent"
          value={country === 'UK' ? `£${avgRent.toLocaleString()}/month` : `${avgRent.toLocaleString()} QAR/month`}
          helper="Average across highlighted neighbourhoods."
        />
        <MetricCard
          label="Average commute time"
          value={`${avgCommute} mins`}
          helper="From area centroid to the selected university."
        />
        <MetricCard
          label="Top student area"
          value={dataset.sort((a, b) => b.friendlinessScore - a.friendlinessScore)[0]?.name ?? 'N/A'}
          helper="Based on affordability, safety, transport, and amenities."
          tone="success"
        />
      </section>

      <section className="dashboard-charts">
        <div className="chart-card">
          <h3>Rent vs. Student Friendliness</h3>
          <p>Illustrates the trade-off between cost and overall student score.</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dataset}>
              <XAxis dataKey="shortName" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="avgRent" fill="#0b5ed7" name="Avg rent" />
              <Bar dataKey="friendlinessScore" fill="#22c55e" name="Student score" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <h3>Commute time distribution</h3>
          <p>Shows which neighbourhoods are within typical student commute thresholds.</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dataset}>
              <XAxis dataKey="shortName" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgCommuteMins" fill="#6366f1" name="Avg commute (mins)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}


