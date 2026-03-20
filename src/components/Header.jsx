export default function Header({ view, setView }) {
  return (
    <header className="header">
      <h1>Control de Calorias</h1>
      <nav className="header-nav">
        <button
          className={`nav-btn ${view === 'today' ? 'active' : ''}`}
          onClick={() => setView('today')}
        >
          Hoy
        </button>
        <button
          className={`nav-btn ${view === 'history' ? 'active' : ''}`}
          onClick={() => setView('history')}
        >
          Historial
        </button>
      </nav>
    </header>
  )
}
