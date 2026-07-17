import { useEffect, useState } from 'react'

export default function EstadoServicio({ nombre, descripcion, endpoint, icono }) {
  const [estado, setEstado] = useState('cargando')
  const [respuesta, setRespuesta] = useState('')
  const [tiempo, setTiempo] = useState(null)

  useEffect(() => {
    const inicio = performance.now()
    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.text()
      })
      .then((data) => {
        const fin = performance.now()
        setTiempo(Math.round(fin - inicio))
        setEstado('ok')
        setRespuesta(data.substring(0, 100))
      })
      .catch((err) => {
        setEstado('error')
        setRespuesta(err.message)
      })
  }, [endpoint])

  const config = {
    cargando: {
      badge: 'secondary',
      texto: 'Consultando...',
      iconoEstado: 'hourglass-split status-loading'
    },
    ok: {
      badge: 'success',
      texto: 'Operativo',
      iconoEstado: 'check-circle-fill status-ok'
    },
    error: {
      badge: 'danger',
      texto: 'Sin conexión',
      iconoEstado: 'x-circle-fill status-error'
    }
  }

  const c = config[estado]

  return (
    <div className="panel-card h-100">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <i className={`bi bi-${icono} status-icon text-primary`}></i>
          <h5 className="mt-2 mb-0 fw-bold">{nombre}</h5>
          <small className="text-muted">{descripcion}</small>
        </div>
        <span className={`badge bg-${c.badge} rounded-pill`}>
          {c.texto}
        </span>
      </div>

      <hr />

      <div className="d-flex align-items-center mb-2">
        <i className={`bi bi-${c.iconoEstado} fs-3 me-2`}></i>
        <div className="small">
          <strong>Endpoint:</strong>
          <code className="d-block text-break">{endpoint}</code>
        </div>
      </div>

      {tiempo !== null && (
        <div className="small text-success">
          <i className="bi bi-lightning-fill me-1"></i>
          Latencia: {tiempo} ms
        </div>
      )}

      {respuesta && (
        <div className="small text-muted mt-2">
          <strong>Respuesta:</strong>
          <div className="text-truncate" title={respuesta}>
            <em>{respuesta}</em>
          </div>
        </div>
      )}
    </div>
  )
}