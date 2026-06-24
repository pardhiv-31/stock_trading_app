import { useEffect, useState } from 'react';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';

export default function App() {
  const [status, setStatus] = useState('Checking backend...');

  useEffect(() => {
    fetch(`${apiBaseUrl}/api/health`)
      .then((response) => response.json())
      .then((data) => setStatus(`${data.status} (${data.environment})`))
      .catch(() => setStatus('Backend unreachable'));
  }, []);

  return (
    <div className="app-container">
      <main>
        <h1>Stock Trading Platform</h1>
        <p className="status">Backend status: {status}</p>
        <p>This frontend is ready to connect with your backend API.</p>
      </main>
    </div>
  );
}
