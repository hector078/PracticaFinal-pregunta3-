import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [universities, setUniversities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const timeoutId = setTimeout(async () => {
      setLoading(true)
      setError('')

      try {
        const params = new URLSearchParams({ country: 'Peru' })
        if (query.trim()) params.set('name', query.trim())

        const response = await fetch(`/api/universities/search?${params}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Error HTTP ${response.status}`)
        }

        const data = await response.json()
        setUniversities(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setUniversities([])
          setError('No se pudo obtener la lista de universidades.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, query ? 400 : 0)

    return () => {
      clearTimeout(timeoutId)
      controller.abort()
    }
  }, [query, retry])

  return (
    <main className="university-app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Directorio académico</p>
          <h1>Universidades del Perú</h1>
        </div>

        <label className="search-box">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por nombre..."
            aria-label="Buscar universidad"
          />
        </label>
      </header>

      <section className="results" aria-live="polite">
        {loading && (
          <div className="status-card">
            <span className="spinner" aria-hidden="true"></span>
            <p>Cargando...</p>
          </div>
        )}

        {!loading && error && (
          <div className="status-card error-card" role="alert">
            <strong>No fue posible completar la búsqueda</strong>
            <p>{error}</p>
            <button type="button" onClick={() => setRetry((value) => value + 1)}>
              Reintentar
            </button>
          </div>
        )}

        {!loading && !error && universities.length === 0 && (
          <div className="status-card">
            <strong>No se encontraron universidades</strong>
            <p>Prueba con otro nombre.</p>
          </div>
        )}

        {!loading && !error && universities.length > 0 && (
          <>
            <p className="result-count">
              {universities.length} {universities.length === 1 ? 'resultado' : 'resultados'}
            </p>

            <ul className="university-list">
              {universities.map((university) => {
                const key = university.domains?.[0] || university.name

                return (
                  <li className="university-card" key={key}>
                    <div className="university-mark" aria-hidden="true">
                      {university.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="university-info">
                      <h2>{university.name}</h2>
                      {university.domains?.[0] && <p>{university.domains[0]}</p>}
                      {university.web_pages?.map((page) => (
                        <a key={page} href={page} target="_blank" rel="noreferrer">
                          Visitar sitio web <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </section>
    </main>
  )
}

export default App
