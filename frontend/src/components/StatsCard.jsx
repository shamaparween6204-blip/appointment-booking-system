
function StatsCard({ title, value, icon, description }) {
  return (
    <div className="stats-card">
      <div className="stats-card-top">
        <span>{title}</span>
        <div className="stats-icon">{icon}</div>
      </div>

      <h3>{value}</h3>
      <p>{description}</p>
    </div>
  )
}

export default StatsCard
