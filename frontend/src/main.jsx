
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import { validateScenario, summarize } from './forecast.js';

const API = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:8000');

function App() {
  const [staff, setStaff] = useState(9);
  const [hours, setHours] = useState(8);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function run(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setData(null);

    try {
      const response = await fetch(`${API}/api/forecast`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(validateScenario(staff, hours)),
        signal: AbortSignal.timeout(15000)
      });

      if (!response.ok) {
        throw new Error(
          `Forecast request failed (${response.status})`
        );
      }

      const result = await response.json();
      summarize(result);
      setData(result);
    } catch (err) {
      setData(null);
      setError(
        `${err.message} Please check your inputs or API connection and retry.`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <header>
        <div className="eyebrow">
          FINAL COURSE RELEASE · SYNTHETIC DEMO
        </div>
        <h1>CareBalance AI</h1>
        <p>
          Seven day staffing demand forecast and
          illustrative workload risk
        </p>
      </header>

      <section className="panel">
        <h2>Staffing scenario</h2>

        <form onSubmit={run}>
          <label>
            Available staff
            <input
              type="number"
              min="0"
              max="1000"
              step="1"
              required
              disabled={loading}
              value={staff}
              onChange={e => { setStaff(e.target.value); setData(null); }}
            />
          </label>

          <label>
            Hours per staff member
            <input
              type="number"
              min="0.000001"
              max="24"
              step="any"
              required
              disabled={loading}
              value={hours}
              onChange={e => { setHours(e.target.value); setData(null); }}
            />
          </label>

          <button disabled={loading}>
            {loading ? 'Calculating…' : 'Generate forecast'}
          </button>
        </form>
      </section>

      {loading && <p role="status">Generating seven-day forecast…</p>}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {data && (
        <section className="panel" aria-live="polite">
          <h2>General Care · Next seven days</h2>
          <p className="note">{data.disclaimer}</p>

          <div className="summary">
            <div><strong>{summarize(data).high}/7</strong> High-risk days</div>
            <div><strong>{summarize(data).required.toFixed(1)}</strong> Required hours (7 days)</div>
            <div><strong>{summarize(data).capacity.toFixed(1)}</strong> Capacity hours (7 days)</div>
          </div>
          <div className="tablewrap" tabIndex="0" role="region" aria-label="Seven-day forecast table">
            <table>
              <caption>Daily forecast; N/A means zero staffing capacity.</caption>
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Patients</th>
                  <th scope="col">Required hours</th>
                  <th scope="col">Capacity hours</th>
                  <th scope="col">Utilization</th>
                  <th scope="col">Risk</th>
                </tr>
              </thead>

              <tbody>
                {data.forecast.map(r => (
                  <tr key={r.date}>
                    <td>{r.date}</td>
                    <td>{r.patients}</td>
                    <td>{r.required_hours}</td>
                    <td>{r.capacity_hours}</td>
                    <td>
                      {r.utilization_pct === null
                        ? 'N/A'
                        : `${r.utilization_pct}%`}
                    </td>
                    <td>
                      <span
                        className={`risk ${r.risk.toLowerCase()}`}
                      >
                        {r.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="note">{data.method}</p>
        </section>
      )}

      <footer>
        No real patient or employee data is collected or
        stored. This prototype is not a decision support tool.
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

