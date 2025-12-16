import { useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import './AreaComparisonPage.css'

const compareData = [
  { id: 'stratford', name: 'Stratford', rent: 950, commute: 24, crime: 3, amenities: 18, score: 78 },
  { id: 'camden', name: 'Camden', rent: 1200, commute: 18, crime: 4, amenities: 24, score: 82 },
  { id: 'wembley', name: 'Wembley', rent: 880, commute: 32, crime: 2, amenities: 14, score: 74 },
  { id: 'education-city', name: 'Education City', rent: 5200, commute: 10, crime: 1, amenities: 22, score: 86 },
  { id: 'al-sadd', name: 'Al Sadd', rent: 4800, commute: 17, crime: 2, amenities: 20, score: 75 },
]

export const AreaComparisonPage = () => {
  const [left, setLeft] = useState('stratford')
  const [right, setRight] = useState('camden')
  const leftArea = compareData.find((a) => a.id === left) ?? compareData[0]
  const rightArea = compareData.find((a) => a.id === right) ?? compareData[1]

  const chartRows = [
    { metric: 'Rent (£/mo)', [leftArea.name]: leftArea.rent, [rightArea.name]: rightArea.rent },
    { metric: 'Commute (mins)', [leftArea.name]: leftArea.commute, [rightArea.name]: rightArea.commute },
    { metric: 'Crime (1-5)', [leftArea.name]: leftArea.crime, [rightArea.name]: rightArea.crime },
    { metric: 'Amenities', [leftArea.name]: leftArea.amenities, [rightArea.name]: rightArea.amenities },
    { metric: 'Student score', [leftArea.name]: leftArea.score, [rightArea.name]: rightArea.score },
  ]

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h2 className="section-title">Area Comparison</h2>
          <p className="section-subtitle">Compare two neighbourhoods side-by-side.</p>
        </div>
        <div className="input-row-inline">
          <select value={left} onChange={(e) => setLeft(e.target.value)}>
            {compareData.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
          <select value={right} onChange={(e) => setRight(e.target.value)}>
            {compareData.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="section-card table-scroll">
        <table className="list-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>{leftArea.name}</th>
              <th>{rightArea.name}</th>
              <th>Better for students</th>
            </tr>
          </thead>
          <tbody>
            {chartRows.map((row) => {
              const l = row[leftArea.name]
              const r = row[rightArea.name]
              let better = l === r ? 'Similar' : row.metric.startsWith('Rent') || row.metric.startsWith('Commute') || row.metric.startsWith('Crime') ? (l < r ? leftArea.name : rightArea.name) : l > r ? leftArea.name : rightArea.name
              return (
                <tr key={row.metric}>
                  <td>{row.metric}</td>
                  <td>{l}</td>
                  <td>{r}</td>
                  <td>
                    <span className="pill">{better}</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="section-card">
        <h4 style={{ marginTop: 0 }}>Visual comparison</h4>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartRows}>
            <XAxis dataKey="metric" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={leftArea.name} fill="#0b5ed7" />
            <Bar dataKey={rightArea.name} fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}


