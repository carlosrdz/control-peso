import FoodList from './FoodList'

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-')
  const date = new Date(Number(year), Number(month) - 1, Number(day))
  return date.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

export default function HistoryView({ history, goal, onRemove }) {
  const dates = Object.keys(history).sort((a, b) => b.localeCompare(a))

  if (dates.length === 0) {
    return (
      <div className="card">
        <p className="history-empty">No hay historial aun. Comienza a registrar tus alimentos hoy.</p>
      </div>
    )
  }

  return (
    <>
      {dates.map(date => {
        const entries = history[date] || []
        const total = entries.reduce((sum, e) => sum + e.calories, 0)
        const over = total > goal

        return (
          <div key={date} className="card history-day">
            <div className="history-day-header">
              <span className="history-day-date">{formatDate(date)}</span>
              <span className={`history-day-total ${over ? 'over' : ''}`}>
                {total.toLocaleString()} / {goal.toLocaleString()} kcal
              </span>
            </div>
            {entries.length === 0 ? (
              <p className="empty-state" style={{ padding: '8px 0' }}>Sin registros</p>
            ) : (
              <ul className="food-list">
                {entries.map(entry => (
                  <li key={entry.id} className="food-item">
                    <span className={`food-category-dot cat-${entry.category}`} />
                    <span className="food-info">
                      <span className="food-name">{entry.name}</span>
                    </span>
                    <span className="food-calories">{entry.calories} kcal</span>
                    <button
                      className="food-remove-btn"
                      onClick={() => onRemove(date, entry.id)}
                      title="Eliminar"
                    >
                      &times;
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </>
  )
}
