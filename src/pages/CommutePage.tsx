import { useState } from 'react'
import { MapShell } from '../components/common/MapShell'
import type { AreaPolygon } from '../components/common/MapShell'
import { MetricCard } from '../components/common/MetricCard'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import './CommutePage.css'

const universities = [
  { id: 'ucl', name: 'University College London', center: [51.5246, -0.1340] as [number, number] },
  { id: 'kcl', name: "King's College London", center: [51.5113, -0.1162] as [number, number] },
  { id: 'qu', name: 'Qatar University', center: [25.3753, 51.4904] as [number, number] },
]

const commuteAreas = [
  { id: 'stratford', name: 'Stratford', center: [51.541, 0.003], time: { public: 24, car: 20, walk: 55 } },
  { id: 'camden', name: 'Camden', center: [51.541, -0.143], time: { public: 18, car: 25, walk: 42 } },
  { id: 'wembley', name: 'Wembley', center: [51.556, -0.279], time: { public: 32, car: 28, walk: 70 } },
  { id: 'edu-city', name: 'Education City', center: [25.319, 51.425], time: { public: 14, car: 10, walk: 38 } },
  { id: 'al-sadd', name: 'Al Sadd', center: [25.280, 51.513], time: { public: 21, car: 17, walk: 46 } },
]

type Mode = 'public' | 'car' | 'walk'

export const CommutePage = () => {
  const [university, setUniversity] = useState('ucl')
  const [mode, setMode] = useState<Mode>('public')
  const [maxMins, setMaxMins] = useState(35)

  const selectedUni = universities.find((u) => u.id === university) ?? universities[0]

  const dataFiltered = commuteAreas.filter((a) => a.time[mode] <= maxMins)
  const polygons: AreaPolygon[] = commuteAreas.map((area) => {
    const offset = 0.01
    const coords: [number, number][] = [
      [area.center[0] + offset, area.center[1] - offset],
      [area.center[0] + offset, area.center[1] + offset],
      [area.center[0] - offset, area.center[1] + offset],
      [area.center[0] - offset, area.center[1] - offset],
    ]
    const mins = area.time[mode]
    const color = mins <= maxMins ? '#16a34a' : '#f97316'
    return { id: area.id, name: area.name, coords, color, metricLabel: `${mins} mins` }
  })

  const chartData = commuteAreas.map((a) => ({ name: a.name, minutes: a.time[mode] }))
  const bestArea = dataFiltered.sort((a, b) => a.time[mode] - b.time[mode])[0]

  return (
    <div className="page commute-page">
      <div className="section-header">
        <div>
          <h2 className="section-title">Commute-to-Campus Calculator</h2>
          <p className="section-subtitle">See which neighbourhoods are reachable within your target time.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="section-card">
          <div className="input-stack">
            <div className="fieldset">
              <label>University</label>
              <select value={university} onChange={(e) => setUniversity(e.target.value)}>
                {universities.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="fieldset">
              <label>Transport mode</label>
              <div className="toggle-group">
                {(['public', 'car', 'walk'] as Mode[]).map((m) => (
                  <button key={m} className={`toggle ${mode === m ? 'active' : ''}`} onClick={() => setMode(m)}>
                    {m === 'public' ? 'Public transport' : m === 'car' ? 'Car' : 'Walking'}
                  </button>
                ))}
              </div>
            </div>
            <div className="fieldset">
              <label>Max travel time: {maxMins} mins</label>
              <input type="range" min={15} max={60} value={maxMins} onChange={(e) => setMaxMins(Number(e.target.value))} />
            </div>
          </div>
          <div className="info-card" style={{ marginTop: '0.75rem' }}>
            Tip: Adjust mode and time to highlight reachable areas. Squares turn green if within the limit.
          </div>
        </div>

        <div className="section-card">
          <MapShell center={selectedUni.center} zoom={12} areas={polygons} />
        </div>
      </div>

      <div className="grid-3">
        <MetricCard
          label="Within target"
          value={`${dataFiltered.length} areas`}
          helper="Count of neighbourhoods inside your time threshold."
          tone="success"
        />
        <MetricCard
          label="Fastest option"
          value={bestArea ? `${bestArea.name} (${bestArea.time[mode]} mins)` : 'N/A'}
          helper="Shortest travel time for the selected mode."
        />
        <MetricCard label="Selected mode" value={mode === 'public' ? 'Public transport' : mode === 'car' ? 'Car' : 'Walking'} />
      </div>

      <div className="grid-2">
        <div className="section-card">
          <h3 style={{ marginTop: 0 }}>Top reachable areas</h3>
          <table className="list-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Travel time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {commuteAreas.map((a) => {
                const mins = a.time[mode]
                const within = mins <= maxMins
                return (
                  <tr key={a.id}>
                    <td>{a.name}</td>
                    <td>{mins} mins</td>
                    <td>
                      <span className="pill" style={{ background: within ? '#dcfce7' : '#fee2e2', borderColor: 'transparent' }}>
                        {within ? 'Within target' : 'Outside target'}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="section-card">
          <h3 style={{ marginTop: 0 }}>Commute time distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="minutes" fill="#0b5ed7" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}


