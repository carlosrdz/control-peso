import { useState, useEffect } from 'react'
import Header from './components/Header'
import CalorieGoal from './components/CalorieGoal'
import AddFood from './components/AddFood'
import FoodList from './components/FoodList'
import DailySummary from './components/DailySummary'
import HistoryView from './components/HistoryView'
import './App.css'

const today = () => new Date().toISOString().split('T')[0]

function App() {
  const [goal, setGoal] = useState(() => {
    return Number(localStorage.getItem('calorie-goal')) || 2000
  })

  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('calorie-history')) || {}
    } catch {
      return {}
    }
  })

  const [view, setView] = useState('today')

  useEffect(() => {
    localStorage.setItem('calorie-goal', goal)
  }, [goal])

  useEffect(() => {
    localStorage.setItem('calorie-history', JSON.stringify(history))
  }, [history])

  const todayEntries = history[today()] || []

  const addFood = (food) => {
    const date = today()
    const entry = { ...food, id: Date.now() }
    setHistory(prev => ({
      ...prev,
      [date]: [...(prev[date] || []), entry]
    }))
  }

  const removeFood = (date, id) => {
    setHistory(prev => ({
      ...prev,
      [date]: (prev[date] || []).filter(e => e.id !== id)
    }))
  }

  const totalToday = todayEntries.reduce((sum, e) => sum + e.calories, 0)

  return (
    <div className="app">
      <Header view={view} setView={setView} />
      <main className="main">
        {view === 'today' ? (
          <>
            <DailySummary total={totalToday} goal={goal} />
            <CalorieGoal goal={goal} setGoal={setGoal} />
            <AddFood onAdd={addFood} />
            <FoodList
              entries={todayEntries}
              onRemove={(id) => removeFood(today(), id)}
            />
          </>
        ) : (
          <HistoryView history={history} goal={goal} onRemove={removeFood} />
        )}
      </main>
    </div>
  )
}

export default App
