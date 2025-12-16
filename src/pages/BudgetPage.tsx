import { useState } from 'react'
import { MapShell } from '../components/common/MapShell'
import type { AreaPolygon } from '../components/common/MapShell'
import { MetricCard } from '../components/common/MetricCard'
import './BudgetPage.css'

const budgetAreas = [
  { id: 'stratford', name: 'Stratford', center: [51.541, 0.003], rent: 950, transport: 120, living: 350 },
  { id: 'wembley', name: 'Wembley', center: [51.556, -0.279], rent: 880, transport: 110, living: 340 },
  { id: 'camden', name: 'Camden', center: [51.541, -0.143], rent: 1200, transport: 95, living: 360 },
  { id: 'education-city', name: 'Education City', center: [25.319, 51.425], rent: 5200, transport: 180, living: 900 },
  { id: 'al-sadd', name: 'Al Sadd', center: [25.280, 51.513], rent: 4800, transport: 160, living: 850 },
]

export const BudgetPage = () => {
  const [currency, setCurrency] = useState<'GBP' | 'QAR'>('GBP')
  const [budget, setBudget] = useState(1200)
  const [shared, setShared] = useState(true)

  const convert = (value: number) => (currency === 'GBP' ? value : Math.round(value * 4.6))
  const symbols = currency === 'GBP' ? '£' : 'QAR '

  const polygons: AreaPolygon[] = budgetAreas.map((area) => {
    const total = convert(area.rent + area.transport + area.living)
    const affordable = total <= budget
    const offset = 0.01
    const coords: [number, number][] = [
      [area.center[0] + offset, area.center[1] - offset],
      [area.center[0] + offset, area.center[1] + offset],
      [area.center[0] - offset, area.center[1] + offset],
      [area.center[0] - offset, area.center[1] - offset],
    ]
    return { id: area.id, name: area.name, coords, color: affordable ? '#16a34a' : '#9ca3af', metricLabel: affordable ? 'Affordable' : 'Over budget' }
  })

  const affordableCount = polygons.filter((p) => p.metricLabel === 'Affordable').length

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h2 className="section-title">Student Budget Planner</h2>
          <p className="section-subtitle">Estimate rent + transport + living costs and see which areas fit.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="section-card">
          <div className="input-stack">
            <div className="fieldset">
              <label>Currency</label>
              <div className="toggle-group">
                {(['GBP', 'QAR'] as const).map((c) => (
                  <button key={c} className={`toggle ${currency === c ? 'active' : ''}`} onClick={() => setCurrency(c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="fieldset">
              <label>Monthly budget: {symbols}{budget.toLocaleString()}</label>
              <input type="range" min={currency === 'GBP' ? 600 : 2500} max={currency === 'GBP' ? 2000 : 9000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
            </div>
            <div className="fieldset">
              <label>Accommodation type</label>
              <div className="toggle-group">
                <button className={`toggle ${shared ? 'active' : ''}`} onClick={() => setShared(true)}>Shared</button>
                <button className={`toggle ${!shared ? 'active' : ''}`} onClick={() => setShared(false)}>Studio / 1-bed</button>
              </div>
            </div>
          </div>
          <div className="info-card" style={{ marginTop: '0.75rem' }}>
            Shared tends to be ~25–35% cheaper. Adjust the slider to see green (affordable) vs grey (over budget) squares on the map.
          </div>
        </div>
        <div className="section-card">
          <MapShell center={[51.5074, -0.1278]} zoom={11} areas={polygons} />
        </div>
      </div>

      <div className="grid-3">
        <MetricCard label="Affordable areas" value={`${affordableCount} / ${polygons.length}`} helper="Based on your current budget." tone="success" />
        <MetricCard label="Typical rent (shared)" value={`${symbols}${shared ? 950 : 1250}`} helper="Illustrative; adjust in backend with live data." />
        <MetricCard label="Typical living costs" value={`${symbols}${currency === 'GBP' ? 350 : 1600}`} helper="Groceries + utilities estimate." />
      </div>

      <div className="section-card table-scroll">
        <table className="list-table">
          <thead>
            <tr>
              <th>Area</th>
              <th>Rent</th>
              <th>Transport</th>
              <th>Living</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {budgetAreas.map((a) => {
              const total = convert(a.rent + a.transport + a.living) - (shared ? convert(a.rent * 0.3) : 0)
              const ok = total <= budget
              return (
                <tr key={a.id}>
                  <td>{a.name}</td>
                  <td>{symbols}{convert(a.rent).toLocaleString()}</td>
                  <td>{symbols}{convert(a.transport)}</td>
                  <td>{symbols}{convert(a.living)}</td>
                  <td>{symbols}{total.toLocaleString()}</td>
                  <td>
                    <span className="pill" style={{ background: ok ? '#dcfce7' : '#fee2e2', borderColor: 'transparent' }}>
                      {ok ? 'Within budget' : 'Over budget'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}


