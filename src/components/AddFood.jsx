import { useState } from 'react'

const CATEGORIES = [
  { value: 'desayuno', label: 'Desayuno' },
  { value: 'almuerzo', label: 'Almuerzo' },
  { value: 'cena', label: 'Cena' },
  { value: 'merienda', label: 'Merienda' },
  { value: 'bebida', label: 'Bebida' },
  { value: 'otro', label: 'Otro' },
]

export default function AddFood({ onAdd }) {
  const [name, setName] = useState('')
  const [calories, setCalories] = useState('')
  const [category, setCategory] = useState('otro')

  const handleSubmit = (e) => {
    e.preventDefault()
    const cal = parseInt(calories, 10)
    if (!name.trim() || isNaN(cal) || cal <= 0) return
    onAdd({ name: name.trim(), calories: cal, category })
    setName('')
    setCalories('')
    setCategory('otro')
  }

  return (
    <div className="card">
      <h2>Agregar alimento</h2>
      <form className="add-food-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            placeholder="Nombre del alimento"
            value={name}
            onChange={e => setName(e.target.value)}
            maxLength={60}
          />
        </div>
        <div className="form-row">
          <select
            className="category-select"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            {CATEGORIES.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          <input
            type="number"
            className="calories-input"
            placeholder="kcal"
            value={calories}
            onChange={e => setCalories(e.target.value)}
            min="1"
            max="9999"
          />
          <button
            className="btn-primary"
            type="submit"
            disabled={!name.trim() || !calories}
          >
            Agregar
          </button>
        </div>
      </form>
    </div>
  )
}
