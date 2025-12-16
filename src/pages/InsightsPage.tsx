import { useState } from 'react'
import { MapShell } from '../components/common/MapShell'
import type { PoiMarker, AreaPolygon } from '../components/common/MapShell'
import './InsightsPage.css'

const lifestyleLayers = ['Gyms', 'Cafés', 'Parks', 'Libraries', 'Cheap supermarkets', 'Mosques / Halal'] as const

const pois: PoiMarker[] = [
  { id: 'p1', name: 'Halal Market', position: [51.52, -0.12], type: 'mosque' },
  { id: 'p2', name: 'Student Gym', position: [51.53, -0.09], type: 'gym' },
  { id: 'p3', name: 'Library Hub', position: [51.5, -0.11], type: 'library' },
  { id: 'p4', name: 'Café Cluster', position: [25.286, 51.53], type: 'cafe' },
  { id: 'p5', name: 'City Park', position: [25.3, 51.51], type: 'park' },
  { id: 'p6', name: 'Mall Jobs', position: [25.32, 51.52], type: 'shop' },
]

const intlAreas: AreaPolygon[] = [
  {
    id: 'west-bay',
    name: 'West Bay',
    color: '#0ea5e9',
    coords: [
      [25.333, 51.525],
      [25.333, 51.54],
      [25.321, 51.54],
      [25.321, 51.525],
    ],
    metricLabel: 'Embassies + cultural centres',
  },
  {
    id: 'bloomsbury',
    name: 'Bloomsbury',
    color: '#22c55e',
    coords: [
      [51.525, -0.14],
      [51.525, -0.12],
      [51.515, -0.12],
      [51.515, -0.14],
    ],
    metricLabel: 'Libraries + halal food',
  },
]

export const InsightsPage = () => {
  const [selectedLayers, setSelectedLayers] = useState<string[]>(['Gyms', 'Cafés', 'Mosques / Halal'])

  const toggleLayer = (layer: string) => {
    setSelectedLayers((prev) => (prev.includes(layer) ? prev.filter((l) => l !== layer) : [...prev, layer]))
  }

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h2 className="section-title">Student & International Insights</h2>
          <p className="section-subtitle">Lifestyle layers, job-friendly areas, and international student needs.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="section-card">
          <h4> Lifestyle & social layers</h4>
          <div className="toggle-group">
            {lifestyleLayers.map((layer) => (
              <button key={layer} className={`toggle ${selectedLayers.includes(layer) ? 'active' : ''}`} onClick={() => toggleLayer(layer)}>
                {layer}
              </button>
            ))}
          </div>
          <div className="info-card" style={{ marginTop: '0.8rem' }}>
            Layers toggle map icons for gyms, cafés, parks, libraries, cheap supermarkets, mosques/halal food.
          </div>
        </div>
        <div className="section-card">
          <h4>International student hotspots (Qatar ↔ UK)</h4>
          <MapShell center={[25.315, 51.52]} zoom={12} areas={intlAreas} pois={pois} />
        </div>
      </div>

      <div className="grid-2">
        <div className="section-card info-list">
          <div className="info-card">
            <strong>Job opportunity indicator</strong>
            <p>Heat around malls, cafés, and shops suggests higher part-time job density.</p>
          </div>
          <div className="info-card">
            <strong>International support</strong>
            <p>Highlights areas near embassies, cultural centres, and halal food clusters.</p>
          </div>
          <div className="info-card">
            <strong>Student friendliness</strong>
            <p>Combines affordability, commute, crime, transport access, and amenities into one score.</p>
          </div>
        </div>
        <div className="section-card table-scroll">
          <h4 style={{ marginTop: 0 }}>Key POIs (sample)</h4>
          <table className="list-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {pois.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.type}</td>
                  <td>{p.position[0].toFixed(3)}, {p.position[1].toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}


