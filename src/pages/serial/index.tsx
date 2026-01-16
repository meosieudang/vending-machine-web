import { useEffect, useState } from 'react';

type Port = {
  path: string;
  manufacturer?: string;
};

export default function Serial() {
  const [ports, setPorts] = useState<Port[]>([]);
  const [selected, setSelected] = useState('');
  const [log, setLog] = useState('');

  async function loadPorts() {
    const list = await window.api.listPorts();
    setPorts(list);
  }

  async function connect() {
    await window.api.connectPort(selected);
    setLog('Connected ' + selected);
  }

  async function ping() {
    const res = await window.api.ping();
    setLog('Response: ' + res);
  }

  useEffect(() => {
    loadPorts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Serial Port Test</h2>

      <select onChange={(e) => setSelected(e.target.value)}>
        <option value="">-- Select COM --</option>
        {ports.map((p) => (
          <option key={p.path} value={p.path}>
            {p.path} {p.manufacturer}
          </option>
        ))}
      </select>

      <br />
      <br />

      <button onClick={connect} disabled={!selected}>
        Connect
      </button>

      <button onClick={ping} style={{ marginLeft: 10 }}>
        Ping
      </button>

      <pre>{log}</pre>
    </div>
  );
}
