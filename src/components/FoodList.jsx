const CATEGORY_LABELS = {
  desayuno: 'Desayuno',
  almuerzo: 'Almuerzo',
  cena: 'Cena',
  merienda: 'Merienda',
  bebida: 'Bebida',
  otro: 'Otro',
}

export default function FoodList({ entries, onRemove }) {
  if (entries.length === 0) {
    return (
      <div className="card">
        <p className="empty-state">No has registrado alimentos hoy. Agrega uno arriba.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Alimentos de hoy</h2>
      <ul className="food-list">
        {entries.map(entry => (
          <FoodItem key={entry.id} entry={entry} onRemove={onRemove} />
        ))}
      </ul>
    </div>
  )
}

function FoodItem({ entry, onRemove }) {
  return (
    <li className="food-item">
      <span className={`food-category-dot cat-${entry.category}`} title={CATEGORY_LABELS[entry.category]} />
      <span className="food-info">
        <span className="food-name">{entry.name}</span>
        <span className="food-category-label">{CATEGORY_LABELS[entry.category] || entry.category}</span>
      </span>
      <span className="food-calories">{entry.calories} kcal</span>
      <button
        className="food-remove-btn"
        onClick={() => onRemove(entry.id)}
        title="Eliminar"
        aria-label={`Eliminar ${entry.name}`}
      >
        &times;
      </button>
    </li>
  )
}
