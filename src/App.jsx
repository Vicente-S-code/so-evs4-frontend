import { useEffect, useState } from 'react'
import Header from './components/Header'
import EstadoServicio from './components/EstadoServicio'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const [health, setHealth] = useState(null)
  const [flaskOk, setFlaskOk] = useState(false)

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        setFlaskOk(true)
        setHealth(data)
      })
      .catch(() => {
        setFlaskOk(false)
        setHealth(null)
      })
  }, [API_URL])

  const mongoOk = health?.database_status?.mongodb === 'Connected'
  const mysqlOk = health?.database_status?.mysql === 'Connected'

  return (
    <>
      <Header />
      <main className="container my-4 flex-grow-1">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <EstadoServicio
              nombre="Backend Flask"
              descripcion="API REST en Python 3.12"
              endpoint={`${API_URL}/health`}
              icono="server"
              estadoManual={flaskOk ? 'ok' : 'error'}
              mensaje={flaskOk ? 'API respondiendo correctamente' : 'API no responde'}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <EstadoServicio
              nombre="MongoDB"
              descripcion="Base de datos NoSQL"
              endpoint={`${API_URL}/api/mongo/items`}
              icono="database"
              estadoManual={mongoOk ? 'ok' : 'error'}
              mensaje={mongoOk ? 'Conectada al motor' : 'Sin conexión con MongoDB'}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <EstadoServicio
              nombre="MySQL"
              descripcion="Base de datos relacional"
              endpoint={`${API_URL}/api/mysql/users`}
              icono="hdd-stack"
              estadoManual={mysqlOk ? 'ok' : 'error'}
              mensaje={mysqlOk ? 'Conectada al motor' : 'Sin conexión con MySQL'}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}