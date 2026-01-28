import { useEffect, useState } from 'react';
import { useRouter } from 'src/hooks/use-router';

type Port = {
  path: string;
  manufacturer?: string;
};

export default function Serial() {
  const [ports, setPorts] = useState<Port[]>([]);
  const [selected, setSelected] = useState('');
  const [log, setLog] = useState('');
  console.log(window.chrome?.webview);
  const router = useRouter();

  function requestPorts() {
    const payload = {
      type: 'LIST_PORTS',
    };
    window.chrome?.webview?.postMessage(JSON.stringify(payload));
    setLog('Requesting COM ports...');
  }

  useEffect(() => {
    requestPorts();
  }, []);

  useEffect(() => {
    const handler = (event: any) => {
      console.log('FROM C#:', event.data);

      const msg = JSON.parse(event.data);
      console.log(msg);

      if (msg.type === 'PORT_LIST') {
        setPorts(msg.data);
      }

      if (msg.type === 'CONNECTED') {
        setLog('Connected ' + msg.port);
        // router.replace('/products');
      }
    };

    window.chrome?.webview?.addEventListener('message', handler);

    return () => {
      window.chrome?.webview?.removeEventListener('message', handler);
    };
  }, []);

  function connect() {
    if (!selected) return;
    const payload = {
      type: 'CONNECT',
      port: selected,
    };

    window.chrome?.webview?.postMessage(JSON.stringify(payload));

    setLog('Connecting ' + selected + '...');
  }

  function onTest() {
    const payload = {
      type: 'TEST',
    };
    window.chrome?.webview?.postMessage(JSON.stringify(payload));
  }

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>Serial Port Tesst</h2>

      <select
        style={{ padding: 8, width: 200 }}
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">-- Select COM --</option>
        {ports.map((p) => (
          <option key={p.path} value={p.path}>
            {p.path}
          </option>
        ))}
      </select>

      <br />
      <br />

      <button onClick={requestPorts} style={{ padding: '6px 12px' }}>
        Reload Ports
      </button>
      <button onClick={connect} style={{ padding: '6px 12px' }}>
        Connect
      </button>
      <button onClick={onTest} style={{ padding: '6px 12px' }}>
        test
      </button>

      <pre style={{ marginTop: 20 }}>{log}</pre>
    </div>
  );
}
