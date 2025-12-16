import './DataInfoPage.css'

const datasets = [
  { name: 'UK House Price Index', source: 'gov.uk open data', use: 'Rent / affordability baselines' },
  { name: 'Qatar real estate listings (open)', source: 'Doha open feeds', use: 'Rent benchmarks' },
  { name: 'Transport APIs (TfL / Mowasalat)', source: 'Open APIs', use: 'Commute times by mode' },
  { name: 'Crime stats (UK police API)', source: 'Open data', use: 'Safety scoring' },
  { name: 'OpenStreetMap POIs', source: 'OSM', use: 'Amenities, jobs, lifestyle layers' },
  { name: 'University geo points', source: 'Manual seed', use: 'Campus centroids for commute' },
]

export const DataInfoPage = () => {
  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h2 className="section-title">Data Transparency</h2>
          <p className="section-subtitle">What powers the visuals and chatbot answers.</p>
        </div>
      </div>

      <div className="section-card table-scroll">
        <table className="list-table">
          <thead>
            <tr>
              <th>Dataset</th>
              <th>Source</th>
              <th>Used for</th>
            </tr>
          </thead>
          <tbody>
            {datasets.map((d) => (
              <tr key={d.name}>
                <td>{d.name}</td>
                <td>{d.source}</td>
                <td>{d.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section-card info-list">
        <div className="info-card">
          <strong>Reproducibility</strong>
          <p>Each chart and map references an underlying dataset; the chatbot cites the same data.</p>
        </div>
        <div className="info-card">
          <strong>Limitations</strong>
          <p>Sample data is mocked; live system will pull and clean updated feeds for UK and Qatar.</p>
        </div>
        <div className="info-card">
          <strong>Future work</strong>
          <p>Integrate ETL status, dataset freshness timestamps, and exportable evidence for coursework.</p>
        </div>
      </div>
    </div>
  )
}


