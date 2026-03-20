import { useState } from 'react'

export default function CalorieGoal({ goal, setGoal }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(goal)

  const handleSubmit = (e) => {
    e.preventDefault()
    const n = parseInt(value, 10)
    if (n > 0) {
      setGoal(n)
      setEditing(false)
    }
  }

  if (!editing) {
    return (
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: 13, color: 'var(--text)', marginBottom: 2 }}>Meta diaria</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-h)' }}>
            {goal.toLocaleString()} kcal
          </div>
        </div>
        <button className="btn-primary" style={{ fontSize: 14, padding: '8px 16px' }} onClick={() => { setValue(goal); setEditing(true) }}>
          Editar meta
        </button>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Editar meta diaria</h2>
      <form className="goal-form" onSubmit={handleSubmit}>
        <input
          type="number"
          min="100"
          max="10000"
          value={value}
          onChange={e => setValue(e.target.value)}
          autoFocus
          placeholder="kcal por dia"
        />
        <button className="btn-primary" type="submit">Guardar</button>
        <button
          type="button"
          className="btn-primary"
          style={{ background: 'var(--code-bg)', color: 'var(--text-h)' }}
          onClick={() => setEditing(false)}
        >
          Cancelar
        </button>
      </form>
    </div>
  )
}
