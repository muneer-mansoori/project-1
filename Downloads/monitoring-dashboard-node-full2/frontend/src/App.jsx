import React, { useEffect, useState, useRef } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

function Card({title, value}) {
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <div className="card-value">{value}</div>
    </div>
  )
}

export default function App() {
  const [metrics, setMetrics] = useState([])
  const [latest, setLatest] = useState(null)
  const timerRef = useRef(null)

  async function fetchMetrics() {
    try {
      const res = await fetch(API_BASE + '/metrics')
      if (!res.ok) throw new Error('failed')
      const data = await res.json()
      setLatest(data)
      setMetrics(prev => {
        const next = [...prev, { ts: data.ts, cpu: data.cpu_percent, latency: data.latency_ms }]
        if (next.length > 30) next.shift()
        return next
      })
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    fetchMetrics()
    timerRef.current = setInterval(fetchMetrics, 10000)
    return () => clearInterval(timerRef.current)
  }, [])

  return (
    <div className="container">
      <h2>Monitoring Dashboard</h2>
      <div className="cards">
        <Card title="CPU %" value={latest ? latest.cpu_percent + '%' : '—'} />
        <Card title="Latency (ms)" value={latest ? latest.latency_ms : '—'} />
        <Card title="Req / min" value={latest ? latest.req_per_min : '—'} />
        <Card title="Uptime (s)" value={latest ? latest.uptime_seconds : '—'} />
      </div>

      <div className="chart-box">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={metrics}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="ts" tickFormatter={(t)=> new Date(t).toLocaleTimeString()} />
            <YAxis />
            <Tooltip labelFormatter={(t)=> new Date(t).toLocaleString()} />
            <Line type="monotone" dataKey="cpu" dot={false} />
            <Line type="monotone" dataKey="latency" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="note">
        Frontend polls <code>{API_BASE}/metrics</code> every 10s.
      </div>
    </div>
  )
}
