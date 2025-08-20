import React, { useState } from "react";

export default function App() {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRates = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/bitcoinrates");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setRates(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
      <div>
        {!rates && <>
          <h1>Klicki Bunti</h1>
          <button onClick={fetchRates} >
            Klicki Bunti
          </button>
        </>

        }


        {loading && <p>Loading...</p>}
        {error && <p style={{color: "crimson"}}>Error: {error}</p>}

        {rates && (
            <div style={{marginTop: 20}}>
              <h2>Bitcoin Rates</h2>
              <div style={{display: "grid"}}>
                {rates.map(r => (
                    <div key={r.id} style={{padding: 12, borderRadius: 8}}>
                      <div style={{fontSize: 14, color: "green"}}>{r.unit}</div>
                      <div>Unit: {r.unit}</div>
                      <div>Value: {r.value}</div>
                      <div>Name: {r.name} • Type: {r.type}</div>
                    </div>
                ))}
              </div>
            </div>
        )}
      </div>
  );
}
