import './MetricCard.css'

type MetricCardProps = {
  label: string
  value: string
  helper?: string
  tone?: 'default' | 'success' | 'warning'
}

export const MetricCard = ({ label, value, helper, tone = 'default' }: MetricCardProps) => {
  return (
    <div className={`metric-card metric-card-${tone}`}>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {helper && <div className="metric-helper">{helper}</div>}
    </div>
  )
}



