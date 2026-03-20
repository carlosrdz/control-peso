export default function DailySummary({ total, goal }) {
  const percent = Math.min((total / goal) * 100, 100)
  const remaining = goal - total
  const over = total > goal

  return (
    <div className={`card summary-card ${over ? 'summary-over' : ''}`}>
      <p className="summary-title">Calorias de hoy</p>
      <p className="summary-calories">{total.toLocaleString()}</p>
      <p className="summary-goal-text">
        {over
          ? `${Math.abs(remaining).toLocaleString()} kcal por encima de tu meta`
          : `Meta: ${goal.toLocaleString()} kcal`}
      </p>
      <div className="progress-bar-wrap">
        <div className="progress-bar" style={{ width: `${percent}%` }} />
      </div>
      <div className="summary-meta">
        <span>{over ? 'Excediste tu meta' : `${remaining.toLocaleString()} restantes`}</span>
        <span>{Math.round(percent)}%</span>
      </div>
    </div>
  )
}
